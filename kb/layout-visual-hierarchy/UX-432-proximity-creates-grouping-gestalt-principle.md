---
id: UX-432
title: Proximity Creates Grouping — Gestalt Principle
category: Layout & Visual Hierarchy
subcategory: Gestalt & Grouping
tags: [proximity, visual-hierarchy, layout]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Grouping perception drives layout comprehension across all multi-element screens"
related:
  - id: UX-345
    type: complements
---

# UX-432 — Proximity Creates Grouping — Gestalt Principle

**Category:** Layout & Visual Hierarchy · Gestalt Principles
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌───────────────────────────────────────────────────────────┐
│ ✗ Poor proximity (wrong groupings):                       │
│   Label A    Input A                                      │
│                                                           │
│                       Label B    Input B                  │
│                                                           │
│ ✓ Good proximity (correct groupings):                     │
│   Label A                                                 │
│   [Input A____________]                                   │
│                                                           │
│   Label B                                                 │
│   [Input B____________]                                   │
│                                                           │
│ Labels are closer to their inputs than to other labels.   │
│ The space between groups signals "these are separate."    │
└───────────────────────────────────────────────────────────┘
```

---

## Context

The Gestalt principle of proximity states that elements that are close together are perceived as belonging to the same group. This fundamental principle of visual perception should be the primary grouping mechanism in UI layouts — before using borders, backgrounds, or dividers.

## What & Why

Proximity is the most powerful and subtle grouping tool in design. It works because human visual perception automatically groups nearby elements before any deliberate reading occurs.

Applications:
- Form labels above their inputs (not equal distance from both)
- Action buttons near the content they act on
- Data values close to their labels
- Related navigation items grouped together
- Cards with internal elements tightly spaced, and space between cards

When proximity is wrong:
- Labels float ambiguously between two inputs
- Buttons appear disconnected from their context
- Visual groups don't match logical groups
- Users misread relationships

## How to Implement

1. **Space between groups > space within groups** — the most important rule. Aim for 3-5 items per group — this aligns with working memory capacity limits.
2. **Form labels** — 4–8px above the input; 16–24px between form groups. Test labels with 5 representative users — if any misinterpret the meaning, revise.
3. **Cards** — internal padding consistent; margin between cards 2× the internal padding. Apply this consistently across all instances in the interface to build user expectations.
4. **Action buttons** — position immediately below or beside what they act on. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
5. **Audit every layout**: draw rectangles around what a user would group — do they match the intended groups?
6. **Prefer proximity over borders** — for grouping: whitespace is cleaner than boxes. Aim for 3-5 items per group — this aligns with working memory capacity limits.

## Sources

- Laws of UX — Law of Proximity (lawsofux.com)
- Nielsen Norman Group — Gestalt Principles in UI Design (nngroup.com)
