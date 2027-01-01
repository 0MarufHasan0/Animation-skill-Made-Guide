# Polish checklist — score ≥8 gate before locking a library

Score reference vs output **side by side** (same framing/size). Cite the
evidence frame for every score. Any category < 8 needs a written reason
and a fix, then re-score. Never inflate scores.

| Category | /10 | Evidence (reference frame ↔ output frame) | Reason if <8 | Fix |
|---|---|---|---|---|
| Character (proportion, face, identity vs locked spec) | | | | |
| Environment (layout, layers, light vs plates) | | | | |
| Colour (locked hexes, palette harmony 60-30-10) | | | | |
| Camera (framing/moves vs shot list) | | | | |
| Movement (blink, mouth, walk, holds vs ANIMATION.md) | | | | |

Pass rule: every category ≥ 8 before the library is locked/delivered.

## Polish pass (before scoring)

- Thumbnail test: silhouette + face readable at phone size.
- Palette harmony: dominant/secondary/accent balance; accent sparingly.
- Line cleanup: consistent outline widths/joins, aligned baselines,
  rounded corners match the style; no stray strokes or ungrouped parts.
- Expression set consistency: neutral/happy/sad/angry/surprised/speaking
  share one face grid (eyes/brows/mouth move, construction never drifts).
- Pose readability: walk contacts planted, pointing hand inside silhouette
  zone, sitting/standing transitions unambiguous.

## Auto-checks (run + record in CHECKLIST.md of the library)

- [ ] Validator script clean (`scripts/validate_library.py` on the library)
- [ ] SVG part groups present in every view (`head hair eyes brows nose
      mouth ears body arms hands legs feet clothes`)
- [ ] No stray palette colours outside Style DNA tokens (warnings resolved)
- [ ] Index ids ↔ spec files ↔ SVG files all match
- [ ] Sample approval recorded (1 character + 1 background, user OK)

## Honest reporting

Low scores are data, not failure to hide: list each deduction with its
frame evidence and the fix applied. If a category cannot reach 8 with
the available tools (e.g. code-drawn instead of hand-drawn detail), say
so in Cannot-match instead of rounding the score up.
