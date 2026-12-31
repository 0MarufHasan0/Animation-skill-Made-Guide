---
name: claude-animated-shorts
description: Make a 55-70s vertical animated story short in the "2D characters in a colourful 3D world" style — bean-head cartoon cards with ink outlines in a painted three.js town, lens blur, gliding smootherstep cameras, synthesized march score and SFX, word-timed reactions — rendered with three.js inside Remotion, no AI video generator. Use when the user asks for a cartoon story short in that style, "like the bridge video", a history/science story short with cartoon characters in 3D, or says "use the claude animated shorts skill". Measured look targets from 20 reference shorts live in references/ (STYLE_BIBLE + reports); bundled bridge/audio templates in templates/.
---

# Claude Animated Shorts (three.js + Remotion)

Proven pipeline (from the "Claude Animated Shorts" workflow): an original
55–70 s vertical story short — flat bean-head cartoon cards with ink outlines
inside a painted 3D town, saturated sky, depth-of-field backgrounds, gliding
cameras, narration timed to words, synthesized SFX + march-style music.
Everything renders locally (three.js in Remotion); no AI video generator.

Bundled in this skill: `templates/bridge/` (complete proven short source:
world, characters, ink, lens blur, grade, story/camera), `templates/audio/`
(synthesized SFX/music/mix), `templates/scripts/` (stills, side-by-side
sheets, shot merge, QA), `references/` (STYLE_BIBLE + 7 measured reports).
Based on the MIT-licensed `mromidev/claude-animated-shorts` project — see
`LICENSE.txt` in this folder. Reference frames/sheets are study-only and are
**not** redistributed here (see `references/frames-INDEX.md`).

User rules: no captions/labels unless asked · narration language follows the
user's script (English template example; Bangla via own voice/TTS) · one
steady voice tone · jokes are researched real facts · standard mix music
+3 dB, SFX −6 dB, voice unchanged · final 2K vertical 1440×2560 `--scale 1.3333`
· save after every step · "just do it" once the script is approved.

## Setup (read first — disk trap)

- Needs: a Remotion project with `@remotion/three`, Node, Python 3, ffmpeg.
- **Disk:** every Remotion bundle copies `public/` (~1.3 GB) into TEMP and
  never deletes it (60+ GB filled a system drive in the original passes).
  Always set `TEMP`/`TMP` to a big-drive folder first, e.g.
  `D:/remotion-tmp` (forward slashes in JS strings: `"\r"` becomes a return).
- Install: copy this folder to `~/.claude/skills/claude-animated-shorts/`
  (Claude Code) or your agent's skills directory.

## Quality gates (stop on fail — never advance)

1. **Facts gate:** surprising true story with a physical cause/effect + sources
   written at the top of `SCRIPT.md`. Unverified claims are dropped, not invented.
2. **Script gate:** user approves the script before voice/shot work.
3. **Sample gate:** show 1 character frame + 1 background still first.
   No full render before the user's OK.
4. **Score gate:** side-by-side vs reference targets
   (`templates/scripts/sbs_sheet.py`); score colour day/golden, lighting, ink,
   textures, characters, depth, composition each /10 with evidence frames and
   a reason for every low score. Fix via the look-match owners loop (below)
   until scores pass or remaining diffs are declared in Cannot-match.
5. **Render gate:** `templates/scripts/short_qa.py` clean (no black/white/
   frozen/pop frames), loudness checked, auto-checks pass (every hold creeps,
   nothing blocks the lens, signs readable).

## Pipeline

1. **Topic and facts.** One surprising true story with a visual physical
   cause/effect + a simple everyday analogy that explains it. Sources on top
   of `SCRIPT.md`.
2. **Script** (~3.7 words/s, 55–70 s). Beat formula: hook (absurd fact in one
   line) → setting (year/place/pride) → action escalation (3–4 beats, each a
   little bigger) → snap → deadpan double line ("Luckily… / Unluckily…") →
   explanation (one physics idea via everyday analogy) → consequence (the rule
   it created) → callback twist. Never describe on screen what the viewer sees.
   Worked example: `templates/SCRIPT_example.md`.
3. **Voice.** Record or generate `voice.wav`, then word timings `words.json`
   (any speech-to-text with word times); hand-fix timings. Everything is
   timed to `words.json`.
4. **Shot plan** in `story.ts`: copy `templates/bridge/` to
   `src/videos/<name>/`, register the composition in `src/Root.tsx`, rename.
   `SHOTS` (id, a/b frames, day/golden, crowd, `tau`), `XFADE`, `FLASH_AT`,
   `CAMS` keys, `KICKS`, `DOF`/`dofAt`, `FOREGROUND`. Every visual reaction
   lands 0–3 frames before its word.
5. **World.** `lights.ts` (LIGHTS + LOOK sky/river/cloud per light),
   `shade.ts` (two-tone + `untone()`), `build.ts` (town/houses/props recoloured,
   sight-line culling of camera blockers), `paint.ts` (HD Canvas2D textures,
   seams as dark tints), `world.ts` (sky shader, fog = horizon, river,
   sun frozen per shot, camera-relative).
