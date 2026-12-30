---
name: character-animation
description: Character animation execution — turning acting intent into timed keys, cycles, and performance in shots (rigged, vector, or frame-by-frame routes), including anticipation/follow-through execution, contact integrity, and cycle quality. Use when animating a shot's characters after blocking, reviewing animation dailies, or fixing mechanical/floaty motion. Depends on character-acting, rigging-preparation, and (by method) 2d-rigging / 2d-vector-animation / frame-by-frame-animation.
---

# Character Animation (Execution)

`character-acting` designs the performance; this skill **executes** it shot by shot,
in whichever method the shot selected (hybrid-production record governs).

## Execution workflow per shot

1. **Read the acting sentence** (character-acting): want → action → emotion.
   Keys come from the sentence, not from habit poses.
2. **Key poses**: extremes + breakdowns that state the action at thumbnail size.
   Include anticipation keys and follow-through overshoots in the key set itself.
3. **Timing pass**: spacing/easing per animation-core; holds on punchlines
   (0.5–0.8 s) and reaction beats; cycles loop on contacts.
4. **Contacts & cleanup**: hands meet props/faces, feet plant without slide,
   costume/prop secondary motion lags correctly (physics-based-motion).
5. **Lip-sync execution**: mouth keys from the lip-sync track (lip-sync-planning
   rung declared); jaw anticipation into vowels, closures on bilabials.
6. **Dailies review**: play at 1× (feeling), thumbnail (readability), frame-step
   (contacts/mechanics). Fixes noted by timecode; re-review affected range only.

## Method execution notes

- **Rigged**: pose the rig pose-to-pose; break puppet-stiffness with redrawn
  extreme keys (squash takes) where the rig can't reach — hybrid inside the shot.
- **Vector cut-out**: layer order discipline (2d-vector-animation); swaps only at contacts.
- **Frame-by-frame**: exposure plan from frame-by-frame-animation; landmarks registered.
- **Cycles** (walk/run/idle): build on contacts, verify loop on ±2 frames around the join.

## Quality gates (auto-fail)

- Linear interpolation on character limbs (robotic by definition).
- Sliding feet / floating contacts / interpenetration at contact frames.
- Identity drift vs model sheet (route to character-consistency review).
- Timing that breaks the shot's budgeted duration (re-time at breakdown, not by speeding acting).

## Handoff
Approved shots → compositing/post-production with timing log updates
(actual durations vs breakdown — discrepancies feed the animatic revision loop).
