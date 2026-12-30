# Expression Construction Table

Params: eyeOpen = eyelid openness multiplier (1.0 neutral) · browTilt = inner-end
angle° (+ inner-up) · browLift px · mouth shape · squint 0–1 · jaw 0–1.

| Expression | EyeOpen | BrowTilt | BrowLift | Mouth | Squint | Jaw | Notes |
|---|---|---|---|---|---|---|---|
| neutral | 1.0 | 0 | 0 | flat | 0 | .05 | resting face |
| happy | .85 | −6 | +2 | smile | .15 | .15 | +blush optional |
| sad | .7 | +14 | +1 | frown | .1 | .08 | inner brows up = grief cue |
| angry | .65 | −22 | −2 | flat (pressed) | .35 | .12 | jaw clench |
| shocked | 1.25 | −10 | +5 | o | 0 | .70 | full take |
| scared | 1.2 | +18 | +4 | open (tense) | .1 | .55 | brows high+inner |
| confused | .9 | +10 (one side) | +3 (one) | flat (crooked) | .1 | .10 | asymmetry is the tell |
| laughing | .3 | −4 | +3 | grin | .3 | .60 | eyes squeeze, head bounces |
| crying | .55 | +16 | +1 | frown | .2 | .18 | +tear when at peak |
| smug | .45 | −8 | 0 | smirk | .25 | .08 | half-lidded superiority |
| disgusted | .6 | −18 | −1 | frown | .55 | .22 | nose-wrinkle squint; lip curl if design allows |

## Construction order per expression
Brows → eyelids → mouth → jaw → head/body punctuation → extras (blush/tear).
## Transition directions
- happy→shocked: brows overshoot first, jaw follows (take).
- neutral→sad: inner brow raise leads, mouth corner drop follows.
- any→laughing: eye squeeze + head bounce together; mouth opens last.
