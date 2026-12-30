# Installation Guide — AI Animation Skill Ecosystem

You need: an agent that loads Agent Skills (OpenCode verified; Claude-compatible
by construction) and ~1 minute. **No API keys, no models, no app server required
to use the skills themselves.**

## Option A — OpenCode (verified path)

1. Copy (or clone) this repository.
2. Either:
   - **Use in place:** run OpenCode from the repo root — the bundled
     `opencode.jsonc` already points at `./skills`. Skills appear automatically.
   - **Install into your own project:** copy any skill directory
     (`<skill-id>/SKILL.md` + its `references/` etc.) into your project's
     `.opencode/skills/<skill-id>/`, **or** into `~/.config/opencode/skills/`
     for all projects. Directory name = skill ID; keep it kebab-case.
3. Verify: ask the agent to list skills, or mention `@animation-core` in a
   prompt and confirm it loads. `node tests/compatibility/validate-skills.mjs`
   in the repo re-checks structure offline.

## Option B — Claude-compatible agents (structural)

Copy skill directories into `~/.claude/skills/` (global) or `.claude/skills/`
(project). Same directory form (`<id>/SKILL.md`); descriptions trigger loading.
Live-verified status: see `docs/COMPATIBILITY.md` — structural conformance is
checked by the validator; live Claude load is recorded there when tested.

## Option C — From a distribution ZIP (Phase 12+)
Unzip the release; inside are `opencode/skills/`, `.claude/skills/` and a
`README.md` with per-agent steps. Point your agent's skills source at the
extracted folder — no other setup.

## Updating / uninstalling
- **Update:** replace the skill directory with the new version (each skill's
  `VERSION` file and the ecosystem `CHANGELOG.md` say what changed).
- **Uninstall:** delete the skill directory. Nothing else was installed.

## Optional local tools (only for the reference app / execution adapters)
Ollama, MongoDB, FFmpeg, Piper, whisper.cpp, ComfyUI — see `docs/TOOL_REQUIREMENTS.md`
and `docs/LOCAL-SETUP.md` in the source repo. The skills themselves never require them.
