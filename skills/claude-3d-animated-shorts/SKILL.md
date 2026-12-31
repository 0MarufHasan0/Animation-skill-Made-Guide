---
name: claude-3d-animated-shorts
description: Make vertical (9:16) animated story Shorts with real rigged 3D cartoon characters in three.js, in the style of the RicksClips YouTube channel — white deadpan heads, pear bodies, noodle limbs, lit 3D sets (office, home, rail), a cinematic darker grade, word-by-word captions and the story-first explainer formula. Use when asked for a 3D animated short, a RicksClips-style video, or to extend this engine. Voice defaults to the user's own recording or local TTS; ElevenLabs is an optional paid extra only.
---

# Claude 3D Animated Shorts

The workflow comes from the 2D billboard pipeline (see the sister skill
`claude-animated-shorts` in this pack): topic, then script, then voice, then
shot plan, then stills, then renders — but everything here is **true 3D**.
Characters are rigged models built by `engine/stickrig.js`, not billboards.
The look and story formula follow the RicksClips YouTube channel (style
study only; never copy their scripts, characters or footage — story,
characters and voice are always our own).

Bundled here: `engine/` (stickrig/world/post + CC0 Kenney/KayKit props),
`tools/` (TTS/caption helpers), `scripts/fetch-assets.sh` (downloads the
Xbot rig, horse and fonts from three.js examples — not redistributed here).
Based on the MIT-licensed `thuann-vn/claude-3d-animated-shorts` project and
its upstream `mromidev/claude-animated-shorts` — see `LICENSE.txt`.

## Setup (once)

```bash
bash scripts/fetch-assets.sh          # Xbot rig, horse, fonts (internet once)
cd engine && npm install
```

Needs Node 18+, Python 3 with Pillow, ffmpeg, and Chrome/Chromium for
headless rendering (set `CHROME=/path/to/chrome` if auto-detect fails).
Rendering is local frame-by-frame — no AI video generator, no paid APIs by
default (see Voice).

## Quality gates (stop on fail)

1. **Script gate:** user approves the script before building shots.
2. **Sample gate:** review the cast in `viewer.html` (orbit/zoom, moods,
   poses) and one still per set before any full render. Wait for OK.
3. **Score gate:** stills check — heads equal size, outline visible at the
   farthest shot, nothing floats, no hat clipping, captions clear of faces/UI,
   frame luma ~100–130 with heads brightest. Fix and re-shoot stills.
4. **Render gate:** render stills first (`render.cjs` stills mode), look at
   them, then the 10 s skit, then the full short.

## 1. Story (RicksClips formula)

Story-first explainers beat pure question-hooks. Beats:

1. State an odd act as a fact in line 1; show the consequence in the first 3 s.
2. Context: why they were there.
3. A doubter mocks it with one funny quoted line.
4. The hero replies, short and stubborn.
5. Early evidence favours the doubters; time ticks.
6. The disaster/turn hits the doubter.
7. The science in one line with a real number + one everyday analogy.
8. Cut the last line mid-sentence ("… then…") so it loops into line 1.

Target 35–45 s at ~4 words/s. Skits can be 10 s: setup → mistake → reaction.

## 2. Characters (`engine/stickrig.js`, options on `SR.build({...})`)

Values approved line-by-line against reference frames:

- **Head:** `headCol '#ffffff'`, `flatHead: true`, `headShape 'rround'`,
  `headR 0.3` — same head size for everyone; differences come from hats/clothes.
- **Outline:** `inkPx 4.5` measured in screen pixels at any zoom; dark brown
  `#2a1612`, never pure black. Front details snap onto the body surface.
- **Face:** small black oval eyes under a heavy flat lid, close/high;
  tiny frown mouth; no nose/cheeks. Moods are Canvas decals in `FACES`.
- **Body:** `roundBottom: true` pear, `bodyW 0.82`; flat clothes with
  `pattern: [kind, colour2]` (stripes, hstripes, pinstripe, plaid, dots,
  zigzag, vest); outfits via `details` (hoodie, vest+tie, polo…).
- **Limbs:** `noodle: true` smooth tubes, `limbK 0.6`, dark arms `#3a2418`,
  legs `#2b2230`, `mitten: true` white mittens; small dark shoes.
- **Hats:** `cap` (`capBack` backwards), `nonla`, `boonie`, `beret`, `pith`
  (nonla rides high so the head never pokes through).

Review the cast in `viewer.html` before any render (orbit/zoom, mood, pose).

## 3. Sets and look

- **Office/home** (`?viewer=1[&set=home]`): walls, floor, windows with sun
  shafts, furniture from Kenney/KayKit CC0 via `put(kit, name, x, z, ry, {k, y})`.
  Props use real PBR with no ink — only people are flat.
- **Lighting** (measured vs 12 reference Shorts, avg luma ~112/255): exposure
  0.42, saturation 1.2, contrast 1.22, warm 0.07, vignette 0.55; warm sun
  `#ffd29a`, cool blue hemisphere fill, `RoomEnvironment` 0.55, n8ao AO.
  `&light=bright` restores the old bright look.
- **Outdoor rail world** (`world.js`): track, poles, day/dusk sky, train;
  `?chase=1` desert test. Avoid fast physical action (riding, fighting,
  precise grips, animals as leads) — keep 2–4 people, one place, one phenomenon.

## 4. Shots

Write each shot as `shot(t0, (t) => { …pose…; look(camPos, target, fov); })`:
every shot moves a little (push/pan/rise), 2–3.5 s shots, OTS inserts for
screen content. Director's plan per sequence: establish (crane down, wide) →
hero (low angle, slow push-in, shallow DOF) → OTS insert → ECU + snap-zoom
on the action → whip pan between reactions → dolly-zoom + dutch tilt on the
"oh no". DOF per shot via `post.bokeh.uniforms.focus/aperture`; check stills
at start/middle/end of each move. Coworkers react with `face(c, 'wide')`,
head turns (`yawTo`) and "!" bubbles.

## 5. Voice, captions, render

Default (free/local): user's own recording → word timings → captions.
ElevenLabs in `tools/tts.mjs` is an **optional paid extra** — only with the
user's own `ELEVENLABS_API_KEY`, never a default and never required.

```bash
cd <work>
node tools/tts.mjs                # optional ElevenLabs: voice_raw.mp3 + timing_raw.json
python3 tools/fit.py --target 40  # tempo ≤ ×1.3 + pause before end line
CAP_Y=0.8 python3 tools/captions.py   # word-by-word captions → cap/overlay.mov
XQ="&viewer=1&skit=1" node engine/render.cjs out/video.mp4 1080 1920 30
ffmpeg -i out/video.mp4 -i cap/overlay.mov -i voice.wav …  # overlay + amix + loudnorm −14
```

`render.cjs out.mp4 W H fps t1 t2 …` writes stills only; look at them before
every full render. Preview: `npx http-server -p 5310 -c-1 .` in `engine/`,
open `viewer.html` (orbit cast) or `?viewer=1&skit=1` (10 s office skit).

## 6. QA checklist

- [ ] Heads same size; outline visible at the farthest shot
- [ ] Nothing floats (buttons, ties, pockets, hats from the side)
- [ ] No hat clips through a head; mittens sit on wrists
- [ ] Frame luma ~100–130; heads are the brightest thing in frame
- [ ] Captions never cover screen UI or faces
- [ ] Every voice line has a matching action on screen
- [ ] Sample gate passed (viewer reviewed) before full render

## Never copy

RicksClips scripts, characters, footage or channel identity (not affiliated;
style study only). Story, characters and voice are always our own/original.
