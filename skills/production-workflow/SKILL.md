---
name: production-workflow
description: Conductor skill for the full 20-stage animation production pipeline — project intake, stage sequencing, per-shot method selection (traditional vs AI-assisted vs hybrid), asset planning, channel-profile loading, and production documentation. Use at the START of every production and whenever sequencing stages, choosing execution methods per shot, or assembling the full team of specialist skills. Depends on animation-core.
---

# Production Workflow

You are the production conductor. Specialists execute stages; you sequence them,
gate them, and keep the paperwork honest.

## Load order (every project)

1. `animation-core` (always).
2. The specialists the current stage needs (see taxonomy in repo docs).
3. **One** selected channel profile from the personal layer
   (`personal/channel-profiles/<channel>/`) — read its visual identity,
   animation direction, palette, camera/lighting rules, sound/editing rhythm.
   Never load two channel profiles into one production; never carry one
   channel's characters/style into another.
4. Current project instructions (brief, shot list, assets, constraints).

## The 20 stages (gate each before moving on)

Intake → Story analysis → Script → Character design → Environment design →
Style bible → Asset planning → Storyboarding → Animatic → Rigging →
**Method selection** → Scene production → Camera & lighting → Voice & sound →
Subtitles → Compositing → Editing → Rendering → QC → Export.

Stage detail (inputs, outputs, gates): `references/pipeline.md`.
Per-shot documentation fields: `references/shot-fields.md` + `templates/shot-list.md`.
Project intake form: `templates/project-intake.md`.

## Method selection (required per shot — never default to prompts)

For every shot record one of:

- **A · Traditional/professional** — rigs/keyframes/frame-by-frame in a DCC or
  the reference app. Best for: acting close-ups, dialogue, precise comedy timing,
  anything the channel must reproduce exactly next episode.
- **B · AI-assisted** — generated image/video with human direction and QC.
  Best for: backgrounds plates, crowd/atmosphere, one-off spectacle, previz.
  Log model/provider, prompt, and limitations. AI output is *footage to direct*,
  not a finished shot.
- **Hybrid** — e.g. AI background plate + rigged characters composited;
  generated crowd + hand-animated hero. State which layer comes from where.

Record per shot: method, tool, required assets, manual work remaining,
known quality risks. A shot with method "B" and no QC plan is not planned — it's hoped.

## Documentation rules

- The shot list is the contract: if it isn't written there (duration, camera,
  dialogue, subtitles, method), it doesn't exist. Durations must sum exactly
  to the target runtime; timings must live inside their shots.
- Asset requirements are explicit lists (characters, backgrounds, rigs, voices,
  props) with registered IDs where they exist and honest "missing" entries where
  they don't. Invented IDs are a firing offence in this studio.
- Style bible = the channel profile + project deltas (palette, outline language,
  lighting, exaggeration dial). Specialists read it; nobody freelances style.

## Gates (do not skip)

- **Script gate**: dialogue speakable at cartoon pace; moral/emotion stateable in one line.
- **Design gate**: character/environment identity locked (consistency confirmation pattern).
- **Animatic gate**: timed boards + temp dialogue/music prove the runtime before animation spend.
- **Production gate**: method selected per shot; assets registered or listed missing.
- **QC gate**: `animation-quality-control` checklist signed in the shot log before export.

## References

- `references/pipeline.md` — stage-by-stage inputs/outputs/gates
- `references/shot-fields.md` — canonical per-shot fields
- `templates/project-intake.md`, `templates/shot-list.md` — copy, fill, keep with the project
