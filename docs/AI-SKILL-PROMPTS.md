# AI Skill Prompts — reference video → final skill → animation (Gemini / Claude / Antigravity / any AI)

Three copy-paste prompts. Chain them: **P1** researches a video (Gemini),
**P2** converts the report into one portable final SKILL.md (any AI),
**P3** produces an animation shot-by-shot from that skill (any AI).
No website or local model required — this direct path is the primary workflow.

## Accuracy protocol (applies to all three prompts)

A guarantee of literal 100% accuracy is impossible — it depends on what the
analyst could actually inspect. What these prompts enforce instead is the
maximum achievable fidelity:

- **Access log first**: exactly what was seen (files/frames/timestamps), gaps stated.
- **Every claim graded**: `OBSERVED` (visible + timestamp) · `INFERRED` (technique + cue) · `UNKNOWN`.
- **Never upgrade a grade**, never invent specifics (names, hex values, timings)
  that were not observed — mark `TO CONFIRM`.
- **Principles only**: restate findings as reusable rules; never copy protected
  characters, artwork, dialogue, music or logos. Output characters/settings original.
- **Self-check** at the end (coverage, consistency, thumbnail readability).

## P1 — Research a video (paste into Gemini with the video uploaded)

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

## P2 — Report → final portable SKILL.md (paste into Claude / Gemini / Antigravity / any AI, with the P1 report)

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

Save the result as `<style-id>/SKILL.md` (or paste it whole into any AI chat).
Worked example: `public-distribution/examples/style-skill-demo-pixel-diary/SKILL.md`.
Blank template: `templates/style-skill-template.md`.

## P3 — Produce an animation from the skill (paste into any AI, with the SKILL.md attached/pasted)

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

## Notes

- Gemini/Claude/Antigravity chats accept the SKILL.md as pasted text or an
  uploaded file — no special format needed beyond P2's output shape.
- For agent installs (OpenCode verified; Claude structural), drop the folder
  into `skills/` (repo) or `~/.claude/skills/` resp. `~/.config/opencode/skills/`.
- The website "Reference → Style" page also automates P1-report → profile
  locally (Ollama), but the 8B model is slow (>5 min); the direct prompt
  chain above is faster and model-independent.

## Executable path — `video-style-clone` skill

When you want an actual rendered MP4 (not just prompts): the master pack's
`video-style-clone` skill decodes the reference video with bundled scripts
(measured shot lengths/colours/captions), builds a 10s demo with its
HyperFrames/Three.js kit (17 built-in looks or a new style from measurements),
verifies with a side-by-side compare, adds word-timed voice, and renders the
final short (vertical, ≤60s). Limits: code-drawn detail ceiling, first run
needs internet once (npx/fonts), realistic people/AI film cannot be matched —
the skill says so at its gates instead of faking it.
