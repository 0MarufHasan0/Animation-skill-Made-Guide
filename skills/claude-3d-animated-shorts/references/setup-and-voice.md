# Setup & voice notes (claude-3d-animated-shorts)

## Install

```bash
git clone https://github.com/thuann-vn/claude-3d-animated-shorts ~/.claude/skills/claude-3d-animated-shorts
cd ~/.claude/skills/claude-3d-animated-shorts
bash scripts/fetch-assets.sh          # Xbot rig, horse, fonts (internet once, not bundled)
cd engine && npm install
```

Or copy this skill folder into `~/.claude/skills/` / project `.claude/skills/`
the same way. Props in `engine/assets/props/` are included (Kenney Furniture
Kit + KayKit Furniture Bits, CC0).

## Requirements

- Node 18+, Python 3 with Pillow, ffmpeg
- Chrome or Chromium for headless rendering (set `CHROME=/path/to/chrome`
  if `engine/render.cjs` cannot find the browser)

## Try it

```bash
cd engine
npx http-server -p 5310 -c-1 .
# http://localhost:5310/viewer.html            → orbit/zoom the cast (office)
# http://localhost:5310/viewer.html?set=home   → living room + kitchen
XQ="&viewer=1&skit=1" node engine/render.cjs out/skit.mp4 1080 1920 30   # 10 s office skit (from repo root paths)
```

Then in Claude Code: *"Use the 3D animated shorts skill and make a 40 s short about …"*.

## Voice — free default, ElevenLabs optional

- **Default (free/local):** the user's own recording → word timings →
  `tools/captions.py` word-by-word captions → ffmpeg overlay + loudnorm −14.
- **Optional paid:** `tools/tts.mjs` uses ElevenLabs and needs the user's
  own `ELEVENLABS_API_KEY` in the environment. It is never required and
  never used silently — ask first, and prefer the free recording path.
- `tools/fit.py --target 40` tempo-fits speech (≤ ×1.3) with a pause before
  the end line on long videos.

## Honest limits

- Rig/horse/fonts are downloaded by `scripts/fetch-assets.sh`, not bundled;
  furniture props in `engine/assets/props/` are CC0 and included.
- Avoid fast physical action (riding, fighting, precise grips, animals as
  leads) — keep 2–4 people in one place around one phenomenon.
- Upstream 2D variant lives in the sister skill `claude-animated-shorts`;
  this skill does not duplicate its `upstream-2d/` copy.
