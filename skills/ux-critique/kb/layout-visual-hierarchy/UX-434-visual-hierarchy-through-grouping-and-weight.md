---
id: UX-434
title: Visual Hierarchy Through Grouping and Weight
category: Layout & Visual Hierarchy
subcategory: Visual Hierarchy
tags: [visual-hierarchy, proximity, emphasis, typography, layout]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Visual hierarchy controls attention flow — every screen with multiple elements needs clear priority"
---

# UX-434 — Visual Hierarchy Through Grouping and Weight

**Category:** Layout & Visual Hierarchy · Visual Hierarchy
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
No hierarchy:
  Name: Acme Corp  Status: Active  Revenue: $240K  Owner: Jason

With hierarchy through grouping + weight:
  ┌────────────────────────────────────────────┐
  │  Acme Corp                    ● Active     │  ← L1: primary identity + status
  │  $240K ARR          Owner: Jason Chen      │  ← L2: key metrics
  │  San Francisco · Enterprise · 50 employees │  ← L3: supporting detail
  └────────────────────────────────────────────┘
```

---

## Context

Visual hierarchy is the arrangement of elements in order of importance, achieved through typography weight, size, color contrast, spacing, and grouping. Without hierarchy, all information competes equally — overwhelming the user and burying the most important signals.

## What & Why

Hierarchy tools and how to use them:

**Grouping**: place related items near each other; separate different groups (Proximity — UX-432).

**Weight**: bold/semibold for primary labels; regular for content; light for metadata.

**Size**: headings larger than body; body larger than caption/metadata.

**Color/contrast**: primary content in full-contrast; secondary in muted; tertiary in low-contrast.

**Position**: critical information top-left; supporting information below and right.

Together these create a **reading order** that matches the user's information needs, not just the database field order.

## How to Implement

1. **Identify information tiers** — label every data point as L1 (must-see), L2 (important), L3 (supporting). Test labels with 5 representative users — if any misinterpret the meaning, revise.
2. **L1** — bold or semibold, full contrast, largest size, first/top position. Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.
3. **L2** — regular weight, slightly smaller, full or near-full contrast. Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.
4. **L3** — regular or light weight, smaller size, reduced contrast (60–70% opacity or a lighter color). Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.
5. **Consistent treatment** — the same type of information uses the same visual treatment across all contexts. Test labels with 5 representative users — if any misinterpret the meaning, revise.
6. **Test with user tasks** — given a task ("find the overdue invoices"), can users complete it by scanning alone?.

## Sources

- Nielsen Norman Group — Visual Hierarchy (nngroup.com)
- Matthew Butterick — Practical Typography (practicaltypography.com)
