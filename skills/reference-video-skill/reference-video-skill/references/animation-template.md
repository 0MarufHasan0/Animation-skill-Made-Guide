# ANIMATION.md template — motion rules for a produced skill

Locked movement behaviour derived from STYLE.md measurements. The
renderer implements the subset marked (template), the rest are directing
rules for supplied artwork / video tools.

## Timing budget (from STYLE.md pacing)

- Median shot length: <s> · Typical total: <s> · Cuts per 10 s: <n>
- Hook in first 3 s: <what>; punchline hold: <s>; final fade: <0.5 s>

## Face & acting

- Blink: every ~2.5–5 s, 3–4 frame dip, deterministic cycle (template:
  `t % 3.0 < 0.12` closed-eye frames); double-blink = thought beat.
- Mouth/talk: flap only while `talk` is true (template: 8 Hz toggle);
  shock/panic = open shape; bilabial words (b/m/p) need visible closure —
  check on the bilabial word frames at QC.
- Brows lead expressions (tilt by mood); mouth follows. Head pose held;
  one feature animates per shot (mouth OR eyes OR shake) — never everything.

## Body motion

- Walk (template `walk: true`): legs swing opposite phase, arms swing
  opposite to same-side leg; feet plant — no sliding (step rate matches
  ground speed; cycle ≈ 0.5 s/step at scale 1).
- Panic shake: small deterministic jitter while `mood: panic`.
- Hands/props: gestures stay inside the torso silhouette zone; prop swaps
  only at contacts; no interpenetration with other characters/props.

## Camera

- Locked by default; slow push-in `zoom` 1.05–1.15 (template crop-zoom),
  punchline up to ~1.38; focus point per shot (`focus` field).
- Pan: only as a slow drift on transitions; never whip-pan/handheld.
- Parallax (supplied artwork): far layer moves ≈ 0.3× mid, foreground
  framing ≈ 1.3× camera travel; code-drawn template has one plane (note it).

## Easing

- Entrances/zoom: ease-out (fast start, soft arrival, ~300 ms).
- Exits/reveals: ease-in short; reaction snaps allowed only for takes.
- Holds are timed events: reaction hold ≥0.6 s on punchlines; alive holds
  keep blink + micro-motion (no frozen faces >1 s unless declared gag).

## Per-shot seconds (budget table)

| Shot | Duration (s) | One animated thing | Camera |
|---|---|---|---|
| 1 | <s> | <mouth/eyes/shake> | <locked/push-in value> |
