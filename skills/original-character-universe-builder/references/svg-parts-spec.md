# SVG part sheets spec — separable parts, shared tokens, 4 views

Every character ships four SVG sheets (front, three-quarter, side, back).
Characters are **never** one blob: each sheet is built from named part
groups so the rig can animate them independently (blink = eyes group,
talk = mouth group, walk = legs/arms groups).

## Required part group ids (every view, same ids)

`head`, `hair`, `eyes`, `brows`, `nose`, `mouth`, `ears`, `body`, `arms`,
`hands`, `legs`, `feet`, `clothes`

(Use `clothes-top` / `clothes-bottom` instead of one `clothes` group when
garments differ by colour; the validator accepts either spelling.)

## Shared tokens (no stray colours)

Define palette + outline once in the SVG `<defs>` as CSS variables, e.g.:

```svg
<defs><style>
  .ink{stroke:#1a1512} .skin{fill:#f1c7a0} .hair{fill:#2b2118}
  .clothes-top{fill:#d9924b} .clothes-bottom{fill:#5786ae}
</style></defs>
<g id="body">…</g><g id="head">…</g><g id="hair">…</g>
<g id="eyes">…</g><g id="brows">…</g><g id="mouth">…</g>
```

Hex values must come from MASTER-STYLE-DNA `style_dna.palette` + the
character spec's hair/skin/clothes hexes. A stray colour outside the
locked tokens is a consistency failure (validator warns).

## View rules

- **Front:** full face construction visible (both eyes, brows, mouth,
  ears both sides when style uses them).
- **Three-quarter:** one cheek emphasis, both eyes visible, far ear hidden.
- **Side (profile):** nose protrudes, one eye, hair mass separate from head.
- **Back:** hair back mass, ears/body/clothes from behind, no face detail.

## Age proportion guide (head:body units)

| Group | Head units | Height vs master adult | Notes |
|---|---|---|---|
| child 5 | 4.5 | 0.55–0.65 | big head, tiny limbs, round cheeks |
| child 8–12 | 5.0 | 0.70–0.80 | playful posture |
| teen | 5.5–6.0 | 0.85–0.95 | slim, longer limbs |
| adult (master) | 6.5 (locked) | 1.00 | master pattern |
| middle-aged | 6.5 | 0.97–1.00 | subtle age cues only |
| elder | 6.5 | 0.90–0.97 | grey/white hair, restrained creases, slight stoop |

Height scales are starting points from the master; STYLE measurements from
a reference override them. Never infer identity/ethnicity from skin tone.
