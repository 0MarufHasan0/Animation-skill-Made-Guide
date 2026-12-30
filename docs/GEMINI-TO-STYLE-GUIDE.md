# Gemini Report → Style Profile Guide

Goal: research a reference video's **style** (with Gemini), turn it into your own
channel style profile, then produce original animation in that style with any
compatible AI agent. Principles only — never copy protected characters, artwork,
music, scripts or footage.

## Step 1 — Gemini-te research (copy-paste prompt)

Upload the video to Gemini and paste this prompt:

```
Analyse this animation video using exactly this report structure.
Rules: (1) Start with an Access log: what you could actually inspect
(files/frames/timestamps), what you could not, and any gaps. Never claim
you saw what you did not. (2) Fill all 9 sections: animation style;
characters; environments; camera language; movement patterns; scene
structure; lighting & colour; pacing & storytelling; audio observations.
(3) Grade EVERY claim: OBSERVED (visible, cite the timestamp),
INFERRED (likely technique + the cue behind it), or UNKNOWN.
(4) Describe reusable principles (proportions, palette families, rhythms),
not copies of specific characters/artwork/dialogue/music.
```

## Step 2 — Report agent-ke din (copy-paste prompt)

Open this repo in your agent (OpenCode), load skills, and paste:

```
reference-analysis skill use koro. Nicher (Gemini) report ta process koro:
1) structure validate koro (access log + 9 sections + grades);
2) prottek OBSERVED finding theke reusable principle extract koro —
   protected character/art/music/script explicitly exclude koro;
3) personal/channel-profiles/<channel-id>/ te DRAFT channel profile banao
   (profile.md, visual-identity.md, characters.md, environments.md,
   sound-and-editing.md) — channel-profile-management schema onujayi;
4) sheshe originality statement dao: amra ki different/original banabo.
Profile ta DRAFT mark koro — ami approve korle lock hobe.

[REPORT PASTE KORUN EKANE]
```

## Step 3 — Approve + use

- Profile review korun; thik thakle DRAFT soriye lock korun (date shoho).
- Production-e load rule: **45 professional skills + thik ekta channel profile**.
- Nijer style chaile: profile edit korun (variant = profile state, log shoho) —
  character/palette change confirmation gate diye.
- Jekono compatible AI (OpenCode verified; Claude structural; Gemini runtime
  load untested) ei skills + profile diye kaj korte parbe.

## Demo (ei repo-te ready example)

`personal/channel-profiles/demo-pixel-diary/` — sample Gemini report
(`references/sample-gemini-report.md`, fictional demo input) theke banano demo
profile. Structure dekhe nijer ta banan. Isolation check:

```powershell
node tests/compatibility/channel-isolation-test.mjs --require
```

## Boundaries

- Video inaccessible hole Gemini access log-e likhbe; grades INFERRED/UNKNOWN
  thakbe — upgrade kora hobe na.
- Ek project = ek profile. Onno channel-er character/palette mix kora contamination.
- Profile `personal/` layer-e thake (gitignored) — apnar style private; public
  skill zip-e jay na. Core workflow report charao chole (original story only).
