---
id: UX-477
title: "Color Coding for Scanning: Use Hue to Encode Status and Category"
category: Reading Psychology
subcategory: Visual Layout
tags: [color, feedback, scanning, accessibility]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Reading is the primary interaction mode on the web — text rendering affects every content screen"
---

# UX-477 — Color Coding for Scanning: Use Hue to Encode Status and Category

**Category:** Reading Psychology · Color & Visual Encoding
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌─────────────────────────────────────────────────────────┐
│ Status badges with color encoding:                      │
│   ● Active     (green)                                  │
│   ● Pending    (yellow/amber)                           │
│   ● Overdue    (red)                                    │
│   ● Draft      (gray)                                   │
│   ● Complete   (blue)                                   │
│                                                         │
│ Table with status column:                               │
│   Acme Corp    Invoice #1042   ● Overdue    $2,400      │
│   Beta LLC     Invoice #1043   ● Paid       $1,200      │
│   Gamma Inc    Invoice #1044   ● Draft      $3,100      │
│                                                         │
│ Scanner can identify overdue invoices by color alone.   │
└─────────────────────────────────────────────────────────┘
```

---

## Context

Color is processed pre-attentively — before deliberate reading — making it a powerful scanning aid. Using consistent color-to-meaning mappings for status and category allows users to identify patterns in data faster than reading text labels alone.

## What & Why

Pre-attentive processing: certain visual attributes are processed by the visual system in parallel (simultaneously), before conscious attention is directed. Color is one such attribute.

A user scanning a table for "Overdue" invoices can find them faster when "Overdue" is consistently red vs. when all statuses look identical except for text.

Conventions:
- **Red/orange**: error, alert, overdue, danger
- **Green**: success, active, approved, complete
- **Yellow/amber**: warning, pending, in-progress
- **Gray**: inactive, draft, disabled
- **Blue**: information, selected, in-progress (context-dependent)

## How to Implement

1. **Define a consistent color system** — for statuses across the product. Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.
2. **Never rely on color alone** — always include text label or icon (colorblind accessibility). Violations of this rule should be flagged in design reviews as high-priority issues.
3. **Color + icon + label** — = most accessible and most scannable. Test labels with 5 representative users — if any misinterpret the meaning, revise.
4. **Limit to 5–6 status colors** — more creates confusion. Validate this threshold with real usage data and adjust based on observed behavior.
5. **Apply consistently** — the same status always uses the same color throughout the product. Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.
6. **Test with colorblind simulation** — deuteranopia affects ~8% of males.

## Sources

- Nielsen Norman Group — Color in UX (nngroup.com)
- Edward Tufte — The Visual Display of Quantitative Information
