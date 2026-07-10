---
id: UX-435
title: Visual Hierarchy — Establish a Clear Type Scale
category: Layout & Visual Hierarchy
subcategory: Typography
tags: [typography, visual-hierarchy, content-structure, design-systems]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Typography is the primary UI material — font size, weight, and spacing affect every text-bearing screen"
related:
  - id: UX-187
    type: complements
  - id: UX-496
    type: complements
  - id: UX-497
    type: complements
---

# UX-435 — Visual Hierarchy — Establish a Clear Type Scale

**Category:** Layout & Visual Hierarchy · Typography
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌─────────────────────────────────────────────────────────────────────┐
│ Type scale (base 16px):                                             │
│   Display:  32px  700  1.2 leading  — page heroes, big numbers      │
│   H1:       24px  600  1.3 leading  — page titles                   │
│   H2:       20px  600  1.4 leading  — section headings              │
│   H3:       16px  600  1.4 leading  — subsection / card titles      │
│   Body:     16px  400  1.5 leading  — primary reading text          │
│   Small:    14px  400  1.5 leading  — secondary info, labels        │
│   Caption:  12px  400  1.4 leading  — metadata, timestamps, hints   │
│   Mono:     14px  400  1.4 leading  — code, IDs, technical values   │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Context

A type scale is a defined set of text sizes, weights, and line heights that creates consistent visual hierarchy across a product. Without a scale, designers and developers make arbitrary type decisions that produce inconsistent hierarchy and visual noise.

## What & Why

A type scale does two things:
1. **Limits choices**: prevents ad-hoc sizes that add visual noise
2. **Creates hierarchy**: each level is visually distinct from the adjacent levels

The scale should have **clear contrast between levels** — using 16px and 17px as adjacent levels provides no visual hierarchy benefit. The ratio between adjacent levels should typically be 1.2×–1.33×.

Type scale is a foundational design system decision — all components are built on it.

## How to Implement

1. **Define the scale** — typically 6–8 levels. Use a modular scale ratio (1.25 or 1.333 are common). Apply this consistently across all instances in the interface to build user expectations.
2. **Assign weights** — don't rely on size alone — pair size with weight changes. Violations of this rule should be flagged in design reviews as high-priority issues.
3. **Assign line heights** — smaller text needs relatively more line height; display text needs less. Test labels with 5 representative users — if any misinterpret the meaning, revise.
4. **Map to semantic roles** — H1–H3 for headings, Body/Small/Caption for content, Mono for code. Test with at least 3 role types to verify the UI adapts correctly for each permission level.
5. **Implement as design tokens** — CSS custom properties or design system tokens (`--text-sm`, `--text-base`, etc.). Test labels with 5 representative users — if any misinterpret the meaning, revise.
6. **Only use defined sizes** — no `font-size: 15px` outside the scale. Apply this consistently across all instances in the interface to build user expectations.
7. **Check legibility** — caption/small sizes must meet WCAG contrast requirements. Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.

## Sources

- Matthew Butterick — Practical Typography (practicaltypography.com)
- Google Material Design — Type System (m3.material.io)
- Apple HIG — Typography (developer.apple.com/design)
