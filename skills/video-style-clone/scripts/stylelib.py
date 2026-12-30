"""Style measurements shared by decode.py and compare.py. Needs only ffmpeg and the Python standard library."""
import subprocess
from pathlib import Path


def frames(video, w, h, rgb=True, start=0.0, seconds=None, fps=None, limit=None, fit="scale"):
    """Decoded frames as bytes. fit="crop" keeps real pixels from the middle, so texture and line width stay true."""
    vf = [f"fps={fps}"] if fps else []
    vf.append(f"scale={w}:{h}:flags=area" if fit == "scale" else f"scale=1080:-2,crop={w}:{h}")
    cmd = ["ffmpeg", "-v", "error", "-ss", f"{max(start, 0):.3f}", "-i", str(video)]
    if seconds:
        cmd += ["-t", f"{seconds:.3f}"]
    if limit:
        cmd += ["-frames:v", str(limit)]
    cmd += ["-vf", ",".join(vf), "-an", "-fps_mode", "passthrough", "-f", "rawvideo", "-pix_fmt", "rgb24" if rgb else "gray", "-"]
    d = subprocess.run(cmd, capture_output=True).stdout
    n = w * h * (3 if rgb else 1)
    return [d[i:i + n] for i in range(0, len(d) - n + 1, n)]


