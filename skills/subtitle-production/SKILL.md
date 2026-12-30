---
name: subtitle-production
description: Subtitle production for animation — SRT/VTT authoring, dialogue timing and reading-speed budgets, speaker identification, Bengali/English line-breaking, safe margins, and burn-in considerations. Use when writing, timing, translating, or QC-ing subtitles for any production. Depends on script-and-dialogue.
---

# Subtitle Production

Subtitles are **timed text**, not transcripts pasted at the end.
They serve viewers who read faster than they hear — budget for both.

## Authoring rules

- **Mirror the spoken line**: subtitle span ≈ dialogue span (in/out within
  ~100 ms), text = the spoken words (light cleanup of stutters only if approved;
  preserve original dialogue otherwise).
- **Reading speed**: ≲20 characters/sec for adults, shorter/slower for kids.
  Long line? Split at phrase boundaries across two cues — don't shrink the font.
- **Line breaking**: balanced lines (~42 chars max per line in Latin script;
  Bengali: break at phrase/word boundaries, keep matras intact, test rendering),
  max 2 lines per cue.
- **Speakers**: label off-screen/new speakers (`NAME:`) and narrators consistently;
  italics for off-screen voice where the format supports it.
- **Safe margins**: subtitles live in the lower title-safe area; keep them clear
  of faces/gag props during dense dialogue (coordinate with camera-direction).

## Formats

- **SRT** — universal, plain timing/text; the archival master.
- **VTT** — web/player features (cue settings, speaker styling) where supported.
Generate the master once, derive formats; never hand-edit two masters apart.

## Translation (when applicable)

Translate *meaning at reading speed*, not word-for-word. Preserve jokes by
function (a pun becomes the target language's closest playable joke, logged).
Bengali↔English: keep honorifics/register consistent per character; test
conjuncts/matras render in the delivery font (missing glyphs = failed QC).

## QC

- [ ] Every spoken line has a cue; every cue has a speaker/line source.
- [ ] Spans inside their shots; no negative/overlapping cues.
- [ ] Reading-speed spot checks on the densest 10% of cues.
- [ ] Burn-in (if used) verified visually: font legible, BN shaping correct,
      margins respected — burn-in is irreversible, sidecar is preferred when unsure.

## References
- `references/formats-and-timing.md` — SRT/VTT skeletons + budgets
