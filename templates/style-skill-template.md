---
name: {kebab-style-name}
description: {One-sentence trigger description: style + use case. e.g. "Cozy diary-style mini animation — limited-palette flat vector, stepped motion, locked camera. Use when producing short episodes in this style."}
---

# {Style Name} — Style Skill

> Fill every {placeholder} from the evidence-graded reference report. Keep grades
> honest: OBSERVED values may be stated directly; INFERRED values labelled;
> UNKNOWN = write TO CONFIRM (never invent silently). Principles only —
> no copied characters, artwork, dialogue, music or logos.

## Source evidence (summary)
- Source: {video/report id, who analysed it, date}
- Access: {what could actually be inspected — frames/timestamps; gaps}
- Grades: OBSERVED {n} · INFERRED {n} · UNKNOWN {n}

## Style identity
{One paragraph: what the audience should feel episode-by-episode; pace; humour level.}

## Visual rules
- Palette (locked hexes): primary {hex} · secondary {hex} · accent {hex} · sky {hex} · ground {hex}
- Colour count per scene: {e.g. ~8 incl. background}
- Outline: {colour/weight} · Shading: {flat cel / soft / ...}
- Proportions: {e.g. heads ≈ 1/3 body in dialogue framing; silhouette readability}
- Texture/stepping: {e.g. chunky stepped shapes, held frames}

## Characters (original — invent, never copy reference designs)
| ID | Who | Look principles | Default expression | Voice |
|---|---|---|---|---|
| {channel}-{slug} | {name, species/type, role} | {proportion, silhouette, palette role} | {expression} | {voice intent} |

## Environments
| ID | Place | Brief (key shapes, light source, low-detail zones) |
|---|---|---|
| {channel}-{slug} | {place} | {brief} |

## Camera language
- Default shot scales: {wide/medium/close usage}
- Movement: {locked-off / drifts / push-ins — when each is allowed}
- Transitions: {cuts, diary cards, map inserts...}
- Axis/eyeline rules: {screen-direction grammar}

## Motion & timing rules
- Exposure feel: {on twos / ones for snaps...}
- Contacts: {feet plant, no slide}
- Anticipation/follow-through habits: {observed principles}
- Hold lengths: {reaction/punchline holds in seconds}

## Lighting states
| State | Key | Shadow floor | Practicals | Mood |
|---|---|---|---|---|
| {e.g. morning-soft} | {direction/temp} | {value} | {visible sources} | {feeling} |

## Sound & editing
- Voices: {casting defaults per role/language}
- Music: {bed instrumentation, ducking under dialogue}
- SFX family: {signature sounds}
- Editing rhythm: {cut cadence, holds, cards}
- Subtitles: {line length / reading-speed budget}

## Production workflow
1. Story beat (one idea) → 2. Shot list (scale, camera, motivation per shot)
→ 3. Key poses (extremes + anticipation) → 4. Image prompts (template below)
→ 5. Motion/video prompts → 6. Voice lines → 7. Lip-sync (check bilabial closures)
→ 8. Edit + subtitles → 9. QC (thumbnail read, palette/identity check, timing vs budget)

## Prompt templates
Image prompt: "{scale} of {subject} in {place}, {style}, outline {hex}, palette {hex list}, {lighting state}, {key shapes}, no text"
Video prompt: "{camera}, {subject action} with {motion principles}, {hold}, {transition}, stable identity, no morphing, no extra characters"

## Accuracy & originality protocol (self-check before delivery)
- [ ] Every factual style value traces to an OBSERVED/INFERRED finding (or is labelled TO CONFIRM)
- [ ] No reference names/designs/dialogue/music reproduced; characters/settings original
- [ ] Palette hexes identical everywhere used; ids namespaced {channel}-<slug>
- [ ] Proportions/camera/motion rules mutually consistent (no contradictions)
- [ ] Thumbnail test: beat readable at small size; faces readable in every lighting state
