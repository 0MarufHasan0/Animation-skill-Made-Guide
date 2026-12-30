---
name: rigging-preparation
description: Preparing characters for rigging in any 2D/3D tool — layer separation, pivot placement, bone-hierarchy planning, joint constraints, mouth/expression asset readiness, and validation checks before rigging work starts. Use when a model sheet is locked and rigging is next, before 2d-rigging or 3D rig setup, or when a character tears/floats/deforms badly. Depends on character-model-sheets and character-consistency.
---

# Rigging Preparation

Rigging succeeds or fails in the artwork. This skill is the pre-flight check
that separates *drawable* characters from *riggable* ones — in any tool.

## Layer separation contract

Separated, named layers (or groups) for: legs (upper/lower/foot ×2) ·
arms (upper/lower/hand ×2) · torso clothing · body/base · neck · head ·
hair (back mass separate from front bangs when long) · eyes · brows ·
nose/ears · mouth · accessories (each rig-safe piece separate).
Rules: no layer crosses a joint it isn't parented to; overlap is *drawn*,
not hoped (sleeves cover shoulder pivots, collars cover neck seams);
negative space between limbs is real transparency, not painted background.

## Pivot doctrine

- **Shoulder/elbow/wrist, hip/knee/ankle**: pivot at the anatomical joint centre,
  marked on the model sheet. Limbs drawn hanging from pivot (+Y down at rest).
- **Neck/head**: head pivot at skull base (top of neck), not image centre —
  tilts must rock from the neck like a real head.
- **Root at hips/torso centre**: root height drives crouch/sit/jump translations.
- **Face attachment**: eyes/brows/mouth parented to head with pivots at their
  own centres so gaze shifts and expression params move them independently.
- Mouth pivot at mouth centre; jaw motion scales around it, never slides the face.

## Hierarchy planning (tool-independent)

Canonical 2D tree (20 bones):
`torso → neck → head → {eyeL, eyeR, browL, browR, mouth}`,
`torso → upperArm{lowerArm{hand}}`, `torso → upperLeg{lowerLeg{foot}}` (×2 sides).
Plan: parent map, rest lengths, and rotation limits per joint *on paper first*
(head ±35°, neck ±20° typical; elbows/knees wide but finite).
Cycles, duplicate names, and missing parents are build-time rejects —
validate the plan before opening the tool. Full checklist: `references/layer-and-pivot-checklist.md`.

## Mouth & expression readiness (lip-sync prerequisite)

- Mouth must exist as a **separate layer** with a neutral/rest state and room
  to open (chin/jaw space in the drawing — a mouth painted on a closed chin
  cannot open).
- Teeth/tongue variants only if the design uses them consistently; partial
  viseme sets are recorded as coverage (missing visemes → procedural/manual fallback).
- Blinking must be possible without redrawing the eye: eyelid layer or scale-able eye group.

## Validation gates (all must pass before rigging)

1. Silhouette test at turnaround extremes (side view doesn't collapse).
2. Extreme-pose test: draw the character at rotation limits on paper —
   overlaps, gaps at joints, costume tearing all visible *before* rigging.
3. Layer audit: every required layer named, pivoted, non-empty; no flattened merges.
4. Identity check: rigging prep must not alter locked design (consistency skill owns changes).

## Handoff
To `2d-rigging` (Phase 7) for bone/tool setup, or 3D workflow for mesh rigs.
Record in the character file: parent map, pivot marks reference (model sheet version), constraints table.

## References
- `references/layer-and-pivot-checklist.md` — pre-flight checklist + parent map template
