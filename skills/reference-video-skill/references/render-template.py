#!/usr/bin/env python3
"""Template renderer — copy to scripts/render.py and set STYLE constants
from the produced skill's references/STYLE.md. Renders a shot list (JSON)
to a vertical cartoon video via Pillow shapes + ffmpeg.

Usage: python3 scripts/render.py shots.json out.mp4 [--font path.ttf]
"""
import argparse
import json
import math
import os
import subprocess

from PIL import Image, ImageDraw, ImageFont

# --- STYLE CONSTANTS (set from STYLE.md measurements) ---
W, H, FPS = 720, 1280, 30
INK = (20, 18, 16)
SKY = "#aac7fa"
CLOUD = "#d8eafb"
HILL_FAR = "#8bc36a"
HILL_NEAR = "#558e52"
WATER = "#6caae6"
GROUND = "#c6b16c"
SKIN = "#f1c7a0"
HAIR = "#2b211c"


def background(style, water):
    im = Image.new("RGB", (W, H), style.get("sky", SKY))
    d = ImageDraw.Draw(im)
    cloud = style.get("cloud", CLOUD)
    for x, y in [(130, 330), (520, 210), (640, 420)]:
        for dx, r in [(-55, 38), (0, 58), (60, 42)]:
            d.ellipse([x + dx - r, y - r, x + dx + r, y + r], fill=cloud)
    d.ellipse([-300, 620, 520, 1000], fill=style.get("hill_far", HILL_FAR))
    d.ellipse([260, 660, 1100, 1040], fill=style.get("hill_near", HILL_NEAR))
    d.rectangle([0, 800, W, H], fill=style.get("water" if water else "ground", WATER if water else GROUND))
    if not water:
        d.polygon([(0, 1130), (W, 1040), (W, H), (0, H)], fill=style.get("path", GROUND))
    return im


def character(d, c, t):
    x, y, s = c.get("x", 360), c.get("y", 900), c.get("scale", 1.0)
    mood = c.get("mood", "calm")
    if mood == "panic":
        x += 7 * math.sin(t * 40)

    def box(a, b, e, f):
        return [x + a * s, y + b * s, x + e * s, y + f * s]

    line = max(3, round(5 * s))
    for side in (-1, 1):
        d.line([x + side * 35 * s, y + 150 * s, x + side * 45 * s, y + 260 * s], fill=INK, width=round(22 * s))
        d.line([x + side * 70 * s, y + 20 * s, x + side * 125 * s, y + 110 * s], fill=INK, width=round(18 * s))
    d.rounded_rectangle(box(-85, -10, 85, 170), 45 * s, fill=c.get("color", "#d9924b"), outline=INK, width=line)
    d.ellipse(box(-130, -260, 130, 10), fill=c.get("skin", SKIN), outline=INK, width=line)
    d.chord(box(-132, -262, 132, -80), 180, 360, fill=c.get("hair", HAIR), outline=INK, width=line)
    shock = mood in ("shock", "panic")
    for side in (-1, 1):
        ex = side * 52
        r = 36 if shock else 30
        d.ellipse(box(ex - r, -130 - r, ex + r, -130 + r), fill="white", outline=INK, width=line)
        p = 7 if shock else 13
        d.ellipse(box(ex - p, -130 - p, ex + p, -130 + p), fill=INK)
        if mood == "smug":
            d.chord(box(ex - r, -130 - r, ex + r, -130 + r), 180, 360, fill=c.get("skin", SKIN), outline=INK, width=line)
        tilt = {"angry": 18, "shock": -6, "panic": -18}.get(mood, 0)
        d.line([x + (ex - 32) * s, y + (-182 - side * tilt) * s, x + (ex + 32) * s, y + (-182 + side * tilt) * s], fill=INK, width=line * 2)
    talking = c.get("talk") and int(t * 8) % 2 == 0
    if shock or talking:
        d.ellipse(box(-32, -70, 32, -12), fill="#6b1f24", outline=INK, width=line)
    else:
        d.arc(box(-42, -80, 42, -35), 20, 160, fill=INK, width=line)


def pick_font(arg):
    candidates = []
    if arg:
        candidates.append(arg)
    candidates += [
        r"C:\Windows\Fonts\Nirmala.ttc",
        "/usr/share/fonts/truetype/freefont/FreeSerif.ttf",
    ]
    for path in candidates:
        if path and os.path.exists(path):
            return path
    raise SystemExit("No font found: pass --font <path-to-ttf> (Bengali font for Bangla titles).")


def apply_zoom(im, shot):
    zoom = float(shot.get("zoom", 1.0) or 1.0)
    if zoom <= 1.0:
        return im
    fx, fy = shot.get("focus", [W // 2, H // 2])
    cw, ch = int(W / zoom), int(H / zoom)
    x0 = max(0, min(W - cw, int(fx) - cw // 2))
    y0 = max(0, min(H - ch, int(fy) - ch // 2))
    return im.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.LANCZOS)


def draw_title(d, title, font):
    size = 56
    while size > 24:
        f = ImageFont.truetype(font, size)
        if d.textlength(title, font=f) <= W - 80:
            break
        size -= 4
    f = ImageFont.truetype(font, size)
    x, y = W // 2, int(H * 0.18)
    for dx, dy in [(-2, 0), (2, 0), (0, -2), (0, 2)]:
        d.text((x + dx, y + dy), title, font=f, fill=INK, anchor="mm")
    d.text((x, y), title, font=f, fill="white", anchor="mm")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("shots")
    ap.add_argument("out")
    ap.add_argument("--font", default=None)
    a = ap.parse_args()

    spec = json.load(open(a.shots, encoding="utf-8"))
    style = spec.get("style", {})
    font_path = pick_font(a.font)
    title_font = ImageFont.truetype(font_path, 56)
    total = sum(s["duration"] for s in spec["shots"])
    total_frames = max(1, round(total * FPS))
    fade_frames = max(1, FPS // 2)

    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-"]
    if spec.get("audio"):
        cmd += ["-i", spec["audio"], "-af", "apad", "-shortest", "-c:a", "aac"]
    cmd += ["-c:v", "libx264", "-pix_fmt", "yuv420p", a.out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)

    black = Image.new("RGB", (W, H), (0, 0, 0))
    done = 0.0
    frame_idx = 0
    for i, shot in enumerate(spec["shots"]):
        bg = background(style, shot.get("water", False))
        start = round(done * FPS)
        end = round((done + shot["duration"]) * FPS)
        for f in range(start, end):
            t = (f - start) / FPS
            im = bg.copy()
            d = ImageDraw.Draw(im)
            for c in shot.get("characters", []):
                character(d, c, t)
            if i == 0 and spec.get("title"):
                draw_title(d, spec["title"], font_path)
            im = apply_zoom(im, shot)
            if frame_idx >= total_frames - fade_frames:
                alpha = (frame_idx - (total_frames - fade_frames) + 1) / fade_frames
                im = Image.blend(im, black, min(1.0, alpha))
            p.stdin.write(im.tobytes())
            frame_idx += 1
        done += shot["duration"]
    p.stdin.close()
    p.wait()
    raise SystemExit(p.returncode)


if __name__ == "__main__":
    main()
