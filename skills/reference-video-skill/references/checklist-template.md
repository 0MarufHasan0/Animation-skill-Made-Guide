# CHECKLIST.md template — side-by-side scoring + auto-check log

Score honestly: reference frame and output frame side by side, evidence
cited per score. Any category < 8 needs a written reason + fix, then
re-render and re-score. Do not inflate scores.

## Score table (per preview/final render)

| Category | Score /10 | Evidence (reference frame ↔ output frame) | Reason if <8 | Fix applied |
|---|---|---|---|---|
| Character (proportion, face, identity vs CHARACTERS.md) | | ref: <file/time> ↔ out: <file/time> | | |
| Environment (layout, layers, light vs ENVIRONMENT.md) | | | | |
| Colour (locked hexes vs STYLE.md palette) | | | | |
| Camera (framing/moves vs shot list) | | | | |
| Movement (blink/mouth/walk/holds vs ANIMATION.md) | | | | |

Pass rule: every category ≥ 8. Below 8 in any category = gate fail.

## Auto-checks (render.py prints these; record results here)

- [ ] Title/captions inside frame (title width fit; no text cut off)
- [ ] Faces not covered (title band / foreground vs head position)
- [ ] Bangla shaping verified on a rendered frame (letters joined correctly;
      raqm warning resolved or accepted and noted)
- [ ] Duration: ffprobe output vs shots total within 1 s
- [ ] Field validation clean (no unknown-field / bad-hex / bad-mood errors)

## Sample approval record

- Shown: 1 character sheet/frame (<file>) + 1 background plate (<file>)
- User OK? : pending / approved <date> / changes requested: <notes>
- Rule: no full video before OK.

## Gate sign-offs

| Gate | Result (pass/fail) | Date | Notes |
|---|---|---|---|
| Frames (≥1 per cut + shot list) | | | |
| Evidence (access log + grades) | | | |
| Sample (character + background OK) | | | |
| Score (all ≥8 or fixed) | | | |
| Render (auto-checks pass) | | | |
