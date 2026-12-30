---
name: ai-video-prompting
description: AI video prompt engineering as an optional execution method — camera/action/timing prompts for generated shots, image-to-video starting frames, iteration budgets, and explicit limitation logging. Use when a shot has been selected for AI-assisted generation inside hybrid-production, never as a default replacement for animation. Depends on hybrid-production and camera-direction.
---

# AI Video Prompting

Generated video is **footage to direct and QC**, not animation by prompt alone.
This skill covers writing the instruction well; `hybrid-production` decides
whether generation belongs in the shot at all.

## Prompt structure (in priority order)

1. **Subject + action** — who/what moves, concrete verbs ("cat chases ball left→right").
2. **Camera** — shot scale + one movement + intensity ("medium shot, slow push-in").
3. **Timing** — duration beats ("hesitates, then leaps at the end").
4. **Environment/Style** — place must match the registered background/style bible.
5. **Constraints** — identity anchors ("same orange cat, red collar"), exclusions.

For image-to-video: the starting frame *is* the first composition decision —
generate/approve the still first (ai-image-prompting), then prompt only motion.

## Hard limitations to log per shot

- **Identity drift** across frames (faces/costumes morph) — disqualifying for dialogue close-ups.
- **Lip-sync**: generated mouths do not reliably match our dialogue timing; dialogue
  close-ups stay traditional unless a reviewed viseme pipeline proves otherwise.
- **Hands/text/logos**: frequent artefacts — inspect every generated frame region.
- **Temporal flicker**: background stability QC (animation-quality-control) applies frame-by-frame.

## Iteration protocol

1. Generate → frame-by-frame QC (identity, contacts, camera intent, artefacts).
2. Failures: adjust *one* named element (camera move, action verb, constraint),
   regenerate. Cap iterations per shot (production-workflow budget); on cap,
   escalate method (hybrid → traditional) and log why.
3. Accepted generation = registered asset with prompt+provider logged.
   Everything else is a draft and must not reach compositing.

## Honesty rules

Never report a generated shot as traditionally animated (or vice versa) in
production docs or credits-adjacent metadata. Method labels follow the shot log.
