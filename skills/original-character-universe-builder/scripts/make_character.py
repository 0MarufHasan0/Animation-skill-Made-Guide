#!/usr/bin/env python3
"""Render character sheets (front / side / back / expressions) from a spec.

Input: a character spec JSON (schema: references/character-entry-template.json
in the builder skill). Output PNGs named <character_id>-front.png etc. plus a
combined <character_id>-sheet.png — all drawn with Pillow shapes (code only,
no image generator). Run, then LOOK at the sheet before locking the design.

Usage: python3 make_character.py spec.json outdir
"""
import json
import math
import os
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

INK = (26, 21, 18)
BG = (247, 243, 234)
SHOE = (43, 33, 28)


def hx(color, default="#888888"):
    color = (color or default).lstrip("#")
    try:
        return tuple(int(color[i:i + 2], 16) for i in (0, 2, 4))
    except Exception:
        return (136, 136, 136)


def rr(d, box, r, fill=None, outline=INK, width=4):
    d.rounded_rectangle(box, radius=r, fill=fill, outline=outline, width=width)


def draw_hair(d, style, box, color):
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    cx = (x0 + x1) / 2
    if style == "bald":
        return
    if style == "long":
        for side in (-1, 1):
            hx0 = cx + side * w * 0.42
            d.rounded_rectangle([hx0 - w * 0.11, y0 + h * 0.1, hx0 + w * 0.11, y1 + h * 0.45],
                                radius=w * 0.08, fill=color)
        d.chord(box, 180, 360, fill=color)
    elif style == "curly":
        import math as _m
        for i in range(7):
            a = math.radians(180 - i * 25)
            cx_i = cx + math.cos(a) * w * 0.38
            cy_i = y0 + h * 0.18 - math.sin(a) * h * 0.18
            r = w * 0.13
            d.ellipse([cx_i - r, cy_i - r, cx_i + r, cy_i + r], fill=color)
        d.chord([x0, y0 + h * 0.05, x1, y0 + h * 0.55], 180, 360, fill=color)
    elif style == "spiky":
        for i in range(5):
            bx = x0 + w * (0.18 + i * 0.16)
            d.polygon([(bx, y0 + h * 0.28), (bx + w * 0.09, y0 - h * 0.22), (bx + w * 0.18, y0 + h * 0.28)], fill=color)
        d.chord([x0, y0 + h * 0.08, x1, y0 + h * 0.5], 180, 360, fill=color)
    elif style == "side_part":
        d.chord(box, 180, 360, fill=color)
        d.rectangle([x0 + w * 0.30, y0 + h * 0.10, x0 + w * 0.34, y0 + h * 0.42], fill=(247, 243, 234))
    elif style == "bun":
        d.chord(box, 180, 360, fill=color)
        r = w * 0.16
        d.ellipse([cx - r, y0 - r * 1.2, cx + r, y0 + r * 0.6], fill=color, outline=INK, width=max(2, int(w * 0.015)))
    else:  # short / cap-like default
        d.chord(box, 180, 360, fill=color)


def eye_r(face, head_w, view_side=False):
    size = face.get("eye_size", "medium")
    base = {"small": 0.055, "medium": 0.075, "large": 0.10, "very_large": 0.13}.get(size, 0.075)
    shape = face.get("eyes", "")
    if shape == "dot":
        base *= 0.45
    if view_side:
        base *= 0.85
    return head_w * base


def draw_eye(d, cx, cy, r, spec_face, expr):
    color = hx(spec_face.get("eye_color", "#1a1512"))
    shape = spec_face.get("eyes", "")
    if expr in ("angry",) and shape == "angular":
        d.polygon([(cx - r, cy - r * 0.4), (cx + r, cy - r * 0.9), (cx + r, cy + r * 0.5), (cx - r, cy + r * 0.2)], fill=color)
        return
    if shape in ("sleepy",) or expr == "bored":
        d.line([cx - r, cy, cx + r, cy], fill=INK, width=max(2, int(r * 0.35)))
        return
    d.ellipse([cx - r, cy - r * 0.78, cx + r, cy + r * 0.78], fill="white", outline=INK, width=max(2, int(r * 0.28)))
    pr = r * (0.42 if shape == "dot" else 0.34)
    d.ellipse([cx - pr, cy - pr, cx + pr, cy + pr], fill=color)


