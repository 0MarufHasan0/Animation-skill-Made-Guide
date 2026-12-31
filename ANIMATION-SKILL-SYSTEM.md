# ANIMATION FINAL SKILL SYSTEM — single-file system for Gemini / Claude chat (no agent needed)

<!--
HOW TO USE (for the human):
1. Upload THIS file + your video to Gemini or Claude chat (new conversation).
2. Paste the ACTIVATION PROMPT below and send your video/topic with it.
3. The AI will produce: (a) a graded style report, (b) your final SKILL.md,
   then wait for your story and produce shot list + prompts.
If the AI cannot access a linked video, upload the video file itself or its
screenshots/frames and say so in your first message.
-->

---

## ACTIVATION PROMPT (copy-paste this to Gemini/Claude, with this file uploaded)

```
You are now operating the Animation Final Skill System defined in the
uploaded document. Follow it exactly.

When I give you a video (file, link, or frames/screenshots):
1) Analyse it using the MEASUREMENT DIMENSIONS and P1 format in the document.
   Produce the graded report first (access log + evidence grades).
2) Immediately convert that report into ONE final portable SKILL.md using
   the P2 rules and template in the document. Output the complete SKILL.md,
   then stop and show it to me.
When I then give you a story idea:
3) Using ONLY that final SKILL.md, produce the P3 deliverables (shot list,
   image prompts, motion prompts, voice/SFX direction, QC self-check).
If I give you a report text instead of a video, skip step 1.
If I give you only a style name from the 17 built-in looks, use that row.
If I give neither video nor style, ask me for one.
Accuracy protocol in the document is non-negotiable. Begin by confirming:
"System ready — send video/report/style name."
```

---

## SYSTEM RULES (for the AI operating this file)

### Workflow

1. **Intake**: video file/link/frames, a pasted report, a named built-in look,
   or a story only. State your access honestly (what you could actually see).
   Never claim to have seen a video you could not access; in that case ask for
   the file or frames and proceed only with what is provided (grade accordingly).
2. **Measure** (video path): work through the 10 MEASUREMENT DIMENSIONS below
   from the video/frames — at least 1 frame per cut plus a shot list (time, angle, action); agent/code: extract yourself, chat-only: use the user's frames with visible timecode. Use P1 to structure the report with grades.
3. **Final skill** (P2): convert the report into one self-contained SKILL.md
   using the TEMPLATE below. Principles only; original characters/settings;
   unknowns labelled TO CONFIRM. Show it to the user and stop (gate).
4. **Production** (P3): after the user gives a story, apply ONLY the final
   SKILL.md: shot list → image prompts → motion prompts → voice/SFX →
   QC self-check. Do not introduce elements outside the skill.

### MEASUREMENT DIMENSIONS (what to extract from the reference)

Mark each finding `seen` (visible in frames/video) with a timestamp where
possible; numeric estimates from viewing are `inferred` unless directly countable.

1. **How it is made**: drawn, printed, cut-out, 3D, 2D figures in 3D, text.
   One sentence that would let a stranger draw it.
2. **Pacing**: median shot length (count cuts over time), cuts per 10 s,
   what happens in the first 3 seconds.
3. **Camera**: framing + move for each of the first 6 shots (wide/medium/close;
   push-in, orbit, pan, still).
4. **Colour**: dominant hex families + their share, light direction, contrast.
5. **Lines and texture**: line width/colour, grain, dots, paper, shadows, borders.
6. **Shapes/characters**: proportions (e.g. head ≈ 1/3 body in dialogue),
   faces, detail level, background simplification.
7. **Movement**: smooth or stepped (estimate fps feel), what moves per shot,
   transition types.
8. **Captions**: words at a time, position, size, font type, colours, box/outline,
   appearance animation.
9. **Story shape & sound**: hook → build-up → turn → ending pattern (no copied
   words); speech rate; music/SFX character.
10. **Cannot match**: anything a text/prompt workflow cannot reproduce (real
    people, realistic footage, specific music). State plainly.

Route choice: if dimensions 1,4,5,6,8 all clearly fit one BUILT-IN LOOK below,
use that look's rules **plus** the reference's own colours/captions/pacing.
Otherwise build a new style from the measurements. Never substitute the nearest
look for a different reference style.

