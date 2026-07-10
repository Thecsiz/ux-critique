---
id: UX-330
title: "Gestalt Multistability: Avoiding Ambiguous UI Elements"
category: Gestalt Principles
subcategory: Figure-Ground
tags: [figure-ground, anti-pattern, salience]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: felt
practicality_reason: "Gestalt principle relevant for specific visual compositions or advanced layout decisions"
related:
  - id: UX-331
    type: complements
---

# UX-330 — Gestalt Multistability: Avoiding Ambiguous UI Elements

**Category:** Gestalt Principles · Figure-Ground
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
MULTISTABLE PERCEPTION — the Rubin Vase problem in UI

Classic: Rubin Vase = face OR vase, never both simultaneously.

UI EQUIVALENT — ambiguous figure-ground in a card layout:

  ┌────────┐  ┌────────┐
  │░░░░░░░░│  │        │
  │░ Card ░│  │  Card  │  ← Are the dark cards figure?
  │░░░░░░░░│  │        │    Or are the light cards figure?
  └────────┘  └────────┘    Alternating creates ambiguity.

TOGGLING UI — multistability in icon design:
  [▶]  ← Play icon? Or forward icon?
  
  Used in a video player = play.
  Used in a list = navigate forward.
  Same visual, two possible meanings. Context resolves it —
  but without clear context, multistability creates hesitation.

TOGGLE BUTTON STATE AMBIGUITY:
  [MUTE]  ← Is this the current state, or the action to take?
            "Muted" or "Click to mute"?
```

---

## Context

Multistability is the perceptual phenomenon where a single image can be interpreted in multiple stable ways (Rubin Vase, Necker Cube, duck-rabbit). In UI design, multistability manifests as ambiguity — the user's brain cannot settle on a single interpretation of what an element means or what state it represents.

This is a design failure mode, not a desired effect.

---

## What & Why

Ambiguous UI elements force users to consciously evaluate what they're seeing before they can interact. This cognitive interruption is a form of friction that accumulates into distrust and error.

Most common UI multistabilities:
1. **Toggle state ambiguity** — Does the button show its current state or the action it will perform?
2. **Icon polysemy** — Same icon used for different meanings in different contexts
3. **Figure-ground ambiguity** — Elements that could plausibly be foreground or background
4. **Disabled vs. hidden** — Grayed-out elements that could be "coming soon" or "not applicable"

The test: if a user pauses, re-reads, or second-guesses their interpretation, multistability is present.

---

## How to Implement

1. **Resolve toggle state ambiguity with explicit labels:**
   - ❌ `[MUTE]` (action? or state?)
   - ✅ `[Muted — click to unmute]` or icon + clear active/inactive styling

2. **Consistent icon semantics** — Audit every icon in your product. Each icon should mean one thing. Document icon meanings in your design system and reject new uses that conflict.

3. **Figure-ground in alternating layouts** — Avoid pure alternating dark/light card grids where ground and figure are visually equivalent. Always make the interactive element more prominent than the background.

4. **Disabled state clarity** — Distinguish between "disabled temporarily" (grayed out), "not applicable" (hidden), and "coming soon" (visible but locked with lock icon). Never use the same visual treatment for different states.

5. **Test with first-time users** — Multistability is invisible to designers who know the intended interpretation. Test with users who have no prior context.

---

## Sources

- Wolfgang Köhler — Gestalt Psychology (1929) — multistability
- Nielsen Norman Group — "Toggle-Button Design" (nngroup.com)
- Don Norman — The Design of Everyday Things (forcing functions and affordances)
