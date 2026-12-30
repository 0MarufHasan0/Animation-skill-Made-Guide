# Building a style from a reference

Use this whenever the reference is not clearly one of the 17 looks. The reference decides the style; the 17 are only shortcuts.

## 1. Choose how the reference is made

| What the pictures show | Build with |
|---|---|
| Drawn, printed, cut-out or flat 2D pictures | `base: "drawn"` and `k.sheet()`: you draw each shot on a 1080x1920 canvas |
| Solid 3D objects, light and shadow | a 3D base (`toon`, `explainer`, `claymation`, `flatvector`...) with `k` shapes, then change colours, ink and finish |
| Flat figures inside a 3D world | a 3D base plus `k.stickman()`, or `k.sheet()` layers at different `z` |
| Moving text, charts, maps | `base: "drawn"`, `k.sheet()`, `c.fillText` and paths |

`assets/examples/new-style.js` is a full worked example (a two-ink print look that is none of the 17). Read it first.

## 2. Turn each measurement into a setting

| DECODE.md or picture | Setting |
|---|---|
| Colours by area | the exact hex values you draw with; on a 3D base, `colors.snap: [...]` moves every kit colour to the nearest one |
| Colourfulness, brightness | `colors.sat`, `colors.light: [low, high]`, `finish.sat`, `finish.bright`, `finish.contrast` |
| Thin dark or light lines and their width | drawn: `c.lineWidth`. 3D: `ink`, `inkColor`, or `finish.line` (px) with `lineColor` |
| Texture in calm areas; the close-ups | `grain`, `paper`, `speck`, `halftone` with `halftoneSize` (px between dots; measure it in a close-up, which is 2x size) |
| New picture every N frames | `fps`: 30 divided by N |
| Corners against the middle | `finish.vignette` |
| Constant border | `finish.frame` (px), `frameColor`, `frameLine`, `frameRound` |
| Coloured fringes on edges | `finish.split` |
| Wavy, shaking lines | `finish.wobble` |
| Glow, blur, old film | `glow`, `soft`, `scan`, `scratch`, `flicker` |
| Only a few tones | `finish.tones: ["#dark", ..., "#light"]` (max 6), or `finish.palette` (max 8 hex) |
| Shading by lines | `hatch`, `hatchSize`, `hatchColor` |
| White sticker edge round 2D characters | `halo` (px), `haloColor` |
| Paper-layer shadows (3D or stacked sheets) | `shadow` |
| Caption pictures | `caption`, below |

## 3. Write it in story.js

```js
export const STORY = {
  duration: 10, look: "mystyle",
  styles: { mystyle: {
    base: "drawn", sky: "#f3e9d4", fps: 12,
    colors: { sat: 1, light: [0, 1], hue: 0, snap: [], swap: { "#from": "#to" } },   // 3D bases only
    finish: { grain: 0.2, halftone: 0.3, split: 3, vignette: 0.2 },                   // strengths 0 to 1, sizes in px
    caption: { font: "Nunito", weight: 900, color: "#26346e", size: 76, box: "#f3e9d4", align: "left", top: 1118, appear: "none" },
  } },
  ...
```

- `caption`: `font weight size color stroke strokeWidth upper spacing shadow align top box boxPad boxRound appear labelSize labelTop`.
  `appear` is `pop`, `fade`, `slide`, `type` or `none`. `font` is a Google Font: if it is not already in the `<link>` in
  `index.html`, add it there. Pick the nearest free font, not the reference's paid one.
- Other settings: `ink`, `inkColor`, `sun`, `sunI`, `fill`, `fillI`, `fog`, `ground`, `mat`, `bands`, `noShadow`, `noSky`, `figure`, `round`.
- `colors.snap` can send a colour somewhere silly (grey hair to teal). Look at skin, hair and white cloth first, then add a grey
  to the list or fix one colour with `swap`.
- `shader`: extra GLSL lines for an effect that no setting covers. You have `c` (colour so far), `p` (px), `uv`, `t`, and
  `n()`, `h()`, `fbm()`, `C(px)`, `edge(px, w)`. Use it last. A mistake stops with a clear message.
- Wrong setting names stop with a list of the right ones.

**Drawing a shot:** `const s = k.sheet(); scene.add(s); return (t) => s.draw((c) => { ... });` with
`cam: [{ pos: [0, 0, 26.4], look: [0, 0, 0] }]`. Redraw everything from `t`. For parallax use several sheets, such as
`k.sheet({ z: -6 })`, and move the camera. Write one function per character so it looks the same in every shot.

**Characters:** copy how they are *built* (head size against body, shape of limbs, kind of eyes, line width), never who
they are. The new character must be a different one that suits the topic.

## 4. Compare, then fix

```bash
python3 <SKILL>/scripts/compare.py <reference> demo.mp4 --out compare
```

Fix each row marked `FIX`, then open `side_by_side.jpg` and ask: would someone believe both rows come from the same
channel? Check shape language, detail, spacing and lettering; the numbers cannot see those. At most 3 rounds. A row may
stay different when the topic needs it (a night story is darker): say so rather than forcing it.