def draw_mouth(d, cx, cy, w, expr, style=""):
    lw = max(3, int(w * 0.035))
    if expr in ("happy", "cheerful"):
        d.arc([cx - w * 0.30, cy - w * 0.28, cx + w * 0.30, cy + w * 0.30], 15, 165, fill=INK, width=lw)
    elif expr == "sad":
        d.arc([cx - w * 0.26, cy - w * 0.05, cx + w * 0.26, cy + w * 0.45], 195, 345, fill=INK, width=lw)
    elif expr == "angry":
        d.line([cx - w * 0.28, cy, cx + w * 0.28, cy], fill=INK, width=lw)
    elif expr in ("surprised", "shock", "speaking"):
        d.ellipse([cx - w * 0.16, cy - w * 0.20, cx + w * 0.16, cy + w * 0.20], fill="#6b1f24", outline=INK, width=lw)
    elif expr == "smug":
        d.arc([cx - w * 0.05, cy - w * 0.30, cx + w * 0.38, cy + w * 0.22], 20, 130, fill=INK, width=lw)
    else:  # neutral / friendly
        if style == "wide":
            d.arc([cx - w * 0.38, cy - w * 0.30, cx + w * 0.38, cy + w * 0.34], 15, 165, fill=INK, width=lw)
        else:
            d.arc([cx - w * 0.24, cy - w * 0.22, cx + w * 0.24, cy + w * 0.30], 20, 160, fill=INK, width=lw)


