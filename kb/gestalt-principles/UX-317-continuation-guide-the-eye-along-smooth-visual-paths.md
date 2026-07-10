---
id: UX-317
title: "Continuation: Guide the Eye Along Smooth Visual Paths"
category: Gestalt Principles
subcategory: Continuation
tags: [continuity, visual-hierarchy, layout, scanning]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: felt
practicality_reason: "Perceptual law that governs how every user groups and interprets visual elements on screen"
---

# UX-317 — Continuation: Guide the Eye Along Smooth Visual Paths

**Category:** Gestalt Principles · Continuation
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
F-PATTERN — Continuation guides scanning naturally

┌─────────────────────────────────────┐
│████████████████████████████████████ │ ← First horizontal scan
│██████████████████                   │ ← Second scan (shorter)
│████████                             │
│████                                 │
│ ↓ vertical continuation             │
└─────────────────────────────────────┘

CONTINUATION ON A LANDING PAGE — smooth visual path

  ┌────────────────────────────┐
  │  [HERO IMAGE]              │ ← Eye enters at hero
  │   Headline                 │
  │   Subhead                  │
  │   [CTA Button]  ─────────────────►──────┐
  │                            │             │
  │  Feature 1  Feature 2  Feature 3        │
  │     │                                    │
  │     ▼ grid line continues                │
  │  Testimonials                            │
  └────────────────────────────┘             ▼
                                         CTA is the
                                         destination

BROKEN PATH — jarring layout jumps
  [Hero left] ←──── then eye must jump ────► [CTA right]
                     (discontinuity = friction)
```

---

## Context

Continuation is the foundational Gestalt principle of visual flow. It describes the eye's preference for following smooth, uninterrupted paths over paths that make sharp angles or sudden direction changes. In page layout, this is the invisible architecture that determines where the eye goes next.

F-pattern and Z-pattern reading behaviors are emergent from Continuation: the eye follows horizontal lines until they end, then drops to the next horizontal — creating predictable scanning paths that designers can deliberately guide.

---

## What & Why

Without intentional Continuation design, page layouts are navigated by the user's own scanning heuristics (usually F-pattern or visual weight-chasing). With intentional Continuation, designers can:

1. **Guide the eye to the CTA** — Align content so the natural scan path terminates at or near the primary action
2. **Create reading momentum** — Smooth vertical rhythm keeps users reading instead of stopping
3. **Structure information hierarchy** — The scan path can be designed to present information in persuasion sequence (problem → solution → proof → action)

Breaks in continuation (jarring alignment jumps, orphaned elements, interrupted grid lines) cause momentary visual confusion and increase scanning backtracking.

---

## How to Implement

1. **Map your scan path** — Before designing, sketch the intended eye path through the layout. Where should the eye enter? Where should it go? Where should it end?

2. **Use aligned edges as rails** — Consistent left edges of content columns create invisible vertical "rails" the eye follows. Never break these rails without intention.

3. **Grid discipline** — Elements that align on a grid create implied lines the eye follows. Elements that break the grid create Continuation interruptions — use these intentionally as stopping points or attention anchors.

4. **Test with five-second tests** — Show the layout for 5 seconds, then ask users where they looked first, second, third. Reveals whether the Continuation path works.

5. **Watch for orphaned elements** — A floating element with no alignment to anything around it breaks every Continuation path in its vicinity.

---

## Sources

- Max Wertheimer — Gestalt continuation principle
- Nielsen Norman Group — "F-Shaped Pattern for Reading Web Content" (nngroup.com)
- Jakob Nielsen — Eyetracking Web Usability (2010)
- Don Norman — The Design of Everyday Things
