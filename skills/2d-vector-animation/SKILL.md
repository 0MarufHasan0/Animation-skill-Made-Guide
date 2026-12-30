---
name: 2d-vector-animation
description: 2D vector animation production — layered artwork construction, pose-to-pose keyframing with rigged or cut-out parts, inbetweening, cleanup and line/color discipline for flat vector pipelines (any vector tool). Use when animating characters/props as separated vector layers, planning a vector scene, or fixing mechanical motion in vector work. Depends on rigging-preparation and character-acting.
---

# 2D Vector Animation

Vector animation succeeds when **layers, pivots and poses** were designed
before the first keyframe (see `rigging-preparation`). This skill runs the
production half: keys → inbetweens → cleanup → color.

## Pipeline

1. **Pose keys first** (pose-to-pose): extremes + breakdowns that state the
   action. A key poses readable at thumbnail size or it isn't a key.
2. **Inbetweening with arcs**: inbetweens spaced by easing (slow-in/out),
   never linear copies. Spacing charts from animation-core references.
3. **Layer discipline during motion**: draw-order is fixed per rig
   (far limbs → torso → near limbs → head features → accessories); anything
   crossing layers mid-shot (arm over torso → behind) is a planned
   layer-swap at a contact frame, noted in the shot log.
4. **Cleanup**: single-weight line family per the style bible; no boil
   unless the style declares it; closed shapes under flat fills.
5. **Color**: flat fills from locked palette hexes; shading as named layers
   (shadow shapes), never airbrush gradients unless the style bible allows.

## Cut-out vs drawn-per-frame (choose per shot)

- **Cut-out/rigged** (Method A default): consistent identity, fast dialogue,
  reusable poses. Risk: puppet-stiffness — fight it with acting keys,
  secondary motion, and pose-to-pose breaks (redrawn keys at extremes).
- **Drawn per frame**: maximum expression (squash takes, smears, morphs).
  Risk: drift/boiling — fight it with construction guides from the model sheet.
- Hybrid within a shot is normal: rigged body + hand-drawn facial extremes.

## Motion quality gates

- No linear interpolation on character limbs (arcs + easing, always).
- Contacts frame-checked (hands/props/feet) — interpenetration = fail.
- Loop poses loop on contacts/extremes only.
- Export layers named to the rig contract so the next animator inherits sanity.

## References
- `references/vector-pipeline.md` — layer order, key/inbetween/cleanup sequence
