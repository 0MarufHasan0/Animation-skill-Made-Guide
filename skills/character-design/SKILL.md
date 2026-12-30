---
name: character-design
description: Original character concept design for animation — silhouette, proportions, face/eyes/hair construction, body type, palette, costume, personality-to-visual translation, and writing the locked design description every later stage obeys. Use FIRST when creating any new character (human, animal, creature, robot, object) for 2D/3D/AI-assisted animation. Depends on animation-core. Identity changes after lock belong to character-consistency, not here.
---

# Character Design

Design the character **once, completely, and in words a stranger can redraw**.
A vague character cannot be consistent; consistency starts as documentation.

## Workflow

1. **Role & readability first.** Lead/supporting/antagonist/narrator? The design
   must read at thumbnail size in that role. Decide species/type (human, animal,
   creature, robot, object) and silhouette before any detail.
2. **Proportions.** Choose body type (slim / average / chubby / round / tall /
   short / small / large) and head-to-body ratio for the style:
   cartoon leads ~2.5–4 heads tall, realistic ~6.5–7.5, chibi 1.5–2.5.
   Record numeric proportions (height/width/head scale), not adjectives alone.
3. **Face construction.** Face shape (round/oval/square/heart/diamond/long),
   eye style + size (proportion is identity — record it), nose treatment,
   mouth resting shape, ears. Face changes later = identity changes.
4. **Hair as silhouette.** Style + colour + line quality. Hair is the fastest
   recognition cue after face shape; pick a *shape language* (round spikes,
   long panels, curls cluster) the whole cast shares or deliberately breaks.
5. **Costume & accessories.** Outfit system (top/bottom/shoes or equivalent)
   with exact colours; 0–3 signature accessories maximum — each must survive
   rigging (no geometry that breaks at joints). Colour is costume contract.
6. **Palette.** Lock hex values: primary, secondary, accent, skin/fur base,
   hair, outfit, outline. Palettes are identity (see character-consistency).
7. **Personality → visual translation.** Traits must *show*: energetic =
   forward lean, big gestures, bright accent; lazy = slumped default pose,
   drooped lids; nervous = high centre of gravity, small quick movements.
   Write 3 trait sentences: appearance, personality, signature behaviour.
8. **Voice placeholder.** Note intended voice *type* (pitch/energy/age feel)
   for later voice-profile assignment; do not cast yet.

## The locked design record (deliverable)

Every character leaves this skill with a written record containing:
id (stable slug), name, type, gender/age presentation (if any), personality +
traits, body type + proportions, face shape, skin/fur colour, eye style/colour/
proportion, hair style/colour, outfit + colours, accessories, full palette
(hex), default expression, description paragraph. This record **is** the identity
profile later skills diff against — write it as schema, not prose poetry.

Template: `templates/character-record.md`. Field rationale: `references/identity-fields.md`.

## Design rules

- **Original always.** References teach proportion/palette *principles* only.
  Never copy a protected character's design, costume, or silhouette trade-dress.
- One signature idea per character (the ribbon, the single tooth, the huge ears).
  Two signatures compete; zero signatures blur into the cast.
- Test the silhouette: fill black — is it still recognisable and distinct
  from every other cast member at thumbnail size?
- Design for the rig you will actually use (rigging-preparation checks this):
  separated head/hair layers, arms that can rotate at shoulder/elbow,
  no costume geometry crossing joints in ways that tear.

## Handoff

To `character-consistency` (lock + change rules), `character-model-sheets`
(turnarounds/expressions), `facial-expression-design` (expression range),
`character-acting` (pose/movement range), `rigging-preparation` (layers/pivots).

## References
- `references/identity-fields.md` — field-by-field design decisions
- `templates/character-record.md` — copy per character
