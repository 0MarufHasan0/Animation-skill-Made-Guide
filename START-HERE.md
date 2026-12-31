# START HERE — AI Animation Skill Ecosystem (Master Pack)

You (human or agent) just unpacked an `animation-skills-*.zip` master pack. This file is
the entry point for **both** humans and agents.

## For the agent (Antigravity / Claude / Gemini CLI / OpenCode / any compatible agent)

Paste the whole `AGENT-PROMPT.md` into your agent. It will:

1. Read this file + `manifest.json` (skill ids + versions)
2. Register `skills/` using its native skill mechanism (see Install below)
3. Confirm the loaded count matches the manifest
4. Ask you for a video resource/report or a story idea, then work through the skills

## For the human

- Skills: `opencode/skills/` (OpenCode layout) and `.claude/skills/`
  (Claude-compatible layout) — same 50 skills, two folder shapes.
- No-agent chat path: upload `chat-ai/ANIMATION-SKILL-SYSTEM.md` (single file:
  activation prompt + measurement rules + P1/P2/P3 + template + example) plus
  your video to Gemini/Claude chat — no install, no unzip needed.
- **Fixed best route (default):** `claude-animated-shorts` — 2D characters in a 3D world (Remotion). Pure-3D-rigged and Blender routes are optional, only when the user asks for them.
- Claude one-zip workflow: give THIS zip to Claude with `00-CLAUDE-START.md`
  first — video in → folder skill out → script in → video render out.
- Prompts: `prompts/AI-SKILL-PROMPTS.md` — the 3-prompt chain
  (video research → final SKILL.md → anime production) for Gemini/Claude/Antigravity chats.
- Template: `templates/style-skill-template.md`.
  Worked example final skill: `examples/style-skill-demo-pixel-diary/SKILL.md`.
- Full install guide: `installation/INSTALLATION_GUIDE.md`.
  Compatibility evidence: `documentation/COMPATIBILITY.md`.
  License: `licensing/` (MIT for our own skills/docs; models/third-party NOT included).

## The one-zip workflow (zip + video → final skill → anime)

You only need **this one zip**:

1. Give this zip to Gemini / Claude / Antigravity / any agent or AI chat.
2. Paste `AGENT-PROMPT.md` (agents), or tell the AI: "Follow START-HERE.md and
   prompts/AI-SKILL-PROMPTS.md".
3. Give it your **video** (file or link) + your topic. The AI decodes/measures
   the style — executable path: `video-style-clone` skill (bundled scripts +
   render kit); chat-only path: P1 report — and produces your **final style
   SKILL.md** (P2, principles only, evidence-graded).
4. Give it your **story**. Using that final skill it produces the shot list +
   image/video prompts (P3) — or renders the short directly with the clone kit.

Everything needed is inside: 50 skills, decode/compare scripts, render kit,
prompt pack (`prompts/`, incl. `prompts/ai-pack/` P1/P2/P3 files), template +
worked example. No paid APIs; the kit's first run needs internet once (npx/fonts).

## Install (pick your agent)

| Agent | How |
|---|---|
| OpenCode (verified) | Copy `opencode/skills/*` into your project's `.opencode/skills/` (or `~/.config/opencode/skills/`), or point `opencode.jsonc` `skills` at the folder |
| Claude-compatible (structural) | Copy `.claude/skills/*` into `~/.claude/skills/` or project `.claude/skills/` |
| Antigravity / Gemini CLI / other agents | Load each `skills/<id>/SKILL.md` via the agent's native skill/instruction mechanism (project knowledge/context). If none exists, paste `AGENT-PROMPT.md` and let the agent read the SKILL.md files on demand from the unpacked folder |

## Rules baked into this pack

- Free/local-first defaults; no paid API is called unless YOU configure it.
  No models bundled; nothing auto-downloads; agents must install nothing from the internet.
- Accuracy protocol: evidence grades (OBSERVED/INFERRED/UNKNOWN), access logs,
  TO CONFIRM instead of inventing. See `prompts/AI-SKILL-PROMPTS.md`.
- Originals only: reference videos teach principles; characters/art/music/dialogue are never copied.

Version: see `manifest.json`. Before claiming any agent works, read
`documentation/COMPATIBILITY.md` — only OpenCode is live-verified; the rest is structural.
