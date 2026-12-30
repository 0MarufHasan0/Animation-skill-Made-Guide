# Vector Pipeline Reference

## Draw order (back → front)
far limbs (legs/arms far side) → torso base → clothing → near limbs hands →
neck → head base → hair back → face → hair front → eyes/brows/nose/mouth →
accessories/glasses overlay. (Mirrors the reference renderer's order.)

## Sequence per shot
1. Keys (extremes + breakdowns) → 2. Timing pass (holds, spacing) →
3. Inbetweens on arcs → 4. Cleanup (line family, closed shapes) →
5. Color (locked hexes + named shadow layers) → 6. Motion review at 1× and 0.25×.

## Timing cheat (24fps)
- Walk cycle: 12–24f · Run: 8–16f · Head turn: 8–16f · Blink: 3–4f ·
  Anticipation: 4–8f · Impact squash: 2–4f in / 4–8f recover.
- Dialogue on twos (12 drawings/sec) is the cartoon default; ones reserved for fast action.

## Cleanup rules
- One outline weight family (style bible). Tapered ends, no blobs at joints:
  joint overlaps are drawn shapes, not gaps filled by luck.
- Colours only from locked palette hexes (+ declared lighting-state tints).