def draw_character(d, spec, cx, top, total_h, view="front", expr=None):
    prop = spec.get("proportion", {}) if isinstance(spec.get("proportion"), dict) else {}
    face = spec.get("face", {}) if isinstance(spec.get("face"), dict) else {}
    hair_spec = spec.get("hair", {}) if isinstance(spec.get("hair"), dict) else {}
    clothes = spec.get("clothes", {}) if isinstance(spec.get("clothes"), dict) else {}
    skin = hx((spec.get("skin") or {}).get("hex", "#f1c7a0"))
    hair_col = hx(hair_spec.get("color", "#2b2118"))
    top_col = hx(clothes.get("top_hex", "#d9924b"))
    bot_col = hx(clothes.get("bottom_hex", "#5786ae"))
    expr = expr or face.get("mouth_default") or spec.get("default_expression") or "neutral"
    if expr == "friendly":
        expr = "happy"
    head_units = float(prop.get("head_units") or 6.5)
    unit = total_h / max(head_units, 3.0)
    head_h = unit
    shape = face.get("shape", "round")
    ratio = {"round": 0.92, "oval": 0.82, "square": 0.95, "elongated": 0.72, "triangle": 0.85, "custom": 0.88}.get(shape, 0.9)
    head_w = head_h * ratio
    if view == "side":
        head_w *= 0.66
    x0, y0 = cx - head_w / 2, top
    x1, y1 = cx + head_w / 2, top + head_h
    build = str(prop.get("build", "average")).lower()
    torso_w = unit * {"slim": 1.4, "broad": 1.85, "rounded": 1.7}.get(build, 1.55)
    shoulder_y = y1 + unit * 0.10
    hip_y = top + total_h * 0.62
    feet_y = top + total_h * 0.97
    lw = max(3, int(head_w * 0.035))

    # Legs first (behind torso bottom band is drawn over hips).
    leg_w = unit * 0.30
    for side in (-1, 1):
        lx = cx + side * torso_w * 0.22
        if view == "side":
            lx = cx + side * torso_w * 0.08
        d.rounded_rectangle([lx - leg_w / 2, hip_y, lx + leg_w / 2, feet_y - unit * 0.07],
                            radius=leg_w * 0.4, fill=bot_col, outline=INK, width=lw)
        # Feet / shoes.
        foot_col = skin if "bare" in str(face.get("feet", "")) else SHOE
        d.ellipse([lx - leg_w * 0.85, feet_y - unit * 0.09, lx + leg_w * 0.85, feet_y], fill=foot_col, outline=INK, width=lw)

    # Torso: top colour upper, bottom colour band at hips.
    rr(d, [cx - torso_w / 2, shoulder_y, cx + torso_w / 2, hip_y + unit * 0.12],
       unit * 0.18, fill=top_col, outline=INK, width=lw)
    d.rectangle([cx - torso_w / 2, hip_y - unit * 0.04, cx + torso_w / 2, hip_y + unit * 0.12], fill=bot_col)

    # Arms + hands (front/back draw both; side draws near arm over body).
    sides = (-1, 1) if view != "side" else (1,)
    for side in sides:
        sx = cx + side * torso_w * 0.48
        hx_ = cx + side * (torso_w * 0.62)
        hy_ = hip_y + unit * 0.10
        ex = (sx + hx_) / 2 + side * unit * 0.05
        ey = (shoulder_y + hy_) / 2
        d.line([sx, shoulder_y + unit * 0.06, ex, ey], fill=top_col, width=int(unit * 0.22))
        d.line([ex, ey, hx_, hy_], fill=skin, width=int(unit * 0.20))
        hr = unit * 0.11
        d.ellipse([hx_ - hr, hy_ - hr * 0.8, hx_ + hr, hy_ + hr * 0.8], fill=skin, outline=INK, width=max(2, lw - 1))
        hand_style = str(face.get("hands", clothes.get("hands", "mitten")))
        if hand_style in ("4-finger cartoon", "5-finger simplified"):
            n = 4 if "4-finger" in hand_style else 5
            for fi in range(n):
                fx = hx_ + (fi - (n - 1) / 2) * hr * 0.55
                d.line([fx, hy_ + hr * 0.5, fx, hy_ + hr * 1.25], fill=INK, width=max(2, int(hr * 0.28)))

    # Neck.
    d.rounded_rectangle([cx - head_w * 0.16, y1 - unit * 0.06, cx + head_w * 0.16, shoulder_y + unit * 0.08],
                        radius=unit * 0.05, fill=skin, outline=INK, width=lw)

    # Head base by shape.
    if shape == "square":
        rr(d, [x0, y0, x1, y1], head_h * 0.16, fill=skin, outline=INK, width=lw)
    elif shape == "triangle":
        d.polygon([(cx - head_w / 2, y0 + head_h * 0.15), (cx + head_w / 2, y0 + head_h * 0.15),
                   (cx, y1)], fill=skin, outline=INK, width=lw)
    else:
        d.ellipse([x0, y0, x1, y1], fill=skin, outline=INK, width=lw)

    # Ears (front/back both; side one).
    ear_r = head_h * (0.09 if str(face.get("ears", "medium")) in ("large",) else 0.065)
    ear_sides = (-1, 1) if view != "side" else (1,)
    for side in ear_sides:
        ex = cx + side * head_w * 0.5
        ey = y0 + head_h * 0.55
        d.ellipse([ex - ear_r, ey - ear_r * 1.25, ex + ear_r, ey + ear_r * 1.25], fill=skin, outline=INK, width=lw)

    # Hair by style (front/side/back mass).
    hair_style = str(hair_spec.get("style", "short")).lower().replace(" ", "_")
    if view == "back":
        # Back of head: hair mass covers most of the skull.
        d.chord([x0, y0, x1, y1 + head_h * 0.18], 180, 360, fill=hair_col)
        d.rectangle([x0 + head_w * 0.08, y0 + head_h * 0.3, x1 - head_w * 0.08, y1], fill=hair_col)
    elif view == "side":
        d.chord([x0 - head_w * 0.08, y0 - head_h * 0.04, x1 + head_w * 0.05, y0 + head_h * 0.55], 160, 380, fill=hair_col)
    else:
        draw_hair(d, hair_style, [x0, y0, x1, y1], hair_col)

    if view == "back":
        return

    # Face features.
    eye_y = y0 + head_h * 0.46
    if view == "side":
        # Profile: nose bump, one eye, mouth near front edge.
        nose_y = y0 + head_h * 0.60
        d.polygon([(x1 - head_w * 0.05, nose_y), (x1 + head_w * 0.16, nose_y + head_h * 0.10),
                   (x1 - head_w * 0.05, nose_y + head_h * 0.20)], fill=skin, outline=INK, width=lw)
        draw_eye(d, cx + head_w * 0.22, eye_y, eye_r(face, head_w, view_side=True), face, expr)
        draw_mouth(d, cx + head_w * 0.28, y0 + head_h * 0.80, head_w * 0.4, expr, face.get("mouth", ""))
        return

    dx = head_w * 0.21
    r = eye_r(face, head_w)
    for side in (-1, 1):
        draw_eye(d, cx + side * dx, eye_y, r, face, expr)
        # Brows.
        tilt = {"angry": 14, "shock": -5, "panic": -14}.get(expr, 0)
        bw = str(face.get("brows", "medium"))
        blw = max(3, int(head_w * (0.045 if bw == "thick" else 0.03 if bw == "thin" else 0.038)))
        by = eye_y - r * 1.7
        if bw != "none":
            d.line([cx + side * dx - r * 1.15, by + side * tilt * 0.12, cx + side * dx + r * 1.15, by - side * tilt * 0.12],
                   fill=INK, width=blw)
    # Nose by style.
    nose = str(face.get("nose", "small_round"))
    ny = y0 + head_h * 0.63
    if nose == "dot":
        d.ellipse([cx - head_w * 0.035, ny - head_w * 0.035, cx + head_w * 0.035, ny + head_w * 0.035], fill=INK)
    elif nose in ("long",):
        d.line([cx, ny - head_h * 0.08, cx + head_w * 0.05, ny + head_h * 0.10], fill=INK, width=max(2, lw - 1))
    elif nose in ("wide", "angular"):
        d.polygon([(cx - head_w * 0.10, ny + head_h * 0.08), (cx + head_w * 0.10, ny + head_h * 0.08),
                   (cx, ny - head_h * 0.06)], fill=skin, outline=INK, width=lw)
    else:
        d.arc([cx - head_w * 0.07, ny - head_h * 0.05, cx + head_w * 0.07, ny + head_h * 0.10], 20, 160, fill=INK, width=max(2, lw - 1))
    # Mouth.
    draw_mouth(d, cx, y0 + head_h * 0.80, head_w * 0.62, expr, face.get("mouth", ""))
    # Signature marks.
    mark = str(face.get("distinguishing_mark", ""))
    # Also check clothes.accessory for glasses/cap/scarf mentions.
    accessory = str(clothes.get("accessory", ""))
    combined = (mark + " " + accessory).lower()
    if "freckle" in combined:
        for sx, sy in [(-0.30, 0.66), (0.30, 0.66), (-0.24, 0.60), (0.24, 0.60)]:
            fx, fy = cx + sx * head_w, y0 + sy * head_h
            d.ellipse([fx - 2, fy - 2, fx + 2, fy + 2], fill=INK)
    if "glass" in combined:
        gr = head_w * 0.20
        for side in (-1, 1):
            gx = cx + side * dx
            d.ellipse([gx - gr, eye_y - gr * 0.8, gx + gr, eye_y + gr * 0.8], outline=INK, width=max(3, lw))
        d.line([cx - dx + gr, eye_y, cx + dx - gr, eye_y], fill=INK, width=max(2, lw - 1))
    if "cap" in combined and hair_style != "cap":
        d.chord([x0 - head_w * 0.04, y0 - head_h * 0.06, x1 + head_w * 0.04, y0 + head_h * 0.34], 180, 360, fill=bot_col, outline=INK, width=lw)


