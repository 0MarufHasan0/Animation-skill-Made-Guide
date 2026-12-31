# 00 — CLAUDE START HERE (read this first)

You are Claude operating this pack. Everything you need is inside this zip.
The user will give you: (1) this zip, (2) a reference **video** + topic,
later (3) a **script** (story/dialogue/shots idea).

## Mission

1. From the video, build the **best possible folder skill** in the
   `bangla-cartoon-short` shape (exemplar: `examples/bangla-cartoon-short/`).
2. When the user then gives a script, use that skill to **render the video**.

## DEFAULT ROUTE — FIXED (best result for this user)

Unless the user explicitly asks for pure 3D rigged characters or Blender, **always use this fixed route first**:

**2D characters in a 3D world — the `claude-animated-shorts` pipeline (three.js inside Remotion).**

- Character: flat bean-head 2D cards (`toon`/`cast` templates), plum ink, expressions/blink/walk from templates.
- World: 3D painted town/sets (`build`/`world`/`lights` templates), ink pass, lens blur, gliding smootherstep cameras.
- Output: 1080×1920 composition, final 1440×2560 (`--scale 1.3333`), voice timed to words, synthesized score/SFX mix (music +3 dB, SFX −6 dB, voice unchanged, −14 LUFS).
- Disk safety: set `TEMP`/`TMP` to a big-drive folder (e.g. `D:/remotion-tmp`) before rendering.

All other routes (`video-style-clone` HyperFrames kit, `claude-3d-animated-shorts` rigged 3D, `beta-version-toon-studio` Blender) are optional alternatives — use them only when the user names them.

## Step A — Video → folder skill (do this first)

1. Follow `skills/reference-video-skill/SKILL.md` exactly.
2. Measure the video offline (ffmpeg frames; `video-style-clone` decode
   tooling if helpful). Write `<style-id>/references/STYLE.md` in the shape
   of `examples/bangla-cartoon-short/references/STYLE.md`: access log,
   measured/seen/inferred grades, 10 sections, Excluded list.
3. Write lean `<style-id>/SKILL.md` like the exemplar (Workflow, Style rules
   locked from measurements, Audio, Never copy, Limits).
4. Write `<style-id>/references/example.json` (schema:
   `skills/reference-video-skill/references/shots-json-schema.md`).
5. Create `<style-id>/scripts/render.py` from
   `skills/reference-video-skill/references/render-template.py` with style
   constants set from STYLE.md.
6. Test-render `example.json` → preview, extract frames, check Bangla
   shaping/framing/faces (≤3 fix rounds). Deliver the folder (+ zip).

## Step B — Script → video (when the user gives a script)

1. Convert the script into `shots.json` (schema above): shots in the
   reference's measured pacing, characters only from the skill's roster/
   rules, dialogue timed to speech rate.
2. Render (agent/code environment):
   `python3 <style-id>/scripts/render.py shots.json out.mp4 --font <Bengali font path>`
   Windows font example: `C:\Windows\Fonts\Nirmala.ttc`.
3. Check frames, fix, deliver MP4 + shots.json.
4. Chat-only honesty: if you cannot run code, output the complete
   `shots.json` + adapted `render.py` in code blocks with the exact command,
   and say plainly that rendering happens on the user's machine. Never fake
   a render.

## File map of this zip

- `skills/` — 47 skills; start with `reference-video-skill` (builder) and
  `video-style-clone` (decode/compare + HyperFrames kit, alternate render path)
- `examples/bangla-cartoon-short/` — target folder format (exemplar)
- `prompts/` + `chat-ai/ANIMATION-SKILL-SYSTEM.md` — P1/P2/P3 prompt chain
- `templates/style-skill-template.md` — single-file skill template
- `docs/ANIMATION-ALL-IN-ONE-BN.pdf` — full Bangla guide (all-in-one PDF)
- `START-HERE.md`, `AGENT-PROMPT.md` — install/entrypoint docs

## Accuracy rules (non-negotiable)

- Access log first; grade every claim OBSERVED / INFERRED / UNKNOWN (or
  measured/seen/inferred in STYLE.md style). Ocean of honesty: no silent upgrades.
- Unknowns stay `TO CONFIRM` — never invent hexes, ratios or timings.
- Principles only: never copy reference gags, dialogue, music, logos,
  watermarks, meme faces or real-person caricatures. New characters are
  original designs in the measured construction language.
- If a step cannot run in your runtime (chat without code execution), say so
  and hand over files + exact commands instead of pretending.

First reply after reading this file: confirm the file map, skill count from
`manifest.json`, then ask for the reference video + topic.
