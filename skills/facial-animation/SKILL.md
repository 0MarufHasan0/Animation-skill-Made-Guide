---
name: facial-animation
description: Facial animation execution — animating expressions, blinks, gaze, head movement and mouth shapes over time in a timeline, with expression transitions, deterministic eye behaviour, and sync to dialogue audio/shared clock. Use when animating faces in shots, generating/reviewing facial tracks, or fixing dead/robotic faces. Depends on facial-expression-design; timing evidence rules come from lip-sync-planning.
---

# Facial Animation (Execution)

`facial-expression-design` defines the expression *states*; this skill animates
**between and around** them over time, locked to the same clock as dialogue.

## Track model (per dialogue/shot segment)

- **Viseme track** — mouth shapes from lip-sync (jaw/lip interpolation + closures).
- **Expression track** — expression keyframes (state + timestamp); transitions
  interpolate brows/lids numerically, mouth shape switches at midpoint.
- **Eye track** — blink dips + gaze targets as keyframes; deterministic
  generation (seeded from dialogue id), never runtime randomness.

## Execution rules

1. **Brows lead, mouth follows** (150–400 ms transitions; snaps only for takes).
2. **Blink grammar**: every ~2.5–5 s, 3–4 frames dip; double-blink = thought;
   suppress during staring contests/threat beats (logged choice).
3. **Gaze states intent**: eyes arrive at targets before heads/hands; eyeline
   matches across cuts; gaze shifts punctuate line changes between speakers.
4. **Head punctuation**: tilt = curiosity/sadness, thrust = anger, shrink = fear —
   head motion amplifies, never contradicts, the facial state.
5. **Alive holds**: breathing micro-motion + blink + gaze drift keep held
   expressions living past ~1 s; frozen faces only for declared freeze gags.

## Sync discipline (shared clock)

- Mouth, face, eyes and audio share ONE timeline clock (audio element time
  or the scene timeline) — never independent timers that drift apart.
- Lip-sync rung must be declared (provider words/phonemes vs estimated):
  mouth keys beyond the evidence are redrawn/manual, not presented as aligned.
- Bilabial closures (m/b/p) are the cheapest truth test: if lips don't close
  there, the track fails review regardless of overall plausibility.

## Review

Play at 1× (feeling) → frame-step transitions (contact points: closures,
blink landings) → thumbnail expression reads → sync spot-checks at first word,
a bilabial word, and the last word. Failures route by type: design (states) →
facial-expression-design; timing evidence → lip-sync-planning; mechanics →
character-animation.
