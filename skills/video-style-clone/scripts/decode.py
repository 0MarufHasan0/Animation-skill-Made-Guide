#!/usr/bin/env python3
"""Decode a reference video into measured style facts and pictures.

  python3 decode.py ref.mp4 --out decode              local file
  python3 decode.py https://youtube.com/... --out decode   link (needs yt-dlp installed)
Options: --lang hi (speech language), --no-speech

Writes DECODE.md (read this), overview sheets, one strip per early cut, true-size stills and close-ups of the texture,
a strip of consecutive frames that shows how things move, style.json, and transcript.json when there is speech.
Needs Node (npx hyperframes) and ffmpeg. Free and local.
"""
import argparse, json, os, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from stylelib import camera, measure_style, pieces, words_for  # noqa: E402

HF = os.environ.get("HYPERFRAMES", "npx --yes hyperframes@0.10.63").split()


def run(cmd, timeout=600, cwd=None):
    try:
        return subprocess.run(cmd, capture_output=True, text=True, timeout=timeout, cwd=cwd)
    except subprocess.TimeoutExpired:
        return subprocess.CompletedProcess(cmd, 124, "", "timed out")


def measure(op, video, *extra):
    r = run([*HF, "measure", op, str(video), *map(str, extra)])
    try:
        d = json.loads(r.stdout)
    except ValueError:
        return {"ok": False, "error": (r.stderr or r.stdout).strip()[-300:]}
    d.pop("_meta", None)
    return d


def fetch(link, out):
    if not shutil.which("yt-dlp"):
        sys.exit("NEEDS_FILE: yt-dlp is not installed, so links cannot be opened. Ask the user to either install yt-dlp "
                 "or save the video themselves and give the file path. Do not guess the style from the link.")
    r = run(["yt-dlp", "--no-playlist", "-f", "bv*[height<=1920]+ba/b", "--merge-output-format", "mp4",
             "-o", str(out / "ref.%(ext)s"), "--", link])
    f = out / "ref.mp4"
    if r.returncode or not f.exists():
        sys.exit("NEEDS_FILE: the link could not be opened (Instagram often needs a login). Ask the user for the video "
                 "file instead. Do not guess the style.\n" + r.stderr.strip()[-400:])
    return f


def still(video, t, f, vf):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.3f}", "-i", str(video), "-frames:v", "1", "-vf", vf, "-q:v", "2", str(f)], capture_output=True)
    return f if f.exists() else None


def style_pictures(video, out, shots, dur, fps):
    """Stills at full size, 1:1 close-ups, and 12 consecutive frames of the longest early shot."""
    d = out / "style"; d.mkdir(exist_ok=True)
    S = pieces(shots, dur, .3)
    pick = S if len(S) <= 6 else [S[round(i * (len(S) - 1) / 5)] for i in range(6)]
    jobs = []
    for i, s in enumerate(pick, 1):
        t = s["start"] + s["seconds"] * .55
        jobs.append((t, d / f"still{i}.jpg", "scale=720:-2"))
        if i <= 3:
            jobs.append((t, d / f"closeup{i}.jpg", "scale=1080:-2,crop=540:540,scale=1080:1080:flags=neighbor"))
    m = max(S[:6], key=lambda s: s["seconds"]); t = m["start"] + min(.4, m["seconds"] * .2)
    jobs.append((t, d / "motion.jpg", f"scale=270:-2,tile=6x2"))
    with ThreadPoolExecutor(4) as ex:
        return [f for f in ex.map(lambda j: still(video, *j), jobs) if f]


