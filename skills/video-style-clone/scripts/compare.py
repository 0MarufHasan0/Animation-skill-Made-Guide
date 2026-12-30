#!/usr/bin/env python3
"""Compare your video with the reference it should look like.

  python3 compare.py ref.mp4 demo.mp4 --out compare

Prints a table of measured differences and writes side_by_side.jpg (top row: reference, bottom row: yours).
"""
import argparse, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from decode import measure  # noqa: E402
from stylelib import measure_style  # noqa: E402


def read(v):
    p = measure("probe", v)
    if not p.get("ok"):
        sys.exit(f"Could not read {v}: {p.get('error')}")
    s = measure("cuts", v).get("shots", [])
    try:
        fps = float(p.get("fps") or 30)
    except ValueError:
        fps = 30.0
    return p["duration"], fps, s, measure_style(v, p["duration"], fps, s)


def far(a, b):  # distance from each big reference colour to the nearest colour in the new video
    rgb = lambda x: [int(x[i:i + 2], 16) for i in (1, 3, 5)]
    d = [(min(sum((p - q) ** 2 for p, q in zip(rgb(x), rgb(y))) ** .5 for y, _ in b), n) for x, n in a[:6]]
    return sum(k * n for k, n in d) / max(sum(n for _, n in d), .01)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("ref"); ap.add_argument("mine"); ap.add_argument("--out", default="compare")
    a = ap.parse_args(); out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(2) as ex:
        (da, fa, sa, A), (db, fb, sb, B) = ex.map(read, (a.ref, a.mine))
    rows = []
    def row(name, x, y, ok, tip): rows.append((name, x, y, "close" if ok else "FIX", "" if ok else tip))
    med = lambda s: sorted(k["seconds"] for k in s)[len(s) // 2] if s else 0
    ma, mb = med(sa), med(sb)
    row("Median shot, s", f"{ma:.2f}", f"{mb:.2f}", abs(ma - mb) <= .25 * max(ma, .1), "change shot lengths")
    f = far(A["colours"], B["colours"])
    row("Colour distance", "0", f"{f:.0f}", f < 42, "use the hex colours from DECODE.md")
    row("Brightness", A["brightness"], B["brightness"], abs(A["brightness"] - B["brightness"]) < 28, "light, sky or finish.bright")
    row("Colourfulness", A["colourfulness"], B["colourfulness"], abs(A["colourfulness"] - B["colourfulness"]) < .1, "colors.sat or finish.sat")
    for k, n in (("dark_lines", "Dark lines, %"), ("light_lines", "Light lines, %")):
        x, y = A[k][0], B[k][0]; row(n, x, y, abs(x - y) <= max(1.0, x * .5), "ink, inkColor or finish.line")
    x, y = A["grain"], B["grain"]; row("Texture", x, y, abs(x - y) <= max(.8, x * .45), "finish.grain, paper or halftone")
    sx, sy = (fa / (A["steps"] or 1), fb / (B["steps"] or 1)); row("Pictures per second", f"{sx:.0f}", f"{sy:.0f}", abs(sx - sy) <= max(4, sx * .3), "set fps")
    row("Corner brightness", A["vignette"], B["vignette"], abs(A["vignette"] - B["vignette"]) < .25, "finish.vignette or the background")
    bx, by = A["border"], B["border"]; t = lambda b: f"{b[0]} {b[1]}%" if b else "none"
    row("Border", t(bx), t(by), bool(bx) == bool(by), "finish.frame")
    L = ["| What | Reference | Yours | Result | Change |", "|---|---|---|---|---|"] + ["| " + " | ".join(map(str, r)) + " |" for r in rows]
    n = 6; f = out / "side_by_side.jpg"
    cmd = ["ffmpeg", "-v", "error", "-y"]
    for v, d in ((a.ref, da), (a.mine, db)):
        for i in range(n):
            cmd += ["-ss", f"{d * (i + .5) / n:.3f}", "-i", str(v)]
    flt = "".join(f"[{i}:v]trim=end_frame=1,scale=320:568:force_original_aspect_ratio=decrease,pad=320:568:-1:-1,setsar=1[v{i}];" for i in range(2 * n))
    flt += "".join(f"[v{i}]" for i in range(n)) + f"hstack={n}[a];" + "".join(f"[v{i}]" for i in range(n, 2 * n)) + f"hstack={n}[b];[a][b]vstack"
    subprocess.run([*cmd, "-filter_complex", flt, "-frames:v", "1", "-q:v", "3", str(f)])
    fix = sum(r[3] == "FIX" for r in rows)
    L += ["", f"{len(rows) - fix} of {len(rows)} close. Numbers cannot judge drawing or character design: open {f.resolve()} and compare by eye."]
    (out / "COMPARE.md").write_text("\n".join(L) + "\n"); print("\n".join(L))


if __name__ == "__main__":
    main()
