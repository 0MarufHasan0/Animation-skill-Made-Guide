#!/usr/bin/env python3
"""Template renderer v2 — copy to scripts/render.py in the produced skill
and set STYLE constants from its references/STYLE.md.

Renders a shot list (JSON, schema: references/shots-json-schema.md) to a
vertical cartoon video via Pillow shapes + ffmpeg. Field validation fails
fast with plain-language errors; auto-checks print warnings at the end
(title fit, face/title overlap, Bangla shaping, duration vs ffprobe).

Usage: python3 scripts/render.py shots.json out.mp4 [--font path.ttf]
"""
import argparse
import difflib
import json
import math
import os
import re
import shutil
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
DEFAULT_BODY = "#d9924b"

TOP_FIELDS = {"title", "audio", "style", "shots"}
SHOT_FIELDS = {"duration", "characters", "water", "zoom", "focus"}
CHAR_FIELDS = {"x", "y", "color", "scale", "mood", "talk", "walk", "skin", "hair", "hair_style", "clothes2"}
STYLE_FIELDS = {"sky", "cloud", "hill_far", "hill_near", "water", "ground", "path"}
MOODS = {"calm", "smug", "angry", "shock", "panic"}
HAIR_STYLES = {"short", "cap", "long", "bun"}
HEX_RE = re.compile(r"^#[0-9a-fA-F]{6}$")


def die(msg):
    raise SystemExit(f"ERROR: {msg}")


def check_unknown(obj, allowed, where):
    for key in obj:
        if key not in allowed:
            guess = difflib.get_close_matches(key, sorted(allowed), n=1)
            hint = f" Did you mean '{guess[0]}'?" if guess else ""
            die(f"{where}: unknown field '{key}'.{hint} Allowed fields: {', '.join(sorted(allowed))}.")


def check_hex(value, where):
    if not isinstance(value, str) or not HEX_RE.match(value):
        die(f"{where}: colour must look like '#RRGGBB', got {value!r}. Fix it in the shots file.")