def speech(video, out, lang):
    d = out / "speech"
    d.mkdir(exist_ok=True)
    cmd = [*HF, "transcribe", str(video), "--dir", str(d), "--json"]
    cmd += ["--language", lang, "--model", "small"] if lang else []
    r = run(cmd, 900)
    f = d / "transcript.json"
    if not f.exists():
        return None, (r.stderr or r.stdout).strip()[-300:]
    data = json.loads(f.read_text())
    words = data if isinstance(data, list) else data.get("words", [])
    return [w for w in words if w.get("text", "").strip()], None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("source"); ap.add_argument("--out", default="decode")
    ap.add_argument("--lang"); ap.add_argument("--no-speech", action="store_true")
    a = ap.parse_args()
    out = Path(a.out).resolve(); out.mkdir(parents=True, exist_ok=True)
    video = fetch(a.source, out) if a.source.startswith(("http://", "https://")) else Path(a.source).resolve()
    if not video.exists():
        sys.exit(f"No file at {video}")
    p = measure("probe", video)
    if not p.get("ok"):
        sys.exit(f"Could not read the video: {p.get('error')}")
    dur = p["duration"]
    every = 0.5 if dur <= 20 else 1 if dur <= 75 else round(dur / 72, 1)
    cuts = measure("cuts", video)
    shots = cuts.get("shots", [])
    # consecutive frames around the first cuts show how transitions and captions really move
    strips = [(max(0, c["t"] - 0.2), min(dur, c["t"] + 0.3)) for c in cuts.get("cuts", [])[:4]]
    fps = p.get("fps") or 30
    try:
        fps = float(fps)
    except (TypeError, ValueError):
        fps = 30.0
    with ThreadPoolExecutor(4) as ex:
        sheet = ex.submit(measure, "frames", video, "--every", every, "--out", out / "overview")
        look = ex.submit(measure, "look", video)
        style = ex.submit(measure_style, video, dur, fps, shots)
        pics = ex.submit(style_pictures, video, out, shots, dur, fps)
        moves = [ex.submit(camera, video, s["start"] + .06, s["end"] - .08) if s["seconds"] > .4 else None for s in shots[:40]]
        words = ex.submit(speech, video, out, a.lang) if p.get("audio") and not a.no_speech else None
        sp = [ex.submit(measure, "frames", video, "--range", f"{s:.2f},{e:.2f}", "--out", out / f"cut{i + 1}") for i, (s, e) in enumerate(strips)]
        style, pics, moves = style.result(), pics.result(), [m.result() if m else None for m in moves]
        sheet, look, sp = sheet.result(), look.result(), [x.result() for x in sp]
        words, werr = words.result() if words else (None, "no sound or skipped")

    L = [f"# Decode: {video.name}", "", "Everything here is measured. What you see in the pictures goes in STYLE.md.", "",
         f"- Frame: {p['width']}x{p['height']} at {p['fps_text']} fps, {dur:.2f} s, sound: {'yes' if p.get('audio') else 'no'}"]
    if cuts.get("ok") and shots:
        ln = sorted(s["seconds"] for s in shots)
        first = [s["seconds"] for s in shots if s["start"] < 3]
        L += [f"- Shots: {len(shots)}, median {ln[len(ln) // 2]:.2f} s, shortest {ln[0]:.2f} s, longest {ln[-1]:.2f} s",
              f"- Cuts per 10 s: {(len(shots) - 1) / dur * 10:.1f}; shots starting in the first 3 s: {len(first)}"]
    else:
        L.append(f"- Cuts: FAILED ({cuts.get('error')})")
    if look.get("ok"):
        L.append(f"- Look: brightness {look['luma']}/255, contrast {look['contrast']}, saturation {look['saturation']}, warmth {look['warmth']}")
    if words:
        span = max(words[-1]["end"] - words[0]["start"], 0.1)
        L += [f"- Speech: {len(words)} words, {len(words) / span:.1f} words/s, first word at {words[0]['start']:.2f} s",
              f"- Words in the first 3 s: \"{' '.join(w['text'].strip() for w in words if w['start'] < 3)}\""]
    else:
        L.append(f"- Speech: none read ({werr})")
    (out / "style.json").write_text(json.dumps(style, indent=1))
    L += ["", "## Style", *words_for(style, fps), "", "Colours in each shot, largest first:",
          *[f"- {t:.1f} s: {', '.join(f'{x} {n * 100:.0f}%' for x, n in c)}" for t, c in style["per_shot"]]]
    L += ["", "## Pictures to open", *[f"- {x}" for x in pics], *[f"- {x}" for x in sheet.get("sheets", [])],
          *[f"- {q} (frames around cut {i + 1})" for i in range(len(sp)) for q in sorted(map(str, (out / f"cut{i + 1}").glob("*.*")))]]
    if not sheet.get("ok"):
        L.append(f"- Overview FAILED ({sheet.get('error')})")
    L += ["", "## Shots", "Camera is a rough estimate: moving characters can fool it. Check it in the pictures.", "", "| # | start | seconds | camera | said during it |", "|---|---|---|---|---|"]
    for i, s in enumerate(shots, 1):
        said = " ".join(w["text"].strip() for w in words or [] if s["start"] <= w["start"] < s["end"])
        L.append(f"| {i} | {s['start']:.2f} | {s['seconds']:.2f} | {(moves[i - 1] if i <= len(moves) else None) or '-'} | {said.replace('|', '/')} |")
    (out / "DECODE.md").write_text("\n".join(L) + "\n", encoding="utf-8")
    print("\n".join(L[:20])); print(f"\nFull report: {out / 'DECODE.md'}")


if __name__ == "__main__":
    main()
