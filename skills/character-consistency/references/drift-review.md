# Drift Review Procedure

1. **Pull the locked profile** for every character appearing in the scene.
2. **Sample, don't eyeball**: measure head:body ratio on a wide shot;
   colour-pick skin/hair/outfit against locked hexes (allow ±2% for lighting states,
   zero tolerance for hue swaps).
3. **Compare accessories/costume state** against the shot list's declared state.
4. **Log per character**: pass / drift(list fields) / not-checked. Drift entries
   follow the diff format in `identity-fields.md`.
5. **Disposition**: redraw/regenerate to profile (default), or — only with explicit
   confirmation — re-lock the profile and log the story reason. Never edit the
   profile to match drift silently; that destroys the contract for past episodes.
6. **AI-assisted shots**: run this review on generated frames before compositing;
   identity drift is the most common AI failure and the cheapest to catch early.
