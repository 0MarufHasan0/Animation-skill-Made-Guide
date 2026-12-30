# ENVIRONMENT.md template — reusable places for a produced skill

One block per place. Places are locked assets: a new story reuses them
as-is (layout, layers, light, palette); changing a place is a logged edit.
Each place ships a background plate file (`environments/<place-id>.svg`
or PNG) **and** the procedural values `scripts/render.py` needs to redraw
it (sky/ground/water/path hexes, horizon position).

## Per-place block

```markdown
### <style-id>-<place-slug> — <Place name>
- Layout: horizon at <y>% of frame; ground band <y1>–<y2>%; key props with
  positions (left/centre/right as % x, ground line)
- Layers (back → front): sky <hex/gradient> · far <elements + hex> ·
  mid <elements + hex> · ground <hex> · foreground framing <edges/corner only>
- Light: key direction <e.g. screen-left window>; states allowed
  <morning-soft / warm interior / dusk — see STYLE.md lighting states>
- Palette: sky <hex> · far <hex> · ground <hex> · accent props <hex>
- Weather/time: <clear/daylight/dusk...; what changes per state>
- Action zone: where characters stand/sit/walk (low-detail behind faces);
  subtitle/title-safe band kept clear
- Plate file: environments/<place-id>.svg (or .png)
- render.py values: sky=<hex> hill_far=<hex> hill_near=<hex>
  ground=<hex> water=<hex> path=<hex> (only fields the style uses)
```

## Rules

- Backgrounds stay simpler than characters (1 horizon, sparse props) so the
  joke/action reads at phone size; foreground framing never covers faces.
- Same place = same layout/palette in every story. New story reuses the
  plate; a new look for a returning place is a new locked version (log it).
- Light direction stays consistent within a scene; state changes are story
  events (time cut or visible change), never silent morphs.
