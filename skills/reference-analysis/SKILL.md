---
name: reference-analysis
description: Reference-to-style analysis — inspecting supplied/accessible animation references (video, screenshots, frames), extracting reusable high-level visual/motion principles with evidence-vs-assumption separation, and recommending channel-profile or skill updates. Use when a user provides a reference and wants its style understood for original production. Depends on animation-core and art-direction. Never copies protected characters, artwork, scripts, logos, music or footage.
---

# Reference Analysis

References teach **principles**, never content. The output of this skill is an
evidence-graded analysis and a set of reusable principles our own original
work can follow — plus a recommendation for what (if anything) to update.

##-access rule (first, always)

Record **exactly what you could inspect**: supplied files, frames you actually
saw, URLs that actually resolved. If a video is inaccessible/private/paywalled,
say so and work only from what was provided (screenshots, description).
**Never pretend to have inspected inaccessible media.** An analysis built on
unseen material is fiction — label every claim with its evidence source.

## Workflow

1. **Intake & access log.** List sources (files/frames/URLs), access level per
   source (fully seen / frames only / thumbnails / description only), and gaps.
   Template: `templates/reference-analysis-report.md` §Access log.
2. **Dimension pass.** Analyze each dimension in `references/analysis-dimensions.md`:
   character proportions/design language · environments (incl. vegetation,
   architecture, props) · colour/outlines/shading/textures · movement &
   acting style · camera & transitions · timing/quality · likely production techniques.
3. **Evidence grading.** Every finding tagged:
   - `OBSERVED` — directly visible in inspected material (cite frame/time).
   - `INFERRED` — likely technique behind observed results (renderer, rig vs drawn, frame rate feel).
   - `UNKNOWN` — not determinable from what was accessible. Never upgrade a grade silently.
4. **Principle extraction.** For each OBSERVED finding, restate it as a
   *reusable principle* at the right altitude ("heads ≈ 1/3 body height in
   dialogue scenes" is reusable; "their red hoodie with white star" is protected design — excluded).
   Rules: `references/principle-extraction.md`.
5. **Existing-asset comparison.** Map findings against current skills/channel
   profiles: already covered / contradicts / new. **Do not create a duplicate
   skill per reference.** Recommend: no change · update channel profile ·
   update an existing specialist skill (name the section) · (rare) new skill proposal with justification.
6. **Channel-profile draft (if warranted).** Emit a profile *proposal* destined
   for the personal layer (`personal/channel-profiles/<channel>/`) — visual
   identity, palettes, camera/editing rhythm, sound direction — marked DRAFT
   until the owner approves it into their personal config. Never write it directly
   into Professional Core.
7. **Originality statement.** Close the report by stating what our production
   will do differently: new characters/environments/scripts built from the
   extracted principles, with the protected elements explicitly excluded.

## External analysis input (optional)

Reports from Claude, Gemini, or other external analysts are accepted in the
standardized format (`references/reference-input-format.md` + JSON schema in
`references/reference-analysis-input.schema.json`): access log + nine graded
sections, Markdown or JSON. Validate structure first; re-grade nothing upward
without inspectable evidence. This input is **optional** — never a workflow
dependency, and there is no internal video-analysis engine by design.

## Hard boundaries

- Never reproduce protected characters, exact artwork, scripts/dialogue verbatim,
  logos, music, or footage (still or traced) in output or examples.
- Parody/critique context doesn't license copying into a distributable skill example.
- If access is description-only, the report grades everything `INFERRED/UNKNOWN`
  and says the profile draft needs visual confirmation before production use.

## Deliverable

Completed report per template + principle list + update recommendation.
That report is the input to `channel-profile-management` (Phase 10) when a new channel is created.
