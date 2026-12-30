# Layer & Pivot Pre-Flight Checklist

## Required layers (2D)
- [ ] upperLegL/R, lowerLegL/R, footL/R (separate, pants/shin/shoe or skin tones per design)
- [ ] upperArmL/R (sleeve), lowerArmL/R (forearm), handL/R
- [ ] torso base + clothing layers aligned to root pivot
- [ ] neck (seam-covering length), head base
- [ ] hair back mass + hair front/bangs (separate for long hair)
- [ ] eyeL/eyeR (blink-capable), browL/browR, nose, ears, mouth (separate, pivot at centre)
- [ ] accessories each rig-safe and separately layered

## Pivot marks (draw on model sheet, verify in file)
- [ ] Shoulder pivots at torso top sides · elbow at sleeve end · wrist at hand base
- [ ] Hip pivots at torso bottom · knee mid-thigh-to-shin · ankle above foot
- [ ] Head pivot at skull base · mouth pivot at mouth centre · eye pivots at eye centres

## Parent map (canonical 20-bone tree)
```
torso
├─ neck ─ head ─ eyeL · eyeR · browL · browR · mouth
├─ upperArmL ─ lowerArmL ─ handL
├─ upperArmR ─ lowerArmR ─ handR
├─ upperLegL ─ lowerLegL ─ footL
└─ upperLegR ─ lowerLegR ─ footR
```
Default rotation limits: head ±35° · neck ±20° · torso ±40° · elbows/knees ±165°
(tune per design; record deviations — limits are part of the rig contract).

## Extreme-pose paper test
Draw/pose at: arms fully up, elbows fully bent, sitting, head tilt ±limits,
mouth fully open. Reject/repaint artwork where: gaps open at joints, clothing
tears, hair intersects face incorrectly, mouth opening exceeds chin space.
