---
id: UX-117
title: Gestalt — Law of Similarity for Interactive Affordance
category: Cognitive Psychology
subcategory: Gestalt Principles
tags: [proximity, similarity, affordance, consistency]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Gestalt perceptual laws govern how every user organizes and interprets visual information"
related:
  - id: UX-351
    type: complements
  - id: UX-081
    type: complements
---

# UX-117 — Gestalt — Law of Similarity for Interactive Affordance

**Category:** Cognitive Psychology · Gestalt Principles
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT — Clickable and non-clickable items look similar
┌──────────────────────────────────────────────────────────────┐
│  Dashboard    Reports    Settings    John Smith    Help       │
│  ──────────────────────────────────────────────────────────  │
│  Overview     Analytics  Users       Billing       Logout     │
└──────────────────────────────────────────────────────────────┘
  (Which items are clickable? What groups together? Unclear.)

✓ CORRECT — Visual similarity signals function
┌──────────────────────────────────────────────────────────────┐
│  [Dashboard] [Reports] [Settings]       👤 John ▾   [?]     │
│  ──────────────────────────────────────────────────────────  │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐                        │
│  │Overview │ │Analytics│ │  Users  │                        │[1]
│  └─────────┘ └─────────┘ └─────────┘                        │
└──────────────────────────────────────────────────────────────┘
[1] Identical visual treatment → perceived as same-function group
```

---

## Context
Apply when designing navigation systems, button groups, action toolbars, form controls, and any interface with mixed interactive and non-interactive elements. Critical for establishing affordance clarity — users must instantly identify what is clickable.

## What & Why
The Law of Similarity (Wertheimer, 1923) states: **elements that share visual characteristics (shape, color, size, texture) are perceived as related or belonging to the same group.** In UI design, this principle is the foundation of interactive affordance — the visual signal that communicates "this is clickable."

The implication is bidirectional:
1. **Similar-looking elements are assumed to have the same function.** If you style two elements identically, users will expect them to behave identically.
2. **Different-looking elements are assumed to have different functions.** Visual variation signals functional variation.

Don Norman's concept of affordances (*The Design of Everyday Things*, 1988) connects directly here: affordances are not just physical properties but perceived properties. A button "affords" clicking because it looks like buttons in the user's mental model — specifically because it shares visual properties with other buttons they've clicked.

In practice, this means:
- All primary buttons across a product must share the same fill color, border-radius, and typographic treatment
- Links must be visually uniform (color + underline or bold — consistently applied)
- Clickable cards must be visually distinct from non-clickable containers
- Navigation items at the same level must look identical

Violations create what Norman calls **false affordances**: things that look clickable but aren't, or clickable things that don't look it.

## How to Implement
1. **Define the clickable visual signature.** In your design system, specify what "interactive" looks like: interactive blue/brand color, underline for inline links, filled background for buttons. Everything interactive shares these signals.
2. **Audit for false affordances.** Screenshot your UI and highlight everything that looks interactive. Compare to everything that actually is. Any mismatch is a bug.
3. **Use similarity to group function.** Actions in the same group (e.g., formatting tools, filter chips) should share shape, size, and spacing. Different action categories should be visually differentiated.
4. **Maintain the distinction across states.** Hover, active, focus, disabled states must be consistent across all instances of the same component type.
5. **Test with new users.** Ask users to point to everything they think is clickable. Non-matches reveal similarity failures.

## Sources
- Wertheimer, M. — "Laws of Organization in Perceptual Forms" (1923), in *A Source Book of Gestalt Psychology* (1938)
- Norman, D. — *The Design of Everyday Things* (1988/2013), Basic Books
- Laws of UX — "Law of Similarity" (lawsofux.com)
- Nielsen Norman Group — "Clickability Cues on the Web" (nngroup.com)
- Google Material Design — "Interaction States" (m3.material.io/foundations/interaction/states)