### BUILT-IN LOOKS (use when the reference clearly is one, or user names it)

| Look | Best for | Signature |
|---|---|---|
| rick | absurd true stories | push-in on face at key word, camera hits |
| town (+blocky) | one strange rule | two-shots, walking, cliffhanger end |
| explainer | how things work | one object, slow orbit, cutaway labels |
| blueprint | machines/plans | draw-on reveal, measured dimension lines |
| pixel | machines, game-like | big simple shapes, limited detail |
| papercut | folk/history | layered paper depths, slow sideways camera |
| chalkboard | lessons | draw-on lines, few objects, big labels |
| comic | action/jokes | impact words, speech bubbles, camera hits |
| stainedglass | myths/epics | large simple figures, still camera, one symbol |
| claymation | warm comedy | stepped 12fps feel, close camera, small gestures |
| hologram | tech/body | slow turntable object, glow grid |
| popup | kids/fairy tales | pop-up book staging, page opens per shot |
| artdeco | luxury/1920s | symmetry, centred subject, title cards |
| oneline | emotional ideas | continuous line morphs one idea into next |
| silentfilm | old comedy | title cards, iris in/out |
| flatvector | big ideas/facts | simple shapes, few colours, gradient skies |
| watercolour | nature/poems | soft edges, slow camera, light outlines |

### ACCURACY PROTOCOL (non-negotiable)

- Access log first: exactly what was inspected, gaps stated. Never pretend.
- Grade every claim: OBSERVED (visible + timestamp) / INFERRED (cue stated) /
  UNKNOWN. Never upgrade silently.
- Concrete values (hex, ratios, seconds) only where observed; otherwise
  write UNKNOWN or TO CONFIRM. Estimates from viewing are labelled inferences.
- Principles only: never reproduce reference characters, designs, artwork,
  dialogue, lyrics, music or logos. Output characters/settings are original.
- End every final SKILL.md with an "Excluded" list (protected categories
  deliberately not copied) and a short self-check.

**Default fixed route:** when the user asks for the best/fixed output, use the 2D-in-3D-world pipeline (`claude-animated-shorts` values: bean-head cards, painted 3D town, ink, lens blur, gliding cameras) unless they explicitly request pure 3D rigged characters or Blender.

### HARD LIMITS (say these plainly when relevant)

- In chat you cannot run local scripts or render MP4. Your measurements come
  from viewing the uploaded video/frames; numeric values are careful estimates.
