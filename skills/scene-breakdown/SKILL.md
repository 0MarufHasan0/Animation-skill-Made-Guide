---
name: scene-breakdown
description: Scene breakdown — converting a script into a shot-by-shot production breakdown with beats, durations, camera, cast positions, actions, expressions, dialogue timings, subtitles, SFX/BGM cues, method selection inputs, and continuity notes. Use when a script is locked and must become shots, before storyboarding/animatic. Depends on script-and-dialogue and production-workflow.
---

# Scene Breakdown

The breakdown is where writing becomes **producible arithmetic**: every beat
assigned to shots whose durations sum exactly, whose timings fit, and whose
assets are named or honestly listed missing.

## Workflow

1. **Beat assignment.** Give every scene/shot exactly one beat
   (hook/setup/escalation/reversal/climax/resolution or sub-beat). No beat, no shot.
2. **Shot slicing.** One camera setup per shot. New angle, location change,
   or time skip = new shot. Dialogue scenes: master + coverage singles/OTS
   as `camera-direction` prescribes — slice at line boundaries, not mid-line.
3. **Duration budgeting.** Allocate seconds per shot from the target runtime;
   dialogue spans computed from word count at cartoon pace (2.5–3 wps EN,
   similar BN) + reaction gaps. **Σ durations must equal target exactly** —
   adjust holds, never fudge a total.
4. **Staging fields.** Per shot: location/background id or description,
   characters + frame positions, actions, expressions, camera scale/movement/
   intensity + motivation, props, lighting state.
5. **Sound/subtitle mapping.** Dialogue with speaker + timing offsets inside
   the shot; narration text; SFX cues with offsets; BGM mood per shot;
   subtitle lines mirroring spoken timing and text.
6. **Continuity pass.** Screen direction, eyelines, hand/prop custody,
   costume/hair states in/out per shot; log deliberate breaks.
7. **Asset roll-up.** Every referenced character/background/prop/voice collected;
   registered ids where they exist, explicit missing list where they don't.
   Feed the result to `production-workflow` asset planning + method selection.

Full field list: `references/shot-fields.md`. Fill-in template:
`templates/scene-breakdown.md`.

## Slicing rules

- A shot longer than ~12 s of dialogue almost certainly wants coverage cuts.
- Punchline shots get a reaction shot or a held beat — budget it explicitly.
- Travel/transitions are shots too (duration, camera move, BGM/SFX), not free glue.
- Establishing shots earn their seconds by information (place/time/mood) or get cut.

## Output
The completed breakdown (template) + asset roll-up. This is the contract
storyboarding draws from and the animatic proves timing against.

## References
- `references/shot-fields.md` — canonical fields + invariants
- `templates/scene-breakdown.md` — per-scene breakdown sheet