hexc = lambda c: "#%02x%02x%02x" % tuple(int(round(max(0, min(255, v)))) for v in c)
lum = lambda r, g, b: r * .3 + g * .59 + b * .11
med = lambda v: sorted(v)[len(v) // 2] if v else 0


def colours(px, top=6):
    """Largest colour groups in one RGB frame: [(hex, share)]"""
    box = {}
    for i in range(0, len(px), 3):
        k = (px[i] >> 5, px[i + 1] >> 5, px[i + 2] >> 5)
        b = box.setdefault(k, [0, 0, 0, 0])
        b[0] += 1; b[1] += px[i]; b[2] += px[i + 1]; b[3] += px[i + 2]
    out = []
    for n, r, g, b in sorted(box.values(), reverse=True):
        c = (r / n, g / n, b / n)
        near = next((o for o in out if sum(abs(x - y) for x, y in zip(o[0], c)) < 54), None)
        if near:
            near[1] += n
        else:
            out.append([c, n])
    out.sort(key=lambda o: -o[1])
    return [(hexc(c), n * 3 / len(px)) for c, n in out[:top]]


def lines(g, w, h):
    """Thin dark and light lines in a true-size grey crop: share of pixels, and usual width in px at 1080 wide."""
    res = {}
    for name, sign in (("dark", 1), ("light", -1)):
        hits, widths = 0, []
        for y in range(4, h - 4, 5):
            row = g[y * w:(y + 1) * w]; x = 20
            while x < w - 44:
                if sign * (row[x - 3] - row[x]) > 38:
                    e = x
                    while e < x + 24 and sign * (row[x - 3] - row[e]) > 30:
                        e += 1
                    if e - x < 24 and abs(row[min(e + 3, w - 1)] - row[x]) > 34:
                        hits += e - x; widths.append(e - x)
                    x = e + 3
                else:
                    x += 1
        res[name] = (hits / (w * (h // 5)), med(widths) if len(widths) > 12 else 0)
    return res


def texture(g, w, h):
    """(fine noise in flat areas 0-255, share of the picture that is perfectly flat)"""
    q, flat, n = [], 0, 0
    for y in range(0, h - 8, 12):
        for x in range(0, w - 8, 12):
            v = [g[(y + j) * w + x + i] for j in range(0, 8, 2) for i in range(0, 8, 2)]
            m = sum(v) / 16; d = sum(abs(a - m) for a in v) / 16
            q.append(d); flat += d < .8; n += 1
    q.sort()
    return round(q[int(len(q) * .4)], 2), round(flat / max(n, 1), 2)


def steps(video, start, seconds, fps):
    """How often a new picture appears: 1 = every frame, 2 = "on twos" and so on."""
    f = frames(video, 96, 170, False, start, seconds)
    d = [sum(abs(a - b) for a, b in zip(p, q)) / len(p) for p, q in zip(f, f[1:])]
    if len(d) < 8 or max(d) < .15:
        return None
    big = sorted(d)[int(len(d) * .9)]
    new = sum(x > max(.06, big * .18) for x in d)
    return round(len(d) / max(new, 1), 1)


def camera(video, a, b):
    """Rough camera move between two moments: zoom factor and shift in % of the frame."""
    W, H = 36, 64
    p, q = (frames(video, W, H, False, t, limit=1) for t in (a, b))
    if not p or not q:
        return None
    p, q = p[0], q[0]
    best = None
    for z in (.7, .78, .86, .93, 1, 1.07, 1.15, 1.25, 1.38):
        for dx in range(-9, 10, 3 if z != 1 else 1):
            for dy in range(-9, 10, 3 if z != 1 else 1):
                e = n = 0
                for y in range(4, H - 4, 3):
                    sy = int((y - H / 2 - dy) / z + H / 2)
                    if not 0 <= sy < H:
                        continue
                    for x in range(2, W - 2, 2):
                        sx = int((x - W / 2 - dx) / z + W / 2)
                        if 0 <= sx < W:
                            e += abs(q[y * W + x] - p[sy * W + sx]); n += 1
                if n > 150:
                    s = e / n + .4 * (abs(z - 1) * 4 + (abs(dx) + abs(dy)) * .08)
                    if best is None or s < best[0]:
                        best = (s, z, dx / W * 100, dy / H * 100)
    if not best:
        return None
    s, z, dx, dy = best
    if s > 24:
        return "large change, look at the pictures"
    w = []
    if z > 1.04: w.append(f"push in x{z:.2f}")
    if z < .96: w.append(f"pull out x{z:.2f}")
    if abs(dx) > 5: w.append(f"picture moves {'right' if dx > 0 else 'left'} {abs(dx):.0f}%")
    if abs(dy) > 5: w.append(f"picture moves {'down' if dy > 0 else 'up'} {abs(dy):.0f}%")
    return ", ".join(w) or "still"


def border(shots_px, w, h):
    """A margin that keeps one colour in every sampled shot: (hex, % of width) or None"""
    if len(shots_px) < 2:
        return None
    ref = shots_px[0][(h // 2 * w + 1) * 3:(h // 2 * w + 1) * 3 + 3]
    depth = 0
    for x in range(w // 5):
        ok = all(sum(abs(px[(y * w + xx) * 3 + c] - ref[c]) for c in range(3)) < 40 for px in shots_px for y in range(h // 6, h * 5 // 6, 6) for xx in (x, w - 1 - x))
        if not ok:
            break
        depth = x + 1
    return (hexc(ref), round(depth / w * 100, 1)) if depth else None


def pieces(shots, dur, least=.2, longest=3.2):
    """Shots to sample. A long shot, or several joined by dissolves, is split so every part is seen."""
    out = []
    for s in [s for s in shots if s["seconds"] >= least] or [{"start": 0, "end": dur, "seconds": dur}]:
        n = max(1, int(-(-s["seconds"] // longest)))
        out += [{"start": s["start"] + s["seconds"] * i / n, "end": s["start"] + s["seconds"] * (i + 1) / n, "seconds": s["seconds"] / n} for i in range(n)]
    return out


def measure_style(video, dur, fps, shots):
    """All style numbers for a video. shots = [{start, end, seconds}]"""
    S = pieces(shots, dur)
    pick = S if len(S) <= 10 else [S[round(i * (len(S) - 1) / 9)] for i in range(10)]
    W, H, small, per, L, T, V = 90, 160, [], [], [], [], []
    sat = []
    for s in pick:
        t = s["start"] + s["seconds"] * .55
        px = frames(video, W, H, True, t, limit=1)
        g = frames(video, 640, 640, False, t, limit=1, fit="crop")
        if not px or not g:
            continue
        px, g = px[0], g[0]; small.append(px); per.append((s, colours(px)))
        L.append(lines(g, 640, 640)); T.append(texture(g, 640, 640))
        at = lambda x0, x1, y0, y1: [lum(*px[(y * W + x) * 3:(y * W + x) * 3 + 3]) for y in range(y0, y1) for x in range(x0, x1)]
        corner = at(0, 9, 0, 14) + at(W - 9, W, 0, 14) + at(0, 9, H - 14, H) + at(W - 9, W, H - 14, H); mid = at(25, 65, 45, 115)
        V.append((sum(corner) / len(corner)) / max(sum(mid) / len(mid), 1))
        sat.append(sum(max(px[i:i + 3]) - min(px[i:i + 3]) for i in range(0, len(px), 3)) / (len(px) / 3) / 255)
    lu = [sum(lum(*px[i:i + 3]) for i in range(0, len(px), 3)) / (len(px) / 3) for px in small]
    longest = sorted(S, key=lambda s: -s["seconds"])[:3]
    st = [x for x in (steps(video, s["start"] + .08, min(s["seconds"] - .12, 2.5), fps) for s in longest) if x]
    tot = {}
    for _, c in per:
        for x, n in c:
            tot[x] = tot.get(x, 0) + n / len(per)
    merged = []
    rgb = lambda x: [int(x[i:i + 2], 16) for i in (1, 3, 5)]
    for x, n in sorted(tot.items(), key=lambda k: -k[1]):
        near = next((m for m in merged if sum(abs(a - b) for a, b in zip(rgb(m[0]), rgb(x))) < 66), None)
        if near: near[1] += n
        else: merged.append([x, n])
    merged.sort(key=lambda m: -m[1])
    return {
        "colours": [(x, round(n, 3)) for x, n in merged[:8]],
        "per_shot": [(s["start"], c[:4]) for s, c in per],
        "brightness": round(sum(lu) / max(len(lu), 1)), "colourfulness": round(sum(sat) / max(len(sat), 1), 2),
        "dark_lines": (round(med([l["dark"][0] for l in L]) * 100, 1), med([l["dark"][1] for l in L if l["dark"][1]])),
        "light_lines": (round(med([l["light"][0] for l in L]) * 100, 1), med([l["light"][1] for l in L if l["light"][1]])),
        "grain": med([t[0] for t in T]), "flat": med([t[1] for t in T]),
        "steps": med(st) or None, "vignette": round(med(V), 2), "border": border(small, W, H),
    }


def words_for(m, fps):
    """The measurements as sentences."""
    c5 = sum(n for _, n in m["colours"][:5]); d, dw = m["dark_lines"]; l, lw = m["light_lines"]
    o = [f"- Colours by area: {', '.join(f'{x} {n * 100:.0f}%' for x, n in m['colours'])}",
         f"- The top 5 colours cover {c5 * 100:.0f}% of the picture ({'limited palette' if c5 > .8 else 'many colours'}); brightness {m['brightness']}/255, colourfulness {m['colourfulness']}",
         f"- Thin dark lines: {d}% of the picture, usually {dw or '-'} px wide; thin light lines: {l}%, usually {lw or '-'} px (at 1080 wide)",
         f"- Texture in calm areas: {m['grain']} ({'clean' if m['grain'] < .8 else 'light grain or soft shading' if m['grain'] < 2.5 else 'clear grain, paper or dots'}); perfectly flat area: {m['flat'] * 100:.0f}%"]
    if m["steps"]:
        o.append(f"- New picture every {m['steps']} frames, about {fps / m['steps']:.0f} per second ({'smooth' if m['steps'] < 1.4 else 'stepped, like hand-made animation'})")
    o.append(f"- Corners are {m['vignette']}x as bright as the middle; constant border: {'%s, %s%% of the width' % m['border'] if m['border'] else 'none'}")
    return o
