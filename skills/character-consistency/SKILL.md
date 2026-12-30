---
name: character-consistency
description: Character identity stewardship across scenes and episodes — the identity-profile contract (face, eyes, hair, body, outfit, palette), change-diffing, and the explicit-confirmation gate that stops silent redesigns. Use whenever editing an existing character, reviewing consistency drift, approving a redesign, or checking a scene/episode for identity errors. Depends on character-design. Voice assignment changes are NOT identity changes.
---

# Character Consistency

A character is a **contract**: the identity profile recorded at design time.
Every later scene, episode, animator, or AI generation is judged against it.
This skill is the contract's enforcement pattern.

## The identity profile (locked fields)

Face shape · eye style/colour/proportion · hair style/colour · skin/fur colour ·
body type + proportions · outfit style + all colours · full palette (7 hexes).
Everything else (name spelling fixes, description wording, personality notes,
default expression, voice profile, poses) is **non-identity** and edits freely.

Field table + rationale: `references/identity-fields.md` (shared with character-design).

## The confirmation gate (core pattern)

1. **Snapshot** the profile at lock time. It travels with the character record.
2. **Diff before applying** any edit: compute the would-be profile, list every
   changed field grouped by category (Face shape · Eye proportions/style ·
   Hair · Body proportions · Outfit · Colour palette).
3. **No identity changes?** Apply freely.
4. **Identity changes?** Stop. Show the user the category list in plain words
   ("This changes Hair + Colour palette — the character will look different in
   every past and future scene"). Apply **only** on explicit confirmation.
5. **On confirmation**, replace the stored profile wholesale and note the change
   in the production log (date, fields, reason). Partial silent acceptance is forbidden.

This mirrors the reference implementation's behavior: identity edits without
confirmation are rejected (409-style) with the full diff attached.

## Drift hunting (review checklist)

Per scene/episode, verify against the profile:
- [ ] Face shape & eye proportion unchanged (measure against model sheet)
- [ ] Hair style/colour, skin/fur colour exact (sample the locked hexes)
- [ ] Outfit + accessories match the locked costume state for this scene
- [ ] Palette discipline: no off-palette hues except declared lighting states
- [ ] Proportions: head/body ratio holds in wide shots too (not just close-ups)
- [ ] Signature accessory present unless the story removes it *on screen*

## Cross-episode rules

- New costume states are **additions** (separate locked variants), never edits
  to the default. Record state per scene in the shot list.
- Aging/injury/time-skip changes are redesigns: use the gate, log the story reason.
- AI-generated frames get the same diff treatment — regenerate or redraw on drift;
  never "fix in post" by re-locking the profile to the drifted output.

## Voice is not identity

Assigning/changing a voice profile, speed, or emotion preference never touches
appearance and needs no confirmation. Keep the two contracts separate.

## References
- `references/identity-fields.md` — locked vs free fields
- `references/drift-review.md` — per-scene drift review procedure
