---
name: character-model-sheets
description: Character model-sheet production — turnaround views, expression sheets, costume/prop states, colour callouts, and proportion guides that keep every animator and generator drawing the same character. Use when character-design locks are done, when onboarding a new animator/tool, or when consistency drift appears. Depends on character-design and character-consistency.
---

# Character Model Sheets

A model sheet is the **visual identity profile**: the document that lets any
drawer (human or AI-assisted) reproduce the character. The written record
(character-design) says *what*; the sheet *shows* it.

## Sheet set (produce all that apply)

1. **Turnaround** — front, ¾, side, back at identical scale on a shared ground line.
   Construction lines for head/body proportions visible on the master copy.
2. **Expression sheet** — the character's full expression range (minimum:
   neutral, happy, sad, angry, shocked/surprised, scared, confused, laughing,
   crying, smug, disgusted) on one face construction. See
   `facial-expression-design` for construction rules; the sheet records the
   *approved* drawings, not experiments.
3. **Costume/prop states** — every locked costume variant and signature prop
   with hand/contact notes (which hand, how held, rig-safe or hand-drawn only).
4. **Colour callouts** — swatches with locked hex values for every region
   (skin, hair, each garment, accessory, outline), plus declared lighting variants.
5. **Hands/feet/mouth detail** — hand construction shorthand, foot/shoe shape,
   and the mouth-shape family used for dialogue (link to lip-sync planning).

Template/spec: `templates/model-sheet-spec.md`.

## Production rules

- **One construction, many poses.** All views share eye-line, chin line, and
  shoulder line geometry. If the side view needs a redrawn face, the front
  view was wrong — fix the construction, not the view.
- **Scale discipline:** identical height across turnaround views; expression
  sheet at larger head size is fine (labelled), proportions still locked.
- **Annotate, don't decorate:** callouts name regions + hex; notes record
  *rules* ("hair spikes always 5 points", "ribbon sits left of parting").
- **Version the sheet** with the character record: any identity change
  (consistency gate) reissues affected sheets; old sheets are archived, not edited silently.

## Tooling honesty

Sheets may be drawn in any vector/raster/3D tool or generated then corrected
by hand — the *spec* is tool-independent. AI-generated sheet candidates must
pass the character-consistency drift review before becoming the approved sheet;
an unreviewed generation is a draft, never the model.

## Handoff
Approved sheets feed `rigging-preparation` (layer/pivot planning) and every
scene's drift review (`character-consistency`).

## References
- `templates/model-sheet-spec.md` — sheet checklist + layout spec
