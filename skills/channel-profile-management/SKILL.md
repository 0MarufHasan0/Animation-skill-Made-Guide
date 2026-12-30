---
name: channel-profile-management
description: Multi-channel management for animation production — creating isolated channel profiles (visual identity, character library, palette, camera/lighting/sound/editing rules), loading exactly one profile per project, and running cross-channel contamination checks. Use when setting up a new channel/niche, switching channels, auditing profile isolation, or adding a channel from reference-analysis findings. Depends on production-workflow and reference-analysis.
---

# Channel Profile Management

One production = **one channel profile**. Channels never share characters,
palettes, or visual identity — isolation is what makes a channel recognizable.

## Profile schema (personal layer, per channel)

Location: `personal/channel-profiles/<channel-id>/` (gitignored, never distributed)

| File | Contents |
|---|---|
| `profile.md` | Identity: channel id, name, niche, audience, formats (aspect/resolution/fps), languages, runtime targets |
| `visual-identity.md` | Art style, outline/shading language, palette (locked hex families), lighting states, exaggeration dial, composition habits |
| `characters.md` | Roster: registered character ids (namespaced `<channel>-<slug>`), one line each (role, type, voice profile id or TBD) |
| `environments.md` | Place list with registered background ids or briefs, environment style notes |
| `sound-and-editing.md` | Voice casting defaults, music direction, SFX style, editing rhythm, subtitle conventions |
| `references/` | Research notes + reference-analysis reports that fed this profile (evidence-graded) |

## Creating a channel

1. **Intake from reference-analysis** (if seeded from references): principles only,
   evidence-graded; draft marked DRAFT until owner approves into personal layer.
2. **Identity decisions**: niche/audience first, then visual identity (style +
   palette + outline), then camera/lighting grammar, narration/editing rhythm.
3. **Character roster**: original characters only, ids namespaced to the channel
   (`<channel>-<slug>`) so cross-channel collision is structurally impossible.
4. **Lock + log**: profile v1 with date; changes after that follow the same
   diff-confirm-log discipline as character/environment consistency.

## Loading rule (enforced by production-workflow)

At project start load: animation-core + needed specialists + **exactly one**
channel profile + project instructions. If a task references another channel's
character/palette/style, stop — that's contamination, not inspiration.

## Isolation & contamination checks

- Character ids disjoint across channels (namespaces guarantee it; verify anyway).
- No cross-mentions: channel A's files must not reference channel B's characters,
  palettes, or visual rules.
- Palette hex sets disjoint; a shared hex is a flag to review, not proof of leakage.
- Automated check: `tests/compatibility/channel-isolation-test.mjs` (repo tests)
  validates structure + disjointness whenever profiles change.

## Updating a channel from references

Route through `reference-analysis`: findings → recommendation → owner-approved
profile diff (same confirmation pattern). A reference never silently rewrites
a live channel identity, and never creates a duplicate profile for a variant —
variants are profile *states* (season 2 look), logged deliberately.
