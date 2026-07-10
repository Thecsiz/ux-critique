---
id: UX-430
title: Make Important Information Visually Salient
category: Layout & Visual Hierarchy
subcategory: Visual Hierarchy
tags: [salience, visual-hierarchy, attention, emphasis, content-priority]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Visual hierarchy controls attention flow — every screen with multiple elements needs clear priority"
related:
  - id: UX-111
    type: complements
  - id: UX-109
    type: complements
  - id: UX-498
    type: complements
---

# UX-430 — Make Important Information Visually Salient

**Category:** Layout & Visual Hierarchy · Visual Hierarchy
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Flat (everything equal weight):
  Name: Acme Corp  Status: Overdue  Amount: $24,500

✓ Hierarchical (priority made visible):
  ┌──────────────────────────────────────────┐
  │  Acme Corp                               │ ← primary (large, bold)
  │  $24,500           ■ OVERDUE             │ ← secondary + alert
  │  Invoice #1042 · Due Mar 15, 2024        │ ← tertiary (small, muted)
  └──────────────────────────────────────────┘
```

---

## Context

In any interface showing multiple pieces of information, some are more important than others. If everything looks equally important, nothing is important — users must read everything to find what matters. Visual salience uses size, weight, color, and position to signal priority.

## What & Why

Visual salience is controlled through:
- **Size**: larger = more important
- **Weight**: bold > regular > light
- **Color**: higher contrast = more attention; color can signal semantic meaning
- **Position**: top-left gets more attention than bottom-right
- **Spacing**: more whitespace around an element gives it more importance
- **Isolation**: separated from surrounding content = more salient (Von Restorff effect, UX-436)

The goal: when a user glances at a record or page, **they should understand the most critical information before they've read anything**.

## How to Implement

1. **Rank information by importance** — before designing: what must the user see first?. Default to the sort order that serves the most common use case and allow user override.
2. **Establish a 3-level hierarchy** — primary (prominent), secondary (visible), tertiary (findable but not obtrusive). Apply this consistently across all instances in the interface to build user expectations.
3. **Use size contrast** — primary text 2–3× the size of tertiary. Test labels with 5 representative users — if any misinterpret the meaning, revise.
4. **Color for semantic meaning** — red = alert/overdue; green = complete; gray = tertiary. Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.
5. **Position primary info top-left** — where eyes naturally start. Apply this consistently across all instances in the interface to build user expectations.
6. **Test with the squint test** — blur your vision — what elements jump out? Are they the right ones?.

## Sources

- Nielsen Norman Group — Visual Hierarchy (nngroup.com)
- Edward Tufte — The Visual Display of Quantitative Information
