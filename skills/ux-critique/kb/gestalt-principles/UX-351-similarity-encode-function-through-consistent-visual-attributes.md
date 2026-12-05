---
id: UX-351
title: "Similarity: Encode Function Through Consistent Visual Attributes"
category: Gestalt Principles
subcategory: Similarity
tags: [similarity, affordance, design-tokens, design-systems]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: mixed
practicality_reason: "Visual similarity signals category membership in every list, grid, or repeated-element layout"
related:
  - id: UX-117
    type: complements
  - id: UX-348
    type: contradicts
  - id: UX-332
    type: contradicts
---

# UX-351 — Similarity: Encode Function Through Consistent Visual Attributes

**Category:** Gestalt Principles · Similarity
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ FUNCTION ENCODED VIA SIMILARITY — visual attributes carry semantic meaning                │
│                                                                                           │
│ NAVIGATION items: [all same blue underlined style]                                        │
│   › Home  › Products  › About  › Contact                                                  │
│   ↑ Similarity signals: all links to other pages                                          │
│                                                                                           │
│ DATA LABELS: [all same small gray caps style]                                             │
│   REVENUE  USERS  CONVERSION                                                              │
│   ↑ All the same treatment = all are metric labels                                        │
│                                                                                           │
│ ACTION BUTTONS: [all same filled rounded style]                                           │
│   [Add Item]   [Save Changes]   [Export]                                                  │
│   ↑ Similarity signals: all trigger primary actions                                       │
│                                                                                           │
│ STATUS BADGES: [color-coded but same pill shape]                                          │
│   [● Active]  [● Pending]  [● Inactive]                                                   │
│   ↑ Shape similarity groups as "same type of status display"                              │
│     Color differentiates within the type.                                                 │
│                                                                                           │
│ VIOLATING THE CODE:                                                                       │
│   [Blue underlined] used for navigation AND for external links AND for email?             │
│   ← Similarity creates false equivalence. User cannot distinguish types.                  │
│   Fix: navigation = underline, external links = underline + icon ↗, email = mailto icon   │
└───────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## Context

Similarity encodes function when the same visual attributes are applied consistently to the same type of thing. This creates a visual language: users learn that "this visual treatment = this kind of thing" — and can then recognize that type of thing instantly on any screen, without reading or evaluating. This is the Gestalt basis of all design systems.

---

## What & Why

Every visual attribute used consistently becomes a Similarity encoding of function:
- **Color** → role (primary action = blue, destructive = red, success = green)
- **Shape** → component type (pill = badge, rectangle = button, circle = avatar)
- **Typography** → hierarchy (h1 = page title, label = field label, caption = supporting info)
- **Iconography** → action category (arrow = navigate, × = dismiss, ✓ = confirm)

Breaking this encoding — using the same visual attribute for different functional types — destroys the language and forces users to read and evaluate rather than recognize and act.

---

## How to Implement

1. **Map functions to visual attributes explicitly** — For each attribute (color, shape, size, weight), document what functions it encodes and what functions it must *not* encode.

2. **Color semantic map example:**
   - `--color-blue` = navigation, primary action, selected state
   - `--color-red` = error, destructive action
   - `--color-green` = success, positive delta
   - `--color-yellow/orange` = warning, caution
   - Never use these colors for decoration

3. **Enforce in code** — Hard-code the semantic color names, not raw values, into components:
```jsx
// Correct: semantic token
<Button variant="destructive">Delete</Button>

// Wrong: raw color — breaks semantic encoding
<Button style={{background: 'red'}}>Delete</Button>
```

4. **Audit for attribute collisions** — Any time the same visual attribute (e.g., underline) is used for two different functions, document it and plan a resolution.

5. **Design system governance** — New uses of encoding attributes must be reviewed against the function map. One designer's "it looks nice underlined" is another user's broken mental model.

---

## Sources

- Max Wertheimer — Gestalt similarity law
- Don Norman — The Design of Everyday Things (affordance encoding)
- Nielsen Norman Group — "Design Systems 101" (nngroup.com)
- Stephen Few — Show Me the Numbers (2004) — color encoding in data visualization
