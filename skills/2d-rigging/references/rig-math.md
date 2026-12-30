# Rig Math Reference

## Canonical bones (id · parent · rest offset · length)
| Bone | Parent | Offset | Len |
|---|---|---|---|
| torso | — | (110,128) root | 64 |
| neck | torso | (0,−34) | 12 |
| head | neck | (0,−12) | 30 |
| eyeL/R | head | (∓13,−4) | 0 |
| browL/R | head | (∓13,−16) | 0 |
| mouth | head | (0,18) | 0 |
| upperArmL/R | torso | (∓40,10) | 36 |
| lowerArmL/R | upperArm | (0,36) | 34 |
| handL/R | lowerArm | (0,34) | 0 |
| upperLegL/R | torso | (∓17,64) | 40 |
| lowerLegL/R | upperLeg | (0,40) | 40 |
| footL/R | lowerLeg | (0,40) | 0 |

Offsets are in the character's local 220×290 design space; scale per character design.

## FK composition
```
scaled = (local.x·parentScaleX, local.y·parentScaleY)
rotated = R(parentRot) · scaled        R(θ)·(x,y) = (x·cosθ − y·sinθ, x·sinθ + y·cosθ)
worldPos = parentPos + rotated
worldRot = parentRot + localRot
worldScale = (parentScaleX·localScaleX, parentScaleY·localScaleY)
tip = worldPos + R(worldRot)·(0, len·worldScaleY)
```

## IK worked example (verified)
Root (0,0), target (0,80), L1=L2=50, bend +1:
d=80, α=acos(0.8)=36.87°, upper rotation +36.87° from vertical,
elbow = (−30, 40), lower rotation −36.87° (absolute). Mirrors with bend −1.
Target (0,100) = exact reach → straight chain, both rotations 0.

## Constraint clamping
Clamp *relative* rotations after IK conversion; if clamped value ≠ solved value,
report `constraintClamped` — the end effector will miss the exact target by design.