def load_font(size):
    for p in (r"C:\Windows\Fonts\Nirmala.ttc", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"):
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()


def main():
    if len(sys.argv) != 3:
        print("Usage: python3 make_character.py <spec.json> <outdir>")
        return 2
    spec_path, outdir = Path(sys.argv[1]), Path(sys.argv[2])
    spec = json.loads(spec_path.read_text(encoding="utf-8"))
    cid = spec.get("character_id", "character")
    outdir.mkdir(parents=True, exist_ok=True)

    views = {}
    for view, fname in (("front", "front"), ("side", "side"), ("back", "back")):
        im = Image.new("RGB", (640, 880), BG)
        d = ImageDraw.Draw(im)
        draw_character(d, spec, 320, 50, 800, view=view)
        path = outdir / f"{cid}-{fname}.png"
        im.save(path)
        views[view] = im

    # Expressions grid (heads front, 3 x 2).
    exprs = ["neutral", "happy", "sad", "angry", "surprised", "speaking"]
    grid = Image.new("RGB", (960, 680), BG)
    gd = ImageDraw.Draw(grid)
    font = load_font(26)
    for i, e in enumerate(exprs):
        col, row = i % 3, i // 3
        cx = 160 + col * 320
        top = 20 + row * 340
        # Bigger head crop: draw scaled-up character, cell clips below anyway.
        cell = Image.new("RGB", (300, 300), BG)
        cd = ImageDraw.Draw(cell)
        draw_character(cd, spec, 150, 8, 520, view="front", expr=e)
        grid.paste(cell, (cx - 150, top))
        gd.text((cx, top + 312), e, font=font, fill=INK, anchor="mm")
    expr_path = outdir / f"{cid}-expressions.png"
    grid.save(expr_path)

    # Combined sheet: front / side / back on top, expressions below.
    sheet = Image.new("RGB", (1720, 1960), BG)
    for im, x in ((views["front"], 20), (views["side"], 580), (views["back"], 1140)):
        sheet.paste(im.resize((540, 742)), (x, 10))
    sheet.paste(grid.resize((1680, 1190)), (20, 762))
    sheet_path = outdir / f"{cid}-sheet.png"
    sheet.save(sheet_path)

    print(f"Character sheets done for {cid}:")
    for p in (outdir / f"{cid}-front.png", outdir / f"{cid}-side.png",
              outdir / f"{cid}-back.png", expr_path, sheet_path):
        print(f" - {p}")
    print("LOOK at the sheet before locking: silhouette readable? face grid consistent? no stray colours?")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
