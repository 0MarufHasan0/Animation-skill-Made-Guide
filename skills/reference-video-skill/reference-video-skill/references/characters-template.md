# CHARACTERS.md template — locked character designs for a produced skill

One block per character. Once locked, proportions and hexes never change
silently — log any change with date + reason at the bottom. New characters
are original designs in the measured construction language (same proportion
family, outline and palette roles; different identifying traits).

## Design sheet rule (SVG parts, not one blob)

For every character save three sheets with **separate part groups**
(ids): `characters/<id>-front.svg`, `<id>-side.svg`, `<id>-back.svg` with
groups: `#head #hair #eyes #brows #mouth #body #arms #hands #legs #feet
#clothes` (use `#clothes-top` / `#clothes-bottom` when garments differ).
All views share the locked hexes below. Simple circle/oval-only characters
are not acceptable — parts must stay separable for animation (blink = eyes,
talk = mouth, walk = legs/arms).

## Per-character block

```markdown
### <style-id>-<slug> — <Name> (<role>)
- Proportion: head:body = 1:<n> in dialogue framing; height scale <s> vs lead
- Face: shape <round/oval/square>; eyes <size/shape/spacing>; brows <default>;
  mouth <default shape>; distinguishing mark <mole/scar/glasses/none>
- Hair: style <short/cap/long/bun/...>; colour <hex>
- Skin: <hex>
- Clothes: top <hex> · bottom <hex> · accessory <item + hex or none>
- Silhouette notes: <what makes this character readable at thumbnail size>
- Default expression: <calm/smug/...> · Range: <moods the renderer supports>
- Voice intent: <pitch/age/energy; engine profile id if local>
- Sheets: characters/<id>-front.svg · -side.svg · -back.svg
```

## Consistency rules

- Same construction family for the whole roster (head ratio ±20%, same ink
  weight, same palette roles) — characters differ by hair, accessory,
  garment colours, height scale and posture, never by breaking the family.
- Palette hexes come from STYLE.md locked palette; accent hexes are spent
  sparingly (lead = primary accent).
- Never copy a reference character's face/hair/outfit combination. If a new
  design reads as the reference character at thumbnail size, redesign it.