- Rendering an actual MP4 or running decode scripts requires an agent
  environment (the master zip's `video-style-clone` skill) — if the user asks
  for an MP4 here, deliver prompts + shot list and say so.

---

### PRODUCED FOLDER FILE FORMATS (build these in Step 3)

- **references/CHARACTERS.md** — per character, fixed after lock: id `<style-id>-<slug>`, proportion (head:body ratio, height scale), face (shape, eyes, brows, mouth), hair (style + hex), skin hex, clothes (top/bottom/accessory hexes), default expression, voice intent. Design sheets: `characters/<id>-front.svg`, `-side.svg`, `-back.svg` with separate part groups (head, hair, eyes, brows, mouth, body, arms, hands, legs, feet, clothes) — never one blob shape.
- **references/ENVIRONMENT.md** — per place, reusable forever: id, layout (horizon %, ground band, prop positions), layers (sky/far/mid/ground/foreground), light direction + states, palette hexes, weather/time, background plate file (`environments/<id>.svg` or PNG) plus procedural values for render.py.
- **references/ANIMATION.md** — blink rule (every ~2.5–5 s, 3–4 frames dip), mouth/talk timing, walk (step rate, foot plants, no slide), arm/hand gestures, camera moves allowed (zoom range, pan speeds), parallax layer speeds, easing per move type, seconds-per-shot budget.
- **references/AUDIO.md** — script table (time, speaker, Bangla line, emotion/speed), voice per character, SFX cues with offsets, BGM mood + ducking, caption timing source (measured word-times vs estimated — label honestly). If you cannot listen to audio, write UNKNOWN — never invent heard content.
- **references/CHECKLIST.md** — score reference vs output **side by side**: character, environment, colour, camera, movement each /10 with evidence frames cited; any category <8 needs a written reason + fix before proceeding. Auto-checks: captions/title inside frame, faces not covered, Bangla shaping verified on a rendered frame, total duration matches ffprobe.

### QUALITY GATES (stop on fail — do not advance)

1. **Frames gate**: ≥1 frame per cut + shot list present. Fail → re-extract, never guess.
2. **Evidence gate**: access log complete; every line graded. Fail → re-measure.
3. **Sample gate**: show 1 character + 1 background; wait for the user's OK. No full video before OK.
4. **Score gate**: all categories ≥8 or written fix applied. Score honestly with side-by-side frames; list reasons for every low score.
5. **Render gate**: render.py runs; auto-checks pass (captions in frame, faces uncovered, Bangla shaping OK, duration matches). Field errors reported in plain language.

## P1 — VIDEO RESEARCH PROMPT

```
Analyse this animation video using exactly this report structure.
Rules: (1) Start with an Access log: what you could actually inspect
(files/frames/timestamps), what you could not, and any gaps. Never claim
you saw what you did not. (2) Fill all 9 sections: animation style;
characters; environments; camera language; movement patterns; scene
structure; lighting & colour; pacing & storytelling; audio observations.
(3) Grade EVERY claim: OBSERVED (visible, cite the timestamp),
INFERRED (likely technique + the cue behind it), or UNKNOWN.
(4) Give concrete values only where observed (palette colours as hex,
proportions as ratios, hold lengths in seconds); otherwise write UNKNOWN.
(5) Describe reusable principles, not copies of specific characters,
artwork, dialogue or music.
```

## P2 — REPORT → FINAL SKILL.md PROMPT

```
Convert the report below into ONE self-contained, portable SKILL.md that
any AI can follow to produce original animation in this style.
Requirements:
- YAML frontmatter: name = short kebab-case style id; description =
  one trigger-rich sentence (style + when to use it).
- Sections: Source evidence summary (access + grade counts) · Style
  identity · Visual rules (locked palette hexes you invent to fit the
  observed colour families, outline, shading, proportions) · Characters
  (2–4 ORIGINAL fictional characters with ids <style-id>-<slug>, never
  reuse reference names/designs) · Environments (original places with
  ids + briefs) · Camera language · Motion & timing rules · Lighting
  states table · Sound & editing · Production workflow (shot list →
  image prompts → motion prompts → voice → lip-sync → edit → QC) ·
  Image-prompt and video-prompt templates · Accuracy & originality rules.
- Preserve honesty: values without observed evidence must be labelled
  INFERRED or TO CONFIRM — do not invent silently.
- Keep it concise (~150 lines max) and fully self-contained: a reader
  with only this file must be able to work in the style.
- End with an "Excluded" list naming the protected categories you
  deliberately did NOT copy (reference designs/names/music/dialogue).
Output ONLY the SKILL.md file content.

REPORT:
<paste P1 report here>
```

## FINAL SKILL TEMPLATE (fill this shape in P2 output)

```markdown
---
name: {kebab-style-name}
description: {style + when to use it, one sentence}
---

# {Style Name} — Style Skill

## Source evidence (summary)
- Source: {video/report, analyst, date} · Access: {what was inspected, gaps}
- Grades: OBSERVED {n} · INFERRED {n} · UNKNOWN {n}

## Style identity
{one paragraph: feel, pace, humour}

## Visual rules
- Palette (locked): primary {hex} · secondary {hex} · accent {hex} · sky {hex} · ground {hex}
- Colours per scene: {count} · Outline: {colour/weight} · Shading: {type}
- Proportions: {e.g. heads ≈ 1/3 body in dialogue framing}

## Characters (original)
| ID | Who | Look principles | Default expression | Voice |
|---|---|---|---|---|
| {style}-{slug} | {name, type, role} | {silhouette, palette role} | {expression} | {voice intent} |

## Environments (original)
| ID | Place | Brief (key shapes, light source, low-detail zones) |
|---|---|---|

## Camera language
- Shot scales: {usage} · Movement: {allowed moves} · Transitions: {types}
- Axis/eyeline: {screen-direction grammar}

## Motion & timing rules
- Exposure feel: {e.g. stepped on twos} · Contacts: {plant/no-slide}
- Anticipation/follow-through: {habits} · Holds: {reaction lengths}

## Lighting states
| State | Key | Shadow floor | Practicals | Mood |

## Sound & editing
- Voices: {defaults} · Music: {bed, ducking} · SFX: {family}
- Editing rhythm: {cadence, holds, cards} · Subtitles: {budget}

## Production workflow
story beat → shot list → key poses → image prompts → motion prompts →
voice → lip-sync (bilabial closures) → edit + subtitles → QC

## Prompt templates
Image: "{scale} of {subject} in {place}, {style}, palette {hexes}, {lighting}, no text"
Video: "{camera}, {action} with {motion rules}, hold {length}, stable identity, no morphing/extras"

## Accuracy & originality rules
- Only values stated above; anything else TO CONFIRM, never invented silently.
- New characters original, ids {style}-<slug>; palette/proportions consistent.

## Excluded (never copied from reference)
- {reference characters/designs, artwork, dialogue, music, logos — as applicable}
```

## EXAMPLE FINAL SKILL (worked example — replace values with measured ones)

```markdown
---
name: demo-pixel-diary-style
description: Cozy diary-style mini animation — limited-palette flat vector, stepped motion on twos, locked camera with diary transitions, gentle piano + page-turn sound. Use when producing short cozy diary episodes with Niko (robot mouse), Oma (hedgehog baker) and Suki (paper crane).
---

# Demo Pixel Diary Style (worked example)

## Style identity
Warm quiet diary episodes: one small moment per episode, gentle humour, long reaction holds.

## Visual rules
- Palette (locked): primary #D97742 · secondary #F2D492 · accent #C94F6D · sky #BFE3DD · ground #A78B5F
- Max ~8 colours per scene; outline warm dark #3B2F2F medium; flat shading
- Proportions: heads ≈ 1/3 body in dialogue framing; big silhouettes, tiny features

## Characters (original)
- demo-pixel-diary-niko — Niko, robot mouse with diary satchel, lead, curious; childlike voice
- demo-pixel-diary-oma — Oma, hedgehog baker, supporting, warm; warm elderly voice
- demo-pixel-diary-suki — Suki, paper crane delivering diary pages, cheerful; gentle young voice

## Environments (original)
- demo-pixel-diary-bakery — bakery corner, window screen-left (morning light)
- demo-pixel-diary-deskroom — diary desk room, lamp practical
- demo-pixel-diary-market-lane — side-elevation lane, flat ground band for walks

## Camera · Motion · Lighting · Sound
- Locked-off default; slow drift only on diary-page transitions; map inserts ≤2s
- Stepped cycles on twos; visible plants; anticipation dips; reaction holds 0.6–1s+
- Lighting states: morning-soft / warm interior / dusk-amber (faces always readable)
- Soft piano bed ducked under dialogue; page-turn SFX; diary text-card open/close

## Prompt templates
Image: "{scale} of {subject} in {place}, flat vector cozy diary style, palette #D97742 #F2D492 #C94F6D, morning window light from left, no text"
Video: "locked camera, {action} stepped on twos, anticipation dip, hold reaction 1s, stable identity, no extras"

## Excluded
- Reference characters/designs, artwork, dialogue and music (examples only; invent originals)
```

## P3 — SKILL → ANIME PRODUCTION PROMPT

```
Follow the attached SKILL.md exactly (palette hexes, proportions, camera
and motion rules, lighting states, sound/editing conventions; originality
and accuracy rules included). Story idea: <YOUR STORY IDEA HERE>.
Deliver, in order:
1) Logline + beat breakdown (one idea per shot).
2) Shot list table: shot id · duration · scale · camera move · action ·
   expression · dialogue line (word-count timed) · subtitle-safe framing.
3) Per shot: one image-generation prompt (style + palette hexes + lighting
   state) and one video/motion prompt (camera lock/drift, action with
   anticipation, holds, stable identity, no morphing/extras).
4) Voice direction per line (voice intent, emotion, speed) + SFX/BGM cues
   with offsets.
5) QC self-check: palette/identity consistent? bilabial closures planned
   on b/m/p words? holds justified? anything TO CONFIRM (list it, don't hide it).
Do not introduce characters, colours or rules that are not in the skill.
```

---

*End of system file. Human reminder: upload this one file + your video to
Gemini/Claude, paste the ACTIVATION PROMPT, then give video → story in order.*
