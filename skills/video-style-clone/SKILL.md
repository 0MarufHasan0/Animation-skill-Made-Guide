---
name: video-style-clone
description: Executable video-style cloning — decode a reference video/link into measured style data (shot lengths, colours, captions) with bundled Python/ffmpeg scripts, build the style (17 built-in looks shortcut or a new style from measurements), render a 10-second demo with the bundled HyperFrames/Three.js kit, verify side-by-side, then voice with word-timed captions and render the final short. Use when the user gives a reference video plus a topic, says "same style" or "make one like this", or names a built-in look with a topic. Pairs with reference-analysis evidence discipline; principles only, never copies footage/characters/music.
---

# Video Style Clone (decode → measure → demo → compare → final)

The executable sibling of `reference-analysis`: instead of only describing a
style, this skill **measures** the reference, renders a demo in that style with
the bundled kit, and verifies with a side-by-side compare. Input: a reference
video (link or file) and a topic. Output: a new short MP4 (vertical, ≤60 s by
default) with the same pacing, camera, look, movement and caption style, and a
completely new story. Take the style only — never reuse the reference's script,
characters, logo, footage, music or voice.

`<SKILL>` is the folder that holds this file (this skill's directory).
Work in order. **Stop and wait for the user at the two gates.** Save quota:
open only the pictures named here, never rewrite `kit.js`, `styles.js`,
`custom.js`, `extras.js` or `props.js`, and never render the full video to
check one shot.

**The reference decides the style.** Most references will not be one of the 17
built-in looks. Then decode the reference and build its style from scratch with
`references/new-style.md`. Never swap it for the nearest built-in look; the 17
are only a shortcut for when the reference clearly is one of them, or when the
user names one.

**If the user names a style and gives no video,** skip step 1: read
`references/styles.md`, write a 5-line `STYLE.md` from that style's row, use
2.5 s as the median shot length, and start at step 2. If they give neither, ask
for a reference video, or offer the three of the 17 that suit the topic best.

## Setup (once per machine)

- Scripts need `python3` and `ffmpeg` on PATH. If `decode.py` errors on a
  missing Python package, ask the user before installing anything.
- The render kit runs via `npx hyperframes@0.10.63` (first run downloads it)
  and lettering may fetch Google Fonts once — needs internet once, then local.

## 1. Decode

```bash
python3 <SKILL>/scripts/decode.py "<link or file>" --out decode        # add --lang hi for Hindi speech
```

- If it prints `NEEDS_FILE`, tell the user what it says and wait for the file.
  Never guess a style from a link or title.
- Read `decode/DECODE.md`, then open every picture it lists: stills (shapes,
  layout), close-ups (texture, line edges, dots), `motion.jpg` (12 frames in a
  row: how things move), the overview, and the frames around each cut.

Write `STYLE.md` with these headings. Mark each line **measured** (from
DECODE.md) or **seen** (from the pictures) — the same honesty discipline as
`reference-analysis` grades (measured ≈ OBSERVED with numbers):

1. How it is made: drawn, printed, cut-out, 3D, 2D figures in 3D, text. One
   sentence that would let a stranger draw it.
2. Pacing: median shot length, cuts per 10 s, what happens in the first 3 s.
3. Camera: for each of the first 6 shots, framing and move.
4. Colour: hex values with their share, light direction, contrast.
5. Lines and texture: line width/colour, grain, dots, paper, shadows, borders.
6. Shapes and characters: proportions, faces, detail level, background simplification.
7. Movement: pictures per second, smooth or stepped, transitions.
8. Captions: words at a time, position, size, font type, colours, box/outline, appearance.
9. Story shape and sound: hook, build-up, turn, ending as a pattern (no words
   copied); words per second.
10. Cannot match: anything the free kit cannot do. Say it plainly.

Then choose the route and write it at the top of `STYLE.md`:

- **Built-in:** headings 1, 4, 5, 6 and 8 *all* fit one row of
  `references/styles.md`. Use that look, and still copy the reference's own
  colours, captions, pacing and camera.
- **New style:** anything else. Read `references/new-style.md` and turn the
  measurements into a style under `STORY.styles`.
- **Real people on camera, or realistic AI film:** the free kit cannot recreate
  it. Say so at Gate 1, and offer a drawn version keeping the reference's
  colours, framing, pacing and captions. Go on only if the user agrees.

## 2. Script and storyboard

- Check the topic's facts first and list the sources. Leave out anything you
  cannot confirm.
- Write a new script with the reference's story shape and words per second.
  Default to the reference's length, 60 s at most.
- Write `STORYBOARD.md`: one row per shot with start, seconds, narration, what
  is seen, camera move, look. Match the reference's median shot length ±20 %.

**GATE 1:** show the user the style summary in 5 lines, what cannot be matched,
the script and the storyboard. Wait.

## 3. Ten-second demo

```bash
cp -R <SKILL>/assets/starter video && cd video
```

Edit only `story.js` (and `data-duration` in `index.html`, which must equal
`STORY.duration`). Read `references/kit.md` first: every texture, prop, sky,
character option and transition. Then read the closest example:
`assets/examples/mountain-man.js`, `new-style.js`, or `styles-tour.js` (one
scene in all 17 looks). Use ready-made parts before drawing anything new; build
a missing prop from `k.rbox`, `k.bar`, `k.ball` in `story.js`.

Build the first 10 seconds, then:

```bash
npx --yes hyperframes@0.10.63 check
npx --yes hyperframes@0.10.63 snapshot --at 0.5,2,4,6,8,9.5
```

`check` reports inside `lib/three.module.js` / `index.html` from the Three.js
library are safe; fix every other error. Open the snapshot's
`contact-sheet.jpg` next to the reference's overview sheet and fix what fails:
subject fully in frame and readable at phone size; captions sit 59–64 % down
the frame (keep faces above by lowering the camera `look` height); objects do
not pass through each other, float or sink; colours/outlines/framing match
STYLE.md; something moves in every shot; first second shows the hook. Fix,
snapshot again, at most 3 rounds. Then render and compare:

```bash
npx --yes hyperframes@0.10.63 render -o demo.mp4
python3 <SKILL>/scripts/compare.py <reference> demo.mp4 --out compare
```

Fix every `FIX` row, open `compare/side_by_side.jpg`, fix what still looks
different (≤3 rounds). With no reference video, skip this.

**GATE 2:** give the user `demo.mp4` and `side_by_side.jpg`, state honestly
what still differs, and wait.

## 4. Voice

Ask which the user wants:

- **Their own recording (best):** save as `video/assets/voice.wav`.
- **Bangla line via the local app voice engine** (Piper BN in AI Cartoon Studio
  `backend`): generate the WAV there, copy it to `assets/voice.wav`.
- **Free local TTS:** `npx --yes hyperframes@0.10.63 tts --text-file script.txt -o assets/voice.wav`
  (needs `kokoro-onnx` + `soundfile`; ask before installing). Hindi: `--lang hi`.

Then set every shot start and caption from measured word times, never by guessing:

```bash
npx --yes hyperframes@0.10.63 transcribe assets/voice.wav --json     # Hindi: --language hi --model small
```

Set `STORY.duration` and `data-duration` to voice length + 0.5 s; uncomment the
`<audio>` tag with the same duration. Music only if user-supplied/licensed.

## 5. Final

Build remaining shots, run `check`, snapshot the middle of every shot, fix as
in step 3, then render and compare:

```bash
npx --yes hyperframes@0.10.63 render -o final.mp4
python3 <SKILL>/scripts/compare.py <reference> final.mp4 --out compare_final
```

Report how many rows are close, what still differs, and the file path.

## Rules for story.js

- Built-in look via `look: "chalkboard"` etc.; describe a new style once in
  `STORY.styles`, not shot by shot.
- Everything is a function of `t`: never `Math.random()`, `Date.now()`, or
  `requestAnimationFrame`; use `rand(i)` (deterministic renders).
- 1 unit ≈ 1 metre; stickman 2–2.4 tall, blocky person 2.7. Vertical frame: a
  person fills it at 6–9 units; a 5-unit object needs 13–16.
- Every shot needs `at`, `cam`, and a `build` returning `(t, len) => {}`; `t`
  starts at 0 in each shot. `hits: [1.6]` shakes the camera on impacts only.

## Ecosystem integration

- `STYLE.md` measurements feed the prompt-only path too: hand them to
  `docs/AI-SKILL-PROMPTS.md` P2 (final portable SKILL.md) or a channel profile
  via `reference-analysis` — keep measured/seen labels as evidence grades.
- Static proof frames or backgrounds outside the kit: `ai-image-prompting` /
  `background-illustration`. Subtitle timing/format polish: `subtitle-production`.
- This skill is for ≤60 s vertical code-drawn shorts. Longer or horizontal
  productions follow the full pack workflow (director → … → post-production).

## Boundaries

- Principles only: never reuse reference script, characters, logo, footage,
  music or voice. New characters are built from shape language, not identity.
- Code-drawn detail ceiling is real (real clay/glass/paint detail cannot be
  matched for free) — the Cannot-match list and Gate-2 diff report are mandatory,
  not optional polish.
