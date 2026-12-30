---
name: reference-video-skill
description: Build a portable cartoon-short skill folder from any reference video — decode the video offline (ffmpeg frames + measurements), write references/STYLE.md (measured/seen/inferred + access log), a lean SKILL.md (workflow, style rules, audio, never-copy, limits), a references/example.json shot file, and an adapted scripts/render.py; render test frames and QC before delivering the folder/zip. Use when the user gives a reference video and wants a reusable bangla-cartoon-short-style skill made from it for Claude, Gemini, Antigravity or any agent. Pairs with video-style-clone decode tooling.
---

# Reference Video → Skill Folder Builder

Turn one reference video into a complete, portable short-cartoon skill folder
in the `bangla-cartoon-short` shape:

```
<new-skill>/
  SKILL.md                  lean workflow + locked style rules
  references/STYLE.md       measured style bible (access log + evidence grades)
  references/example.json   worked shot file (schema: references/shots-json-schema.md)
  scripts/render.py         renderer adapted from references/render-template.py
```

The output skill must be usable by any agent on its own. Take **principles
only**: never copy the reference's gag premises, dialogue, music, logos,
watermarks, meme faces or real-person caricatures.

## Workflow

1. **Intake.** Need: reference video (file, or link the decode tool can fetch)
   and a topic/audience. Ask one question only if there is no topic at all.
   If the video is inaccessible, stop and say so — never guess a style from a
   link title (`NEEDS_FILE` rule from `video-style-clone`).
2. **Decode offline.** Extract overview stills, close-ups, a motion strip and
   cut frames with ffmpeg (and `video-style-clone/scripts/stylelib.py` metrics
   when available). Open every picture listed. No network calls, no installs
   without asking.
3. **Write references/STYLE.md** (in the produced folder) from `references/style-file-template.md`:
   access log (files, tools+versions, gaps), combined measurements, then the
   10 sections (how made, pacing, camera, colour, lines/texture, shapes/
   characters, movement, captions, story shape/sound, cannot-match). Label
   every line `measured`, `seen` or `inferred`; unknowns stay `TO CONFIRM`.
   End with an **Excluded** list (never copied).
4. **Write lean `SKILL.md`** in the produced folder: frontmatter `name` =
   new skill id, trigger-rich `description`; sections **Workflow** (topic →
   script shown for approval → shots.json → render → frame check), **Style
   rules** (locked from STYLE.md: format, fps, camera, ink, palettes,
   proportions, holds, captions/title), **Audio** (own/royalty-free only),
   **Never copy**, **Limits** (honest renderer ceiling).
5. **Write references/example.json** (in the produced folder) per `references/shots-json-schema.md`:
   an original 3-beat gag in the measured pacing (median shot length and
   total duration from the reference), Bangla title if the style has one.
6. **Adapt the renderer.** Copy `references/render-template.py` to
   scripts/render.py (in the produced folder) and set its style constants (canvas, fps, ink, sky/
   ground/water colours, skin/hair defaults) from STYLE.md. Keep the shot
   logic (characters by `x/color/scale/mood/talk`, `water`, `zoom`, `focus`,
   optional top-level `audio`). On Windows pass `--font` (Bengali shaping
   needs a Bengali font, e.g. `C:\Windows\Fonts\Nirmala.ttc`).
7. **Render-check.** `python3 scripts/render.py references/example.json preview.mp4 --font <path>`
   Extract a few frames and look at them (title shaping, framing, faces, ink)
   before delivering. Fix and re-render at most 3 rounds.
8. **Deliver.** Show the user: folder tree, STYLE.md summary (5 lines), what
   cannot be matched, and the preview frames/video path. Zip the folder as
   `<new-skill-id>.zip` when asked. The user can then give that folder/zip to
   Claude, Gemini, Antigravity or any agent as a ready skill.

## Style rules for the produced skill (defaults, override by measurement)

- Vertical shorts by default (720×1280 unless measured otherwise), hard cuts,
  final fade to black; locked camera or slow push-in only.
- Dark outlines on characters/props, softer backgrounds; hold poses and
  animate one thing per shot (mouth, eyes, or shake).
- No running subtitles unless the reference has them; at most one short
  title line where the reference puts it.

## Never copy

Channel logos/watermarks, meme faces, real people's caricatures, reference
gag premises, dialogue, music or laugh tracks. New scripts are original;
new characters are built from shape language, not copied identities.

## Limits (state them in every produced skill)

The Pillow-shape renderer draws simple characters only: it cannot reproduce
hand-drawn caricature, painted foliage, variable brush strokes or theatrical
voice acting. For those, use supplied artwork or an animation tool and follow
the produced skill for script, timing and camera. Exact fonts, word-level
timestamps and production software stay `TO CONFIRM` unless measured.
