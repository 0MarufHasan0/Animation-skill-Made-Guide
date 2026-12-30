---
name: voice-production
description: Voice production for animation — casting via voice profiles (English/Bangla), provider selection with honest capability limits, emotion/speed delivery mapping, character voice assignment, and audio-asset discipline. Use when casting voices, generating dialogue/narration, or resolving which voice renders a line. Depends on script-and-dialogue; feeds lip-sync-planning.
---

# Voice Production

Voices are cast from **profiles**, rendered by **providers**, stored as
**assets**. Never blur the three: a profile is intent, a provider is a tool,
an asset is a file that must exist and be playable.

## Casting resolution order (per line)

1. Explicit profile chosen for the line/studio session.
2. The character's **assigned** default voice profile (registered on the character).
3. Language default profile (one per language) — with a warning that no
   assignment existed, prompting the user to assign one properly.

Unknown character/profile ⇒ hard error. No profile anywhere ⇒ language default
+ warning. Silent substitution of a different character's voice is forbidden.

## Provider honesty (capabilities differ — say so)

| Provider class | Emotion control | Speed | Notes |
|---|---|---|---|
| Instruction-style TTS | approximate (delivery guidance in prompt) | wide range | report support level per generation |
| Voice-clone/legacy TTS | approximate via style/stability settings | narrow clamp (≈0.7–1.2) | needs real provider voice IDs per profile |
| Local CPU TTS (Piper-class) | none native — pitch contour only in mock/demo | length-scale | language coverage depends on installed voices |
| Mock/demo | none — tone placeholder, **not speech** | measured synthetic duration | pipeline testing only, labelled everywhere |

Rules: clamp speeds to the provider's real range *and report the clamp*;
emotions are delivery guidance unless the provider natively supports them;
Bangladeshi-accent claims only when the selected voice actually provides it
(profile accent text must say "requested; provider-dependent" otherwise);
missing credentials ⇒ clear configuration error, never fake audio, never
silent switch to a paid provider.

Capability table: `references/provider-capabilities.md`.

## Asset discipline

Every rendered line becomes a stored asset: audio id, character (if any),
profile, exact text, language, emotion, provider/model, settings, format,
duration (with its source: provider-measured / generated / unknown — never
fabricated), file reference. Regeneration creates a *new* asset; the dialogue
record points at the newest take. Playback/download/delete operate on real files.

## Character voice assignment

Assigning a profile to a character (plus language/speed/emotion preferences)
is **not** an identity change — it never alters appearance. Reassign freely;
keep the previous assignment in the production log for continuity of takes.

## References
- `references/provider-capabilities.md` — per-provider honest capability matrix
