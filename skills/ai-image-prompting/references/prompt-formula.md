# Prompt Formula Reference

## Field order matters
Subject → category grammar → style/outline → palette(hex) → time/weather/lighting
→ mood → camera/aspect → detail → plate constraints. Early fields get more weight
in most generators; put the place first, camera last-but-one.

## Failure fixes
| Symptom | Fix the named field |
|---|---|
| Palette off | restate hexes + "dominant colour <sky/ground hex>" explicitly |
| Perspective broken | add "side view, single horizon, no fisheye" / "isometric, parallel edges" |
| Characters appear when unwanted | negative prompt + "empty scene, no people, no animals" |
| Fake text/signage | negative "text, letters, signage" + regenerate (never inpaint text into plates) |
| Merged layers (no parallax) | "separate sky, distant hills, midground, foreground layers with clear gaps" |
| Style drift to photoreal | strengthen style clause + negative "photorealistic, 3d render" |

## Aspect discipline
Generate at delivery aspect (16:9 / 9:16 / 1:1 / 4:5). Cropping a 16:9 plate to 9:16
destroys composition and parallax margins — regenerate or reframe deliberately.
