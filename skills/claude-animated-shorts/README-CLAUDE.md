# Claude Animated Shorts — Claude-এর জন্য Ready-Made Skill

এই folder-টাই একটা সম্পূর্ণ Claude skill: Claude Code-এ বসালেই agent
55–70 সেকেন্ডের vertical animated story short বানাতে পারবে — three.js +
Remotion দিয়ে render, শেষে synthesized sound mix সহ।

## Install (Claude Code)

1. এই `claude-animated-shorts/` folder-টা copy করুন:
   `~/.claude/skills/claude-animated-shorts/` (global) অথবা আপনার project-এর `.claude/skills/`
2. Machine-এ থাকতে হবে: Node, Remotion project (`@remotion/three` সহ), Python 3, ffmpeg।
3. **Disk সতর্কতা (গুরুত্বপূর্ণ):** Remotion প্রতিটা bundle-এর জন্য `public/` TEMP-এ copy করে (~1.3 GB করে, delete করে না)। Render-এর আগে `TEMP`/`TMP` বড় drive-এ সেট করুন, যেমন `D:/remotion-tmp` — নইলে C: drive ভরে যাবে।

## ব্যবহার

Claude Code chat-এ লিখুন:

> Use the claude-animated-shorts skill and make a short about 〈আপনার topic〉

Agent SKILL.md-এর pipeline follow করবে: facts (source সহ) → script →
voice/word timings → shot plan → stills → side-by-side QA → final 2K render
+ sound mix। Script approval-এর পর "just do it" বললেই শেষ পর্যন্ত করবে।

## ভেতরে যা আছে

| পথ | কী |
|---|---|
| `SKILL.md` | পুরো pipeline, quality gate, look values, gotchas |
| `templates/bridge/` | Proven bridge short-এর সম্পূর্ণ source (world, characters, ink, lens, grade, story/camera) |
| `templates/audio/` | Synthesized SFX, march music, ducking/loudness mix |
| `templates/scripts/` | Stills, side-by-side sheets, shot merge, frame QA |
| `references/` | STYLE_BIBLE + 7 measured reports (frames/sheets study-only, upstream repo থেকে নিতে হবে — `references/frames-INDEX.md` দেখুন) |

## License / attribution

Templates, reports ও মূল pipeline ধারণা: `mromidev/claude-animated-shorts`
(MIT — `LICENSE.txt` দেখুন)। এই pack-এ আমাদের quality-gate/sample-approval
সিস্টেম যোগ করা হয়েছে। Reference frames redistributed হয়নি।