def validate(spec):
    warnings = []
    if not isinstance(spec, dict):
        die("Shots file must be a JSON object with 'shots'.")
    check_unknown(spec, TOP_FIELDS, "Top level")
    style = spec.get("style", {})
    if not isinstance(style, dict):
        die("Field 'style' must be an object of hex colours.")
    check_unknown(style, STYLE_FIELDS, "style")
    for k, v in style.items():
        check_hex(v, f"style.{k}")
    shots = spec.get("shots")
    if not isinstance(shots, list) or not shots:
        die("Field 'shots' is missing or empty. Add at least 1 shot with a 'duration'.")
    for i, shot in enumerate(shots, 1):
        where = f"Shot {i}"
        if not isinstance(shot, dict):
            die(f"{where}: must be an object.")
        check_unknown(shot, SHOT_FIELDS, where)
        dur = shot.get("duration")
        if not isinstance(dur, (int, float)) or dur <= 0:
            die(f"{where}: 'duration' must be a number of seconds > 0, got {dur!r}.")
        zoom = shot.get("zoom", 1.0)
        if not isinstance(zoom, (int, float)) or zoom < 1:
            die(f"{where}: 'zoom' must be a number >= 1, got {zoom!r}.")
        chars = shot.get("characters", [])
        if not isinstance(chars, list):
            die(f"{where}: 'characters' must be a list.")
        for j, c in enumerate(chars, 1):
            cwhere = f"{where} character {j}"
            if not isinstance(c, dict):
                die(f"{cwhere}: must be an object.")
            check_unknown(c, CHAR_FIELDS, cwhere)
            if "color" in c:
                check_hex(c["color"], f"{cwhere}.color")
            if "skin" in c:
                check_hex(c["skin"], f"{cwhere}.skin")
            if "hair" in c:
                check_hex(c["hair"], f"{cwhere}.hair")
            if "clothes2" in c:
                check_hex(c["clothes2"], f"{cwhere}.clothes2")
            mood = c.get("mood", "calm")
            if mood not in MOODS:
                die(f"{cwhere}: 'mood' must be one of {sorted(MOODS)}, got {mood!r}.")
            hs = c.get("hair_style", "short")
            if hs not in HAIR_STYLES:
                die(f"{cwhere}: 'hair_style' must be one of {sorted(HAIR_STYLES)}, got {hs!r}.")
            for numkey in ("x", "y", "scale"):
                if numkey in c and not isinstance(c[numkey], (int, float)):
                    die(f"{cwhere}: '{numkey}' must be a number, got {c[numkey]!r}.")
            if c.get("scale", 1.0) <= 0:
                die(f"{cwhere}: 'scale' must be > 0.")
            x, y = c.get("x", 360), c.get("y", 900)
            if not (0 <= x <= W and 0 <= y <= H):
                warnings.append(f"{where} character {j}: position ({x}, {y}) is outside the {W}x{H} frame.")
            # Title band sits near the top (~18% of height); warn if the head enters it.
            head_top = y - 260 * c.get("scale", 1.0)
            if spec.get("title") and i == 1 and head_top < int(H * 0.26):
                warnings.append(f"{where} character {j}: head may touch the title area. Lower the character (raise 'y') or shorten the title.")
    return warnings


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
    walk = bool(c.get("walk"))
    swing = math.sin(t * 10) if walk else 0.0
    if mood == "panic":
        x += 7 * math.sin(t * 40)

    def box(a, b, e, f):
        return [x + a * s, y + b * s, x + e * s, y + f * s]

    line = max(3, round(5 * s))
    skin = c.get("skin", SKIN)
    hair_col = c.get("hair", HAIR)
    hair_style = c.get("hair_style", "short")
    # Long hair behind the head/body (drawn first so the head covers its top).
    if hair_style == "long":
        for side in (-1, 1):
            d.rounded_rectangle(box(side * 95 - 28, -250, side * 95 + 28, 140), 20 * s, fill=hair_col)
    # Legs (walk swing or still).
    for side in (-1, 1):
        phase = swing * side * 35 * s
        d.line([x + side * 35 * s, y + 250 * s, x + side * 45 * s + phase, y + 360 * s], fill=INK, width=round(22 * s))
    # Arms (opposite swing while walking).
    for side in (-1, 1):
        phase = -swing * side * 30 * s
        d.line([x + side * 70 * s, y + 20 * s, x + side * 125 * s + phase, y + 110 * s], fill=INK, width=round(18 * s))
    # Body + clothes band.
    body_col = c.get("color", DEFAULT_BODY)
    d.rounded_rectangle(box(-85, -10, 85, 170), 45 * s, fill=body_col, outline=INK, width=line)
    d.rectangle(box(-85, 110, 85, 170), fill=c.get("clothes2", body_col))
    # Head.
    d.ellipse(box(-130, -260, 130, 10), fill=skin, outline=INK, width=line)
    # Hair by style.
    if hair_style == "cap":
        d.chord(box(-140, -280, 140, -110), 180, 360, fill=hair_col, outline=INK, width=line)
        d.rectangle(box(-150, -130, 150, -105), fill=hair_col)
    elif hair_style == "bun":
        d.chord(box(-132, -262, 132, -80), 180, 360, fill=hair_col, outline=INK, width=line)
        d.ellipse(box(-38, -330, 38, -255), fill=hair_col, outline=INK, width=line)
    elif hair_style == "long":
        d.chord(box(-132, -262, 132, -80), 180, 360, fill=hair_col, outline=INK, width=line)
    else:  # short
        d.chord(box(-132, -262, 132, -80), 180, 360, fill=hair_col, outline=INK, width=line)
    shock = mood in ("shock", "panic")
    blink = (t % 3.0) < 0.12  # deterministic blink every ~3 s
    for side in (-1, 1):
        ex = side * 52
        r = 36 if shock else 30
        if blink:
            d.line([x + (ex - r) * s, y - 130 * s, x + (ex + r) * s, y - 130 * s], fill=INK, width=line)
        else:
            d.ellipse(box(ex - r, -130 - r, ex + r, -130 + r), fill="white", outline=INK, width=line)
            p = 7 if shock else 13
            d.ellipse(box(ex - p, -130 - p, ex + p, -130 + p), fill=INK)
            if mood == "smug":
                d.chord(box(ex - r, -130 - r, ex + r, -130 + r), 180, 360, fill=skin, outline=INK, width=line)
        tilt = {"angry": 18, "shock": -6, "panic": -18}.get(mood, 0)
        d.line([x + (ex - 32) * s, y + (-182 - side * tilt) * s, x + (ex + 32) * s, y + (-182 + side * tilt) * s], fill=INK, width=line * 2)
    talking = c.get("talk") and int(t * 8) % 2 == 0
    if shock or talking:
        d.ellipse(box(-32, -70, 32, -12), fill="#6b1f24", outline=INK, width=line)
    elif mood == "angry":
        d.line([x - 32 * s, y - 45 * s, x + 32 * s, y - 45 * s], fill=INK, width=line)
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
    die("No font found for the Bangla title. Pass --font <path-to-Bengali-ttf> (Windows: C:\\Windows\\Fonts\\Nirmala.ttc).")


