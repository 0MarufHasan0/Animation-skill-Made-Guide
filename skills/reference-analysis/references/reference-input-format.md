# External Reference-Analysis Input Format

Reports produced by external tools/agents (Claude, Gemini, human analysts)
enter this workflow through this standardized format. **Optional input:**
the core animation workflow runs identically with no reference report at all
(original story in → production out). A report never becomes a dependency.

## Markdown variant (required headings)

```markdown
# Reference Analysis Input — <title>
## Access log
- Source: <file/url> · Access: full watch | frames only | screenshots | description
- Inspected: <timestamps/frames actually seen> · Unavailable: <list>

## Animation style          (OBSERVED/INFERRED/UNKNOWN per claim)
## Character descriptions   (proportions, face, costume language — principles, not copies)
## Environment descriptions (places, vegetation, architecture, props, depth layers)
## Camera language          (scales, movements, intensity habits, transitions)
## Movement patterns        (timing feel, cycles, squash range, acting amplitude)
## Scene structure          (beat patterns, pacing, hook/resolution habits)
## Lighting and color       (palette families, outline/shading, lighting states)
## Pacing and storytelling  (editing rhythm, holds, gag timing)
## Audio observations       (voice/music/SFX principles only — no transcripts of record)
## Evidence notes           (what was NOT determinable)
```

Rules for producers: grade every claim; cite frame/time for OBSERVED;
never quote dialogue/scripts verbatim beyond short illustrative fragments
needed as evidence; never embed protected artwork — describe principles.

## JSON variant
Validate against `reference-analysis-input.schema.json` (same folder):
top-level `title`, `accessLog[]`, and `sections` object with the nine keys
above, each an array of `{claim, grade, evidence}` objects.
Markdown reports can be converted mechanically: heading → section key.

## Consumption (by reference-analysis skill)
1. Validate structure (headings/schema) before reading prose.
2. Re-grade nothing upward: external OBSERVED stays OBSERVED only if its
   evidence is inspectable from what was provided; else treat as INFERRED.
3. Extract principles (altitude test), compare with existing skills/profiles,
   recommend updates — exactly as the skill's workflow prescribes.
