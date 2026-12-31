---
name: 2d-rigging
description: "2D skeletal rigging method — bone hierarchies, forward-kinematics composition, joint constraints, two-bone inverse kinematics for arms/legs, and validation of rigs before animation. Use when building, reviewing, or debugging a 2D character rig in any tool (reference implementation verified: FK + IK on a 20-bone canonical rig). Depends on rigging-preparation."
---

# 2D Rigging

A rig is a **kinematic contract**: parents, pivots, lengths, limits.
Build the contract on paper (rigging-preparation), then instantiate it in
whatever tool — the math below is tool-independent.

## Canonical hierarchy (20 bones)

`torso → neck → head → {eyeL, eyeR, browL, browR, mouth}` ·
`torso → upperArm{lowerArm{hand}}` ×2 · `torso → upperLeg{lowerLeg{foot}}` ×2.
Rest pose: limbs hang along +Y (down) at rotation 0; root (torso) at hip centre.
Rest lengths (character units, head ≈ 68 tall in a 220×290 space):
upper arm 36 · lower arm 34 · upper leg 40 · lower leg 40 · neck drop −34, head −12.

## Forward kinematics (FK)

Each bone carries local (x, y, rotation, scaleX, scaleY) relative to its parent.
World transform composes down the chain:

```
worldPos = parentPos + Rotate(parentRot) · (localPos ∘ parentScale)
worldRot = Σ rotations along chain
worldScale = Π scales along chain
```

Consequences that must hold in every tool: rotating a parent moves descendants
on arcs; scaling a parent scales child offsets; a broken chain (missing parent,
cycle, duplicate id) is a build reject, not a runtime surprise. Validate:
unique ids · every parent exists · no cycles · ≥1 root · finite transforms ·
constraint bone ids exist. (Reference implementation: `rigging/bone-hierarchy` + `transforms`.)

## Joint constraints

Per-bone relative rotation limits (min/max degrees vs parent):
head ±35° · neck ±20° · torso ±40° default; elbows/knees wide (±165°) unless
the design needs less. Constraints clamp FK *and* IK results — a pose request
beyond limits must report clamping, never silently violate anatomy.

## Two-bone IK (arms & legs)

Given root joint, target, lengths L1/L2 (law of cosines):

```
d      = clamp(|target−root|, |L1−L2|+ε, L1+L2−ε)     (reach clamp reported)
α      = acos((L1² + d² − L2²) / (2·L1·d))            (shoulder offset angle)
upper  = direction(root→target) rotated by ±α          (bend sign = elbow side)
elbow  = root + upperDir · L1
lower  = direction(elbow→target)
```
Convert absolute rotations to bone-local by subtracting parent/upper rotation,
then clamp to joint constraints and report if clamped. Fully-reached targets
straighten (α=0). Multi-bone IK and foot orientation are **not** in this
method yet — say so in production docs instead of implying them.

## Animation data on rigs

- Presets are *tracks over bone properties* (x/y/rotation/scale + facial
  eyeOpen/mouthOpen/browLift) with eased keyframes — reusable across characters
  sharing the canonical bone ids. 21 verified presets exist in the reference app.
- Evaluation is deterministic: same rig + clip + time ⇒ same pose. Seeking and
  looping are pure functions of time; no accumulated state, no randomness.

## Validation gates before animating

1. Hierarchy validation passes (above list). 2. Extreme-pose sweep within
constraints shows no tearing/gaps (see rigging-preparation paper test).
3. FK spot-check: rotate root 90° — descendants orbit correctly, scales compose.
4. IK spot-check: target at exact reach straightens; beyond reach clamps + reports.

## References
- `references/rig-math.md` — formulas, canonical bone table, IK worked example
