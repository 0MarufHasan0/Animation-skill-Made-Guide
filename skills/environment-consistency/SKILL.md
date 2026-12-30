---
name: environment-consistency
description: Environment consistency stewardship — the consistency profile (art style, outline, palette, lighting, perspective, category identity), reuse across scenes/episodes, drift review, and the explicit-confirmation gate against silent redesigns. Use when locking a background/environment, reusing a place in later scenes, reviewing style drift, or approving a redesign. Depends on environment-design.
---

# Environment Consistency

A place is an identity too. The **consistency profile** is its contract:
art style · outline style · colour palette · lighting · perspective ·
environment identity (category). Backgrounds, plates, and generated variants
are judged against it — in every scene, every episode.

## The confirmation gate (same pattern as characters)

1. Snapshot the profile when a background/environment is locked.
2. Any edit touching profile fields → **diff by field first**, show the user
   ("changes Lighting + Palette — every scene using this place will look different").
3. **No explicit confirmation → do not apply.** The saved environment is never
   auto-redesigned by a tool, a generator prompt, or a well-meaning cleanup.
4. On confirmation: replace profile wholesale, log date/fields/reason.
5. Non-profile edits (object placement, layer visibility/order, time/weather/mood
   states, camera angle) apply freely — they are scene states, not identity.

Field table: `references/consistency-profile.md`.

## Reuse rules

- One registered background id per place-state; scenes reference it exactly.
  Need a new time/weather? That's a *state variant* of the same place —
  record it, don't fork a new identity silently.
- Generated plates for a locked place must match its profile (style, outline,
  palette, lighting, perspective) — prompt from the profile fields, then drift-review.
- New episodes inherit locks; redesigns go through the gate with episode reason logged.

## Drift review (per scene)

- [ ] Palette: sample sky/ground/hero-element colours vs locked hexes (±lighting states)
- [ ] Outline weight family consistent (no mixed thick/thin surprises)
- [ ] Lighting direction + time-of-day match the declared state
- [ ] Perspective system unchanged (horizon logic, vanishing consistency)
- [ ] Asset ids all registered; no invented props/buildings
- [ ] Layer separation intact (parallax still possible; nothing baked across layers)

Disposition: repaint/regenerate to profile (default) — or gate-confirmed re-lock with logged reason.

## References
- `references/consistency-profile.md` — fields, gate, diff format
