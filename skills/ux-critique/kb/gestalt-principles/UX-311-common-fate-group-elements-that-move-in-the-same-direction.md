---
id: UX-311
title: "Common Fate: Group Elements That Move in the Same Direction"
category: Gestalt Principles
subcategory: Common Fate
tags: [common-fate, proximity, animation, salience]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Perceptual law that governs how every user groups and interprets visual elements on screen"
---

# UX-311 — Common Fate: Group Elements That Move in the Same Direction

**Category:** Gestalt Principles · Common Fate
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
COMMON FATE — Foundational principle demonstration

● ● ● ●    ←  All moving left
○ ○ ○ ○    ←  All stationary

Perception: Top row = one group. Bottom row = another group.
Even though ● and ○ alternate, MOTION overrides proximity and similarity.

UI APPLICATION — Tab switching:
┌────────────────────────────────┐
│  [Tab 1] [Tab 2*] [Tab 3]      │
│  ─────────────────────────     │
│  Old content ──────►           │  Old content exits RIGHT
│            ◄────── New content │  New content enters LEFT
└────────────────────────────────┘
Both old/new move left = spatial continuity conveyed

WRONG — content exits in random direction:
│  Old content ─────►            │  ← exits right
│  ▼ New content                 │  ← enters from top
  Direction mismatch breaks model
```

---

## Context

Common Fate is Max Wertheimer's observation that elements moving in the same direction and at the same rate are perceptually grouped, regardless of shape, color, or proximity. It is among the most powerful of all Gestalt grouping principles in digital interfaces because motion is pre-attentive — the visual system processes it before conscious attention kicks in.

This is the foundational principle entry — other entries (UX-308 through UX-310) address specific applications. This entry covers the principle itself and its general UI application.

---

## What & Why

Motion direction carries semantic meaning in UI:
- **Same direction = same group** — items that exit or enter together are perceived as related
- **Direction = spatial model** — left/right motion implies a spatial hierarchy (drill down = move right; back = move left)
- **Synchrony = unity** — elements animated simultaneously are perceived as a single object

Violating Common Fate — having related items move in different directions, at different times, or at different speeds — breaks the grouping and forces users to consciously re-evaluate relationships they should perceive automatically.

---

## How to Implement

1. **Establish directional conventions** — Pick a spatial model for your product (forward = right, back = left; drill-down = forward; up = higher abstraction) and apply it consistently.

2. **Match exit and entrance directions** — When navigating forward, the exiting screen should move left and the entering screen should enter from the right. Never mix directions.

3. **Group-animate related UI elements** — When a section of a page updates (e.g., after a filter), all elements in that section should animate in the same direction and duration.

4. **Override with motion preferences** — See UX-303 for `prefers-reduced-motion` handling.

5. **Document direction conventions** — Add motion direction to your design system documentation. Inconsistent conventions are the most common Common Fate violation in large products.

---

## Sources

- Max Wertheimer — "Experimentelle Studien über das Sehen von Bewegung" (1912)
- Wolfgang Köhler — Gestalt Psychology (1929)
- Material Design Motion — Transition patterns (m3.material.io)
- Nielsen Norman Group — "Spatial Models and Navigation" (nngroup.com)
