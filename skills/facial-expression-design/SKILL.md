---
name: facial-expression-design
description: Facial expression design for animated characters — constructing readable expressions from brows, eyelids, eyes, mouth, jaw and head pose; per-character expression range; transitions and holds. Use when designing a character's expression set/sheet, reviewing acting readability, or planning facial animation and lip-sync mouth shapes. Depends on character-design; pairs with character-model-sheets and (Phase 9) lip-sync-planning.
---

# Facial Expression Design

Expressions are **constructions**, not stickers: same face geometry, different
muscle states. If an expression needs new anatomy, the design is wrong.

## Construction layers (build in this order)

1. **Brows** — position (lift), angle (inner-up = sadness/worry, inner-down =
   anger/effort, outer-up = surprise). Brows carry the upper-face emotion;
   get them right before touching eyes.
2. **Eyelids & eye openness** — wide (surprise/fear/interest), neutral (1.0),
   half (smug/boredom), squint (suspicion/disgust/effort/laughter),
   squeezed (laughing). Eye *proportion* never changes — openness does.
3. **Mouth shape family** — smile/frown/flat/smirk/open-O/grin; extreme emotion
   scales jaw openness, not lip detail. The mouth family doubles as the
   dialogue viseme base (see lip-sync-planning).
4. **Jaw** — dropped jaw sells shock/awe; clenched jaw sells anger/determination.
5. **Head/body punctuation** — tilt, thrust, shrink; face without body reads fake.
6. **Extras only when earned** — blush (embarrassment/affection),
   tear (crying — a state, not a default), sweat drop (anxiety gag, style-permitting).

Canonical expression set (11): neutral, happy, sad, angry, shocked (surprised),
scared, confused, laughing, crying, smug, disgusted.
Parameter table: `references/expression-construction.md`.

## Per-character range (identity!)

Record each character's amplitude dial: a deadpan character's "angry" is
brow-angle −10 with pressed lips; a clown's is full-face. The *range* is part
of the identity profile — scenes must not exceed it without story justification.

## Transitions & timing

- Normal expression changes: 150–400 ms, brows/eyelids leading, mouth/jaw following.
- Snap (1–3 frames) only for takes/shocks/double-takes.
- Holds: living faces micro-move (blink, breath, gaze). A frozen expression
  past ~1 s reads as a mask unless the freeze is the joke.
- Blink/gaze grammar lives in animation-core (`acting-and-expressions.md`);
  this skill designs the *states* those systems group into.

## Review checks

- Thumbnail test: expression identifiable at postage-stamp size?
- Same-face test: overlay neutral vs extreme — is it obviously the same person?
- Extreme test: laughing/shocked still within the character's proportion lock?

## References
- `references/expression-construction.md` — parameter table for the canonical 11