6. **Characters.** `toon.ts` (Canvas2D Pen API, 600×1000 design canvas,
   soles y=975, bean heads, stick limbs, plum outline, face library),
   `cast.ts` (camera-facing billboards/crowds/effect cards on the `NOINK`
   layer, blinks, walk cycles), `cardshade.ts` (cards lit by scene light).
7. **Post** (`Bridge.tsx` + `ink.ts` + `lensblur.ts` + `grade.ts`): ink →
   lens pre → lens main → bloom → NEUTRAL tonemap → grade, MSAA 4. Every
   pixel parameter scales with output height / 1920.
8. **Sound** (`templates/audio/`): event table → synthesized SFX + original
   score ducked under voice → `mix.wav` (48 kHz, exact length), stems,
   `cues.md`. Lock picture timing constants before sound; any timing change
   means re-running sound.
9. **Look checks.** Stills via `templates/scripts/bridge-stills.mjs`
   (`BRIDGE_ENTRY=src/sandboxes/<n>/index.tsx` for sandboxes); side-by-sides
   via `templates/scripts/sbs_sheet.py` against reference frames; verifier
   verdict ≤200 words on 1–3 images.
10. **Final render.** `npx remotion render src/index.ts <Comp> out/<name>/video.mp4 --codec h264 --crf 16 --scale 1.3333`,
    mux with `-map 0:v:0 -map 1:a:0`, QA with
    `templates/scripts/short_qa.py`, fix, deep audit, deliver.

## Final look values (locked starting point — truth lives in templates/)

- **Light presets** (`lights.ts`): day az 75/el 48, lit [1.58,1.5,1.33], cool
  tint only in shade, sky #3e7fd2→#b8d0ec, fog=horizon 25→300 m; golden az 6/
  el 7 backlit, key #FFB36B ×1.5, violet-blue shade, sky #ffc47c→#8a6f8a.
- **Albedos** (`paint.ts`/`build.ts`): muted brick/cream/ochre/terracotta,
  warm grey stone, ochre deck, dark desaturated iron. Never lemon/lavender lit faces.
- **Ink** (`ink.ts`): #030303, 5.1 px near → 3.3 px far at 1080×1920; character
  cards on `NOINK` (own plum ink).
- **Lens** (`lensblur.ts` + `dofAt`): hook/CU 15–16 px, close-ups 12–14, MS
  10–12, wides/aerials 0 at 1080; focus on front-row eyes.
- **Post**: bloom thr 1.0 int .5; grain OFF (reference has none; it quadruples size).
- **Characters**: bean heads h/w .94, plum ink #241726, eyes .26W apart, no
  blush, 14 expressions; adults 3.5 head-heights; walk bob 5%, lean 1–7°,
  stride 0.8 m; blinks 0.5–2.3 s; tight contact shadow.
- **Camera**: hard cuts on big jumps; smootherstep glides 18–40 f; every hold
  creeps (no static hold ≥4 f); flip kicks decay 7 f; rolls 4–4.6°;
  foreground props in ~1/3 of shots.

## Look-match loop (for any "make it look like X" pass)

1. **Measure first:** one analysis pass per topic (motion, depth, textures,
   characters, lighting, outlines, grade) writing numbers to reports;
   reports are the source of truth afterwards.
2. **Sandboxes, one owner per file:** copy project to
   `src/videos/<name>_{cam,world,mat,char,post}`; owners edit only their
   files (cam=story.ts, world=world/lights/shade/grade, mat=paint/build,
   char=toon/cast/cardshade, post=ink/Bridge/lensblur) and render stills
   with `BRIDGE_ENTRY=src/sandboxes/<n>/index.tsx`.
3. **Merge** (`templates/scripts/bridge_merge.py`, backs up main first),
   `tsc --noEmit` filtered to the project, then **re-sync every sandbox
   from main** before the next round.
4. **Verify** fresh: sbs sheets, score each area /10 with numbered fixes
   mapped to file owners. Contracts between owners are exported constants
   (`NOINK`, `dofAt`/`FOREGROUND`, `LIGHTS`/`LOOK`) — changing one means
   telling every owner that reads it.

## Gotchas & readability traps

- Kenney kit materials are teal — recolour by material name in `build.ts`.
- Cameras end up inside houses: keep the sight-line culler on.
- Ink in the same merged pass as DOF gets overwritten: ink is its own pass before blur.
- Pixel post params scale with resolution (stills 0.5 vs final 1.333; dpr clamps ≥1).
- Scratch `.ts` inside `out/` breaks `tsc` — name scratch files `.txt`.
- 2K renders ~4 fps (≈10 min for 67 s); stills 0.5 take seconds after a ~40 s bundle.
- Swing = two ropes + wide plank + A-frames (one rope reads as hanging);
  near-lens props become cut-off blobs on camera moves; foreground props must
  be recognisable or gone; check flags/signs lighting; golden rim = inner
  only; rails cross legs not torsos (lens ~2.5 m up); flat holds read as freezes.

## Never copy

Reference scripts, shots, characters, channel name, music or footage.
Story, characters and voice are always our own; references teach the look
(measured values in `references/`), never the content.