def apply_zoom(im, shot):
    zoom = float(shot.get("zoom", 1.0) or 1.0)
    if zoom <= 1.0:
        return im
    fx, fy = shot.get("focus", [W // 2, H // 2])
    cw, ch = int(W / zoom), int(H / zoom)
    x0 = max(0, min(W - cw, int(fx) - cw // 2))
    y0 = max(0, min(H - ch, int(fy) - ch // 2))
    # Keep every character's head (hair top ~y-330s) and feet (y+360s) inside
    # the crop when they fit: shift the window instead of cutting them off.
    chars = shot.get("characters", []) or []
    if chars:
        left = min(c.get("x", 360) - 130 * c.get("scale", 1.0) for c in chars) - 16
        right = max(c.get("x", 360) + 130 * c.get("scale", 1.0) for c in chars) + 16
        top = min(c.get("y", 900) - 330 * c.get("scale", 1.0) for c in chars) - 28
        bottom = max(c.get("y", 900) + 360 * c.get("scale", 1.0) for c in chars) + 28
        if right - left <= cw:
            if left < x0:
                x0 = int(left)
            if right > x0 + cw:
                x0 = int(right - cw)
        if bottom - top <= ch:
            if top < y0:
                y0 = int(top)
            if bottom > y0 + ch:
                y0 = int(bottom - ch)
        x0 = max(0, min(W - cw, x0))
        y0 = max(0, min(H - ch, y0))
    return im.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.LANCZOS)


def title_font(font_path, size):
    """Prefer RAQM complex-text layout when the Pillow build supports it."""
    try:
        return ImageFont.truetype(font_path, size, layout_engine=ImageFont.Layout.RAQM)
    except Exception:
        return ImageFont.truetype(font_path, size)


def draw_title(d, title, font_path, warnings):
    size = 56
    while size > 24:
        f = title_font(font_path, size)
        if d.textlength(title, font=f) <= W - 80:
            break
        size -= 4
    f = title_font(font_path, size)
    if d.textlength(title, font=f) > W - 40:
        warnings.append("Title is still wider than the frame. Shorten the title ('title' in the shots file).")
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

    try:
        spec = json.load(open(a.shots, encoding="utf-8"))
    except FileNotFoundError:
        die(f"Shots file not found: {a.shots}")
    except json.JSONDecodeError as e:
        die(f"Shots file is not valid JSON ({e}). Fix the commas/quotes in {a.shots}.")

    warnings = validate(spec)
    style = spec.get("style", {})
    font_path = pick_font(a.font)
    total = sum(s["duration"] for s in spec["shots"])
    total_frames = max(1, round(total * FPS))
    fade_frames = max(1, FPS // 2)

    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-"]
    if spec.get("audio"):
        if not os.path.exists(spec["audio"]):
            die(f"Audio file not found: {spec['audio']} (path in 'audio' field).")
        cmd += ["-i", spec["audio"], "-af", "apad", "-shortest", "-c:a", "aac"]
    cmd += ["-c:v", "libx264", "-pix_fmt", "yuv420p", a.out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    try:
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
                    draw_title(d, spec["title"], font_path, warnings)
                im = apply_zoom(im, shot)
                if frame_idx >= total_frames - fade_frames:
                    alpha = (frame_idx - (total_frames - fade_frames) + 1) / fade_frames
                    im = Image.blend(im, black, min(1.0, alpha))
                p.stdin.write(im.tobytes())
                frame_idx += 1
            done += shot["duration"]
    finally:
        if p.stdin:
            p.stdin.close()
    p.wait()
    if p.returncode != 0:
        die(f"ffmpeg failed (exit {p.returncode}). Is ffmpeg installed and on PATH? Output was: {a.out}")

    # Auto-checks after render.
    try:
        from PIL import features
        if not features.check("raqm"):
            warnings.append("Pillow has no libraqm: Bangla shaping may break (joined letters show as dotted placeholders). Use a libraqm-enabled Pillow build (e.g. conda-forge) or pre-render the title as an image.")
    except Exception:
        pass
    ffprobe = shutil.which("ffprobe")
    if ffprobe:
        try:
            out = subprocess.run(
                [ffprobe, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.out],
                capture_output=True, text=True, timeout=60,
            )
            probed = float(out.stdout.strip())
            if abs(probed - total) > 1.0:
                warnings.append(f"Rendered duration {probed:.1f}s differs from shots total {total:.1f}s by >1s. Check durations/audio.")
        except Exception:
            pass
    else:
        warnings.append("ffprobe not found — duration auto-check skipped.")

    if warnings:
        print("AUTO-CHECK WARNINGS:")
        for w in dict.fromkeys(warnings):
            print(f" - {w}")
    print(f"Rendered {a.out}: {total:.1f}s, {len(spec['shots'])} shot(s).")


if __name__ == "__main__":
    main()
