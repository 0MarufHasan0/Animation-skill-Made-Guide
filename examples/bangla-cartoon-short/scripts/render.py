#!/usr/bin/env python3
"""Render a shot list (JSON) to a vertical cartoon video."""
import argparse, json, math, subprocess
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 720, 1280, 30
INK = (20, 18, 16)

def background(water):
    im = Image.new("RGB", (W, H), "#aac7fa")
    d = ImageDraw.Draw(im)
    for x, y in [(130, 330), (520, 210), (640, 420)]:
        for dx, r in [(-55, 38), (0, 58), (60, 42)]:
            d.ellipse([x+dx-r, y-r, x+dx+r, y+r], fill="#d8eafb")
    d.ellipse([-300, 620, 520, 1000], fill="#8bc36a")
    d.ellipse([260, 660, 1100, 1040], fill="#558e52")
    d.rectangle([0, 800, W, H], fill="#6caae6" if water else "#8bc36a")
    if not water:
        d.polygon([(0, 1130), (W, 1040), (W, H), (0, H)], fill="#c6b16c")
    return im

def character(d, c, t):
    x, y, s = c.get("x", 360), c.get("y", 900), c.get("scale", 1.0)
    mood = c.get("mood", "calm")
    if mood == "panic":
        x += 7 * math.sin(t * 40)
    def box(a, b, e, f):
        return [x+a*s, y+b*s, x+e*s, y+f*s]
    line = max(3, round(5*s))
    for side in (-1, 1):
        d.line([x+side*35*s, y+150*s, x+side*45*s, y+260*s], fill=INK, width=round(22*s))
        d.line([x+side*70*s, y+20*s, x+side*125*s, y+110*s], fill=INK, width=round(18*s))
    d.rounded_rectangle(box(-85, -10, 85, 170), 45*s, fill=c.get("color", "#d9924b"), outline=INK, width=line)
    d.ellipse(box(-130, -260, 130, 10), fill="#f1c7a0", outline=INK, width=line)
    d.chord(box(-132, -262, 132, -80), 180, 360, fill="#2b211c", outline=INK, width=line)
    shock = mood in ("shock", "panic")
    for side in (-1, 1):
        ex = side*52
        r = 36 if shock else 30
        d.ellipse(box(ex-r, -130-r, ex+r, -130+r), fill="white", outline=INK, width=line)
        p = 7 if shock else 13
        d.ellipse(box(ex-p, -130-p, ex+p, -130+p), fill=INK)
        if mood == "smug":
            d.chord(box(ex-r, -130-r, ex+r, -130+r), 180, 360, fill="#f1c7a0", outline=INK, width=line)
        tilt = {"angry": 18, "shock": -6, "panic": -18}.get(mood, 0)
        d.line([x+(ex-32)*s, y+(-182-side*tilt)*s, x+(ex+32)*s, y+(-182+side*tilt)*s], fill=INK, width=line*2)
    talking = c.get("talk") and int(t*8) % 2 == 0
    if shock or talking:
        d.ellipse(box(-32, -70, 32, -12), fill="#6b1f24", outline=INK, width=line)
    else:
        d.arc(box(-42, -80, 42, -35), 20, 160, fill=INK, width=line)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("shots"); ap.add_argument("out")
    ap.add_argument("--font", default="/usr/share/fonts/truetype/freefont/FreeSerif.ttf")
    a = ap.parse_args()
    spec = json.load(open(a.shots, encoding="utf-8"))
    total = sum(s["duration"] for s in spec["shots"])
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-"]
    if spec.get("audio"):
        cmd += ["-i", spec["audio"], "-af", "apad", "-shortest", "-c:a", "aac"]
    cmd += ["-c:v", "libx264", "-pix_fmt", "yuv420p", a.out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    font = ImageFont.truetype(a.font, 56)
    done = 0.0
    for i, shot in enumerate(spec["shots"]):
        bg = background(shot.get("water", False))
        start, end = round(done*FPS), round((done+shot["duration"])*FPS)
        for n in range(start, end):
            t = (n - start) / FPS
            im = bg.copy(); d = ImageDraw.Draw(im)
            for c in shot.get("characters", []):
                character(d, c, t)
                if shot.get("water"):
                    wy = c.get("y", 900) + 140 * c.get("scale", 1.0)
                    d.rectangle([0, wy, W, H], fill="#6caae6")
                    d.line([c.get("x", 360)-130, wy, c.get("x", 360)+130, wy], fill="#d8eafb", width=10)
            z = 1 + (shot.get("zoom", 1.0) - 1) * (n-start) / max(1, end-start-1)
            if z > 1:
                w, h = W/z, H/z
                fx, fy = shot.get("focus", [360, 800])
                left = min(max(fx-w/2, 0), W-w); top = min(max(fy-h/2, 0), H-h)
                im = im.resize((W, H), Image.LANCZOS, box=(left, top, left+w, top+h))
            if i == 0 and spec.get("title"):
                ImageDraw.Draw(im).text((W/2, 220), spec["title"], font=font, anchor="mm",
                                        fill="white", stroke_width=5, stroke_fill=INK)
            left_over = total - n/FPS
            if left_over < 0.8:
                im = Image.blend(Image.new("RGB", (W, H)), im, max(0, left_over/0.8))
            p.stdin.write(im.tobytes())
        done += shot["duration"]
    p.stdin.close()
    if p.wait():
        raise SystemExit("ffmpeg failed")

if __name__ == "__main__":
    main()
