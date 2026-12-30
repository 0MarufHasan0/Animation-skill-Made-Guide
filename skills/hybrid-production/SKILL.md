---
name: hybrid-production
description: Per-shot production-method selection across traditional animation, AI-assisted generation, and hybrid combinations — deciding method, tool, required assets, manual work and quality risks for every shot, and logging limitations honestly. Use at Stage 11 (method selection) for every production, and whenever a shot's approach is debated. Depends on production-workflow.
---

# Hybrid Production

A video prompt is an *optional instruction*, never a replacement for animation.
Most real productions mix methods per shot; this skill makes the mix deliberate.

## Decision factors (score each shot)

1. **Acting specificity** — exact expressions/timing needed? → traditional (rig/frame-by-frame).
2. **Asset reproducibility** — must this character/place match previous episodes exactly? → traditional/registered assets.
3. **Volume vs uniqueness** — 200 background extras? → AI-assisted/crowd methods. One hero take? → hand-made.
4. **Camera complexity** — moves *through* a consistent 3D space? → 3D. Static/flat staging? → 2D.
5. **Schedule & iteration cost** — generations need QC loops too; budget review renders.
6. **Rights & disclosure** — platform/tool terms for AI content; log provider + prompt per shot.

## Method patterns that work

| Pattern | Use when |
|---|---|
| AI plate + rigged characters | backgrounds/atmosphere generated, acting hand-made (best consistency/cost split) |
| Generated crowd + hero rig | busy scenes, hero performance stays traditional |
| 3D set + 2D characters | camera moves through space with flat acting |
| Traditional with AI previz | generated boards/animatic frames guide hand animation |
| Full AI shot | spectacle/one-off imagery where identity drift is acceptable *and logged* |

## Per-shot record (mandatory)

method (A/B/hybrid) · tool/provider · assets required (registered ids or missing) ·
manual work remaining · known limitations · QC owner. A shot without this record
is not planned. Limitations examples: "background generated — drift accepted for
this wide shot", "AI crowd faces not lip-synced (background energy only)".

## Honesty rules

- Never claim traditional quality from generated output, or generated speed
  after counting QC/redraw loops. Estimate total cost including review.
- Generated assets entering a production get the same drift/consistency review
  as human work (`animation-quality-control` gates apply unchanged).
- If a method fails QC twice on a shot, escalate method (AI→hybrid→traditional)
  and log why — sunk prompt iterations are not a plan.

## References
- `references/decision-matrix.md` — shot-type → default method recommendations
