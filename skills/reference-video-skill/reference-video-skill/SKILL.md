---
name: reference-video-skill
description: Build a portable cartoon-short skill folder from any reference video — decode offline with at least 1 frame per cut and a shot list (time, angle, action), write references/STYLE.md (measured/seen/inferred + access log), CHARACTERS.md with fixed proportions and hexes plus SVG part sheets (front/side/back), ENVIRONMENT.md with reusable background plates, ANIMATION.md, AUDIO.md, a lean SKILL.md, references/example.json, and an adapted scripts/render.py; pass quality gates (sample approval, side-by-side scoring ≥8, auto-checks) before delivering the folder/zip. Use when the user gives a reference video and wants a reusable bangla-cartoon-short-style skill made from it for Claude, Gemini, Antigravity or any agent. Pairs with video-style-clone decode tooling.
---

# Reference Video → Skill Folder Builder (v2)

Turn one reference video into a complete, portable short-cartoon skill folder
in the `bangla-cartoon-short` shape:

```
<new-skill>/
  SKILL.md                        lean workflow + locked style rules
  references/STYLE.md             measured style bible (access log + grades)
  references/CHARACTERS.md        fixed proportions/faces/hair/clothes/hexes
  references/ENVIRONMENT.md       reusable places: layout, layers, light, weather
  references/ANIMATION.md         blink/mouth/walk/hands/camera/parallax/easing/seconds
  references/AUDIO.md             script, voices, SFX, caption timing (honest access)
  references/example.json         worked shot file (schema: see references/)
  references/CHECKLIST.md         side-by-side scores + auto-check log
  characters/<id>-front.svg       part-based design sheets (front/side/back)
  characters/<id>-side.svg
  characters/<id>-back.svg
  environments/<place>.svg        background plate per place (or PNG)
  scripts/render.py               renderer adapted from the template in references/
```

Principles only: never copy the reference's characters, gag premises,
dialogue, music, logos or watermarks. New characters are original designs
in the measured construction language. Unknowns stay `TO CONFIRM`.

## Workflow (quality gates — stop on fail, never advance)

1. **Intake.** Need: reference video (file, or link the decode tool can fetch)
   and a topic/audience. Ask one question only if there is no topic at all.
   If the video is inaccessible, stop and say so — never guess a style from a
   link title (`NEEDS_FILE` rule from `video-style-clone`).
2. **Decode per cut — GATE: frames.** Extract overview stills, close-ups, a
   motion strip and **at least 1 frame per cut** (agent/code: ffmpeg scene
   extraction yourself; chat-only: use the user's frames with visible
   timecode). Build the **shot list** (time, angle/framing, action) into
   STYLE.md. Pass = every cut has a frame + shot-list row. Fail → re-extract,
   never guess cuts.
3. **STYLE.md — GATE: evidence.** Write from `references/style-file-template.md`:
   access log (files, tools+versions, gaps), measurements, shot list, then
   the 10 sections. Label every line `measured` / `seen` / `inferred`.
   Pass = access log complete + every line graded. Fail → re-measure.
4. **Characters — CHARACTERS.md + SVG sheets.** Per new character (original
   design): id, proportion (head:body ratio, height scale), face (shape,
   eyes, brows, mouth), hair (style + hex), skin hex, clothes (top/bottom/
   accessory hexes, fixed), default expression, voice intent (see
   `references/characters-template.md`). Draw part-based SVG sheets
   (front/side/back) with separate groups: head, hair, eyes, brows, mouth,
   body, arms, hands, legs, feet, clothes — never one blob/circle character.
5. **Environments — ENVIRONMENT.md + plates.** Per place: layout (horizon %,
   ground band, prop positions), layers (sky/far/mid/ground/foreground),
   light direction + states, palette hexes, weather/time (see
   `references/environment-template.md`). Save a reusable background plate
   file per place and the procedural values render.py needs.
6. **ANIMATION.md + AUDIO.md.** Animation rules per
   `references/animation-template.md` (blink, mouth/talk, walk contacts,
   hand/arm motion, camera zoom/pan ranges, parallax speeds, easing,
   seconds-per-shot budget). Audio per `references/audio-template.md`:
   script table, voice per character, SFX offsets, caption timing source
   (measured vs estimated — labelled). If you cannot listen, write UNKNOWN.
7. **Lean SKILL.md** in the produced folder: frontmatter `name` = new id,
   trigger-rich `description`; sections Workflow (topic → script approval →
   shots.json → sample → render → frame check), Style rules (locked from
   STYLE.md), Audio, Never copy, Limits (honest renderer ceiling).
8. **example.json** per `references/shots-json-schema.md`: original 3-beat
   gag in measured pacing; schema-valid (unknown fields are errors).
9. **render.py.** Copy `references/render-template.py` to the produced
   folder's scripts/render.py; set style constants from STYLE.md. The
   template validates fields with plain-language errors and runs
   auto-checks (title fit, face/title overlap, Bangla shaping/raqm,
   duration vs ffprobe) — keep those checks on.
10. **Sample approval — GATE: show first.** Render/show **1 character +
    1 background** (sheet + a test frame). Wait for the user's OK. No full
    video before OK. Fail → fix design, reshow.
11. **Test render + score — GATE: ≥8.** Render example.json, extract frames,
    score reference vs output **side by side** in CHECKLIST.md: character,
    environment, colour, camera, movement each /10 with evidence frames and
    a written reason for every low score. Any category <8 → fix (proportions,
    hexes, camera, timing) and re-render. Auto-checks must pass: captions/
    title inside frame, faces uncovered, Bangla shaping verified on a
    rendered frame, total duration matches.
12. **Deliver.** Show: folder tree, STYLE summary (5 lines), checklist
    scores, what cannot be matched. Zip the folder as `<new-skill-id>.zip`
    when asked. The user can then give that folder/zip to Claude, Gemini,
    Antigravity or any agent as a ready skill — and, given a script
    (shots.json), render video with its render.py.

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
timestamps and production software stay `TO CONFIRM` unless measured. If you
cannot listen to audio, AUDIO.md says UNKNOWN — never invent heard content.
