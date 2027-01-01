# Changelog — AI Animation Skill Ecosystem

Format follows Keep a Changelog loosely; versions are ecosystem semver
(see `docs/VERSIONING.md`).

## [0.7.1] — 2026-12-30
- Renderer framing fix (visual-test verified): zoom crop now keeps heads/feet inside frame with margin instead of cutting legs at the bottom; title font prefers RAQM layout when available and warns honestly when libraqm is missing (Bangla conjuncts can still show dotted placeholders in non-raqm Pillow builds).

## [0.7.0] — 2026-12-30
- New specialist skill `original-character-universe-builder` v2: reference video → locked Style DNA → part-based SVG character family (never clones) with CHARACTERS/ENVIRONMENT/ANIMATION/AUDIO/CHECKLIST lock files, sample-approval + ≥8 score gates, JSON schemas, and a runnable library validator (`scripts/validate_library.py`, synthetic-tested pass/fail).

## [0.6.2] — 2026-12-30
- Fixed best route locked as default everywhere (`00-CLAUDE-START.md`, `START-HERE.md`, chat system, Bangla PDF start page): 2D characters in a 3D world via `claude-animated-shorts` (Remotion). Pure-3D-rigged and Blender routes remain optional on explicit request.

## [0.6.1] — 2026-12-30
- YAML fix: quote `description` in `2d-rigging`, `animation-director`, `cinematic-direction` (unquoted colon+space broke strict frontmatter parsers such as OpenCode's). Verified: validator 50/50, full rescan clean.

## [0.6.0] — 2026-12-30
- Two new specialist skills: `claude-3d-animated-shorts` (rigged 3D characters in three.js with bundled engine/tools; rig/fonts via fetch-assets, ElevenLabs optional only) and `beta-version-toon-studio` (Blender 5.2 toon pipeline kit code + setup summary; binary art assets from upstream clone). Both MIT-based with attribution; includes quality gates and sample approval.

## [0.5.0] — 2026-12-30
- New specialist skill `claude-animated-shorts`: ready-made Claude skill for 55–70 s vertical cartoon story shorts (three.js in Remotion) with bundled bridge/audio/QA templates and measured STYLE_BIBLE/reports (based on MIT `mromidev/claude-animated-shorts`; study frames excluded, see skill references/frames-INDEX.md). Includes sample-approval and score quality gates.

## [0.4.2] — 2026-12-30
- `reference-video-skill` v2: per-cut frames + shot list, sample-approval gate, CHARACTERS/ENVIRONMENT/ANIMATION/AUDIO/CHECKLIST file formats, quality gates with side-by-side scoring (≥8), renderer v2 (field validation in plain language, walk/blink/hair/clothes, auto-checks for title fit, face overlap, Bangla shaping, duration). All-in-one Bangla PDF refreshed (start page, gates, schema).

## [0.4.1] — 2026-12-30
- One-zip Claude entrypoint: `00-CLAUDE-START.md` (video → folder skill → script → video contract), `bangla-cartoon-short` exemplar folder under `examples/`, and the all-in-one Bangla PDF inside the zip (`docs/`). Give Claude this one zip + a video.

## [0.4.0] — 2026-12-30
- New specialist skill `reference-video-skill`: builds a bangla-cartoon-short-style skill FOLDER (lean SKILL.md + references/STYLE.md measured bible + example.json + adapted scripts/render.py) from any reference video. Includes STYLE template, shots schema, and a generic Pillow renderer template.
- Claude kit: `claude-reference-skill-kit` zip (builder skill + exemplar folder + CLAUDE-SETUP) and Bangla PDF guide for Claude Code/chat use.

## [0.3.1] — 2026-12-30
- Chat-AI single-file system (`chat-ai/ANIMATION-SKILL-SYSTEM.md` in zip): one uploadable file for Gemini/Claude chat with NO agent needed — activation prompt + measurement dimensions + P1/P2/P3 + template + worked example + accuracy protocol. Video in → final SKILL.md out.

## [0.3.0] — 2026-12-30
- ONE-ZIP master pack: the AI prompt pack (P1/P2/P3 files) is now inside the master zip under `prompts/ai-pack/`; `START-HERE.md` documents the single-zip workflow (give zip + video to Gemini/Claude/Antigravity/any agent → final skill → story → anime).

## [0.2.0] — 2026-12-30
- New specialist skill `video-style-clone`: executable decode → measure → demo → compare → voice → final short workflow (bundled Python decode/compare scripts + HyperFrames/Three.js starter kit, 17 built-in looks + new-style builder). Owner-provided pack, merged and adapted to ecosystem conventions.
- Master pack entrypoints: `START-HERE.md` + `AGENT-PROMPT.md` (any-agent install for Antigravity/Claude/Gemini CLI/OpenCode), `prompts/` (AI-SKILL-PROMPTS + GEMINI-TO-STYLE guide), `templates/style-skill-template.md`, worked example final style skill under `examples/`.
- Reference app (not packaged): website Reference → Style page. Local 8B generation is slow (>600 s recorded); direct prompt chain remains primary.

## [0.1.0] — 2026-12-30
First packaged preview of the Professional Core (35 skills).
- Universal Core: `animation-core`, `production-workflow`, `animation-quality-control`
- Character Production: design, consistency, model sheets, facial expressions, acting, rigging preparation
- Environment Production: environment design, background illustration, architecture & props, environment consistency
- Story & Direction: story development, script & dialogue (BN/EN), scene breakdown, art direction, camera direction
- Animation Specialists: 2D vector, 2D rigging (FK/IK), frame-by-frame, motion graphics, 3D workflow, physics-based motion, hybrid production
- Reference Analysis: evidence-graded style extraction (no copying)
- Production Support: animatic, AI image/video prompting, voice production, lip-sync planning, sound & music, subtitles, post-production
- Multi-Channel: channel-profile-management (+ isolation test)
- Verified on this machine: OpenCode v2.2.6 discovery/load; FFmpeg QSV/libx264; Ollama llama3.1:8b (100% GPU Vulkan); Piper EN+BN; MongoDB persistence; whisper.cpp EN alignment. Claude-compatible layout: structural only (live load untested). ComfyUI generation: not yet verified (see docs/COMPATIBILITY.md).
