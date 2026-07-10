---
id: UX-038
title: Treemap for Hierarchical Quantitative Data
category: Data Display & Tables
subcategory: Data Visualization
tags: [data-visualization, visual-hierarchy]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Relevant for complex data tables with advanced interaction or density needs"
---

# UX-038 — Treemap for Hierarchical Quantitative Data

**Category:** Data Display & Tables · Data Visualization
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  Budget Breakdown by Department → Team                                                           ║
║  ┌──────────────────────────────────────────────────────────────────────────────────────────┐   ║
║  │                                                                                          │   ║
║  │  ┌───────────────────────────────┐  ┌─────────────────────┐  ┌──────────────────────┐  │   ║
║  │  │                               │  │                     │  │                      │  │   ║
║  │  │   Engineering                 │  │   Sales             │  │   Marketing          │  │   ║
║  │  │   $4.2M                  [1]  │  │   $2.8M             │  │   $1.6M              │  │   ║
║  │  │   ┌──────────┬────────────┐   │  │  ┌──────┬─────────┐ │  │  ┌────────┬────────┐ │  │   ║
║  │  │   │ Platform │ Product    │   │  │  │ ENT  │ SMB     │ │  │  │ Brand  │ Growth │ │  │   ║
║  │  │   │ $2.1M    │ $2.1M     │   │  │  │$1.8M │ $1.0M   │ │  │  │ $0.9M  │ $0.7M  │ │  │   ║
║  │  │   └──────────┴────────────┘   │  │  └──────┴─────────┘ │  │  └────────┴────────┘ │  │   ║
║  │  └───────────────────────────────┘  └─────────────────────┘  └──────────────────────┘  │   ║
║  │                                                                                          │   ║
║  └──────────────────────────────────────────────────────────────────────────────────────────┘   ║
║  Color = performance: ■ On budget  ■ Over budget  ■ Under budget   [Click to drill down] [2]   ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Area = magnitude — larger rectangle = larger budget; parent subdivided by children proportionally
[2] Color = second dimension — performance status, not just category differentiation
[3] Drillable — click parent to explore children; treemaps work best as interactive explorers
```

---

## Context

When users need to understand proportional distribution within a hierarchy — budget breakdown, file sizes, market segments, revenue by product and region. Appropriate when both hierarchy and proportion are meaningful simultaneously.

## What & Why

Treemaps encode quantity as area within nested rectangles — each parent rectangle is subdivided by its children in proportion to their values. This allows users to see both the hierarchical structure and proportional magnitude simultaneously. Treemaps outperform pie charts for hierarchical data and bar charts for showing part-of-whole relationships across many categories.

The key strength is encoding two dimensions at once: the nesting shows hierarchy, the area shows proportion. A bar chart can only show one level of hierarchy at a time; a pie chart can only show flat proportions. Treemaps handle the intersection of both.

## How to Implement

1. Use treemaps only when hierarchy matters — if data is flat (no nesting), a bar chart is more readable and should be preferred.
2. Limit depth to 2–3 levels — deeper hierarchies produce cells too small to label or interact with meaningfully.
3. Use color for a second dimension (e.g., performance: red/green) not just for visual differentiation — if color encodes no additional information, it adds noise.
4. Add direct labels on cells large enough to contain them; use tooltips for small cells — small cells that are too narrow for labels must surface values on hover.
5. Make cells clickable to drill down into subcategories — treemaps work best as interactive explorers, not static charts; clicking a parent should zoom into its children.

## Sources

- Edward Tufte — Envisioning Information
- Ben Shneiderman — Treemap Research (cs.umd.edu)
