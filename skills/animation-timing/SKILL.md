---
name: animation-timing
description: Animation timing deep-dive — timing charts, spacing curves, exposure patterns, dialogue timing budgets, cycle timing, and easing/interpolation choices for keys. Use when timing feels robotic/rushed/dead, when building timing charts for an action, or when budgeting dialogue against runtime. Depends on animation-core; pairs with character-animation and animatic-planning.
---

# Animation Timing

Timing is the soul of motion: the same poses at different spacings are
different performances. This skill is the specialist companion to
animation-core's principles primer.

## Spacing fundamentals

- **Easing is spacing**: slow-in/out concentrates drawings near extremes.
  Linear spacing (equal distances) reads mechanical on characters.
- **Charts over guesses**: for each action, chart the spacing of inbetweens
  between keys (accelerating/decelerating patterns) before drawing.
- **Holds are timed events**: a held pose's length is a directing choice
  (comedy beats 0.5–0.8 s, shock reactions 0.3–0.5 s, contemplation 1 s+).

## Timing budgets by action (24fps reference, scale by fps)

| Action | Typical timing |
|---|---|
| Blink | 3–4 frames total |
| Anticipation (small) | 4–8 frames |
| Head turn 90° | 8–16 frames |
| Walk cycle (2 steps) | 12–24 frames, loop on contacts |
| Run cycle | 8–16 frames, bigger spacing extremes |
| Jump (crouch→apex→land) | crouch 6–10f, rise 6–10f, land absorb 6–12f |
| Punchline hold | 12–20 frames (0.5–0.8s) |
| Dialogue line | words ÷ 2.5–3.0 wps + 0.2–0.5s reaction gap |

## Dialogue timing

- Compute line duration from word count first (script-and-dialogue budgets),
  then fit keys to it — never stretch speech to fit lazy keys.
- Mouth/viseme events follow the same clock (lip-sync-planning ladder applies);
  reaction shots get their own timed beats, not leftover frames.

## Interpolation choices (rigs/tools)

- Keyframe interpolation curve per channel: bezier/eased for acting, linear only
  for mechanical/constant-velocity elements (camera drift, machinery).
- Overshoot/settle curves for secondary motion (physics-based-motion lags).
- Deterministic evaluation: same (keys, time) must always produce the same pose —
  no accumulated random drift; seeded variation only where declared (blinks/gaze).

## Review

1× playback (feeling) → spacing check on extremes (chart vs drawings) →
hold audit (every hold >0.4s justified?) → cycle join check (±2 frames around loop).
