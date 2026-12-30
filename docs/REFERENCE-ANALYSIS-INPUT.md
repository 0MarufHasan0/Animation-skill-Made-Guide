# External Reference Analysis Input — overview

External tools (Claude, Gemini, human analysts) can feed this ecosystem
**standardized reference-analysis reports**. The format is optional input:
the core workflow (original story → production) works with no report at all,
and there is deliberately **no internal video-analysis engine** — analysis
happens in whatever external agent the creator chooses.

- Canonical spec (Markdown variant): `skills/reference-analysis/references/reference-input-format.md`
- Machine-readable schema (JSON variant): `skills/reference-analysis/references/reference-analysis-input.schema.json`
- Sections: animation style · characters · environments · camera language ·
  movement patterns · scene structure · lighting & color · pacing/storytelling · audio observations
- Every claim carries an evidence grade (`observed` with frame/time citation,
  `inferred` with its cue, or `unknown`). Copyrighted characters, exact artwork,
  scripts, music and footage are never reproduced — principles only.
