# STYLE.md template — measured style bible for a produced skill

Fill from decoded frames/data. Label every line `measured` (tool output),
`seen` (visual inspection) or `inferred` (likely technique + cue).
Unknowns stay `TO CONFIRM` — never invent values silently.

```markdown
# STYLE.md — <source> Offline Decode

**Route:** Built-in look `<name>` | New style (why none of the built-ins fit)

## Access Log
- Method: <tools + versions; offline/network statement>
- Files inspected: <name, resolution, fps, duration, frames viewed>
- Known gaps: <font family, word timestamps, production software...>

## Combined Measurements
- Format (measured): <resolution, fps, codec>
- Total duration (measured): <range + median>
- Shot count (measured): <per video / median>
- Median shot length (measured): <s> · Cuts per 10 s: <n>

## 1. How it is made
<one sentence a stranger could draw from; grade>

## 2. Pacing
<median shot, cuts/10s, first-3-seconds hook, endings>

## 3. Camera (first 6 shots)
<per shot: framing + move; zoom factors if measured>
<Framing pattern summary>

## 4. Colour
<measured dominant families as hex + shares; brightness/colourfulness;
light direction; contrast source; vignette/border>

## 5. Lines and texture
<measured line shares/widths, grain, flat-area share>
<seen: ink vs background edge treatment>

## 6. Shapes and characters
<seen principles only: proportions, faces, detail level, background simplification>

## 7. Movement
<measured fps feel; seen: pose-hold vs smooth, what animates, transitions>

## 8. Captions & on-screen text
<subtitle presence/absence; title cards: position/font/colours; logos EXCLUDED>

## 9. Story shape and sound
<3-beat or reference pattern without copied words; speech rate;
ambient/SFX character; exact tracks never copied>

## 10. Cannot match (honest renderer limits)
<what the produced render.py/simple kit cannot reproduce + mitigation>

## Excluded (Principles Only — Never Copied)
- <channel branding/logos/watermarks>
- <real-person caricatures, meme faces>
- <exact gag premises, dialogue, music, laugh tracks>
```

Notes:
- Ratios/hexes come from measurement tools or careful sampling; eyeball-only
  values are `inferred`, never `measured`.
- Keep the produced skill lean: STYLE.md holds the evidence; SKILL.md holds
  only the locked rules derived from it.
