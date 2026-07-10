---
id: UX-006
title: Dashboard Hover Tooltips for Contextual Detail on Demand
category: Dashboard Design
subcategory: Filtering & Interaction
tags: [tooltip, affordance, layout, progressive-disclosure, data-visualization]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Core dashboard pattern — any product with data visualization or KPI tracking needs this"
---

# UX-006 — Dashboard Hover Tooltips for Contextual Detail on Demand

**Category:** Dashboard Design · Interaction
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  Revenue by Month                                                                                ║
║                                                                    ┌──────────────────────┐     ║
║  $1.4M ─┤                                               ●          │ Aug 15, 2024     [1] │     ║
║         │                                    ╭──────────╯          │ Revenue: $1.31M      │     ║
║  $1.2M ─┤                         ╭──────────╯                     │ Users: 48,291        │     ║
║         │               ╭─────────╯                                │ Conv: 3.47%          │     ║
║  $1.0M ─┤───────────────╯                                          │ ↑ vs last month  [2] │     ║
║         │                                                          └──────────────────────┘     ║
║         Jan   Feb   Mar   Apr   May   Jun   Jul   Aug                                           ║
║                                                    ↑ hover point                                ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Tooltip position — appears above/beside hover point; flips to avoid edge clipping
[2] Multi-series tooltip — all series shown at one x-position; sized to content not fixed box
[3] Trigger — hover on desktop, tap on mobile; never requires click to open
```

---

## Context

Charts, graphs, and data visualizations that display summarized or aggregated values. Any visualization where users need to know the precise value at a specific point, not just the general trend.

## What & Why

Charts display trends and patterns — not precise values. Tooltips bridge the gap between visual encoding and precise data, enabling users to answer "what exactly is this value?" without drilling into a separate view. Progressive disclosure at the data level: the chart provides the shape, the tooltip provides the number.

Without tooltips, users have two bad options: accept imprecise visual estimates, or navigate to a data table. Tooltips eliminate this friction by making precise values available exactly where and when the user's attention is — at the data point they're examining.

## How to Implement

1. Trigger tooltips on hover (desktop) and tap (mobile) — never on click; click should navigate or select.
2. Show the exact value, the label/dimension, and the date or comparison context — give users everything they need to act on the data point.
3. Size tooltips to content — never a fixed large box for a small value; oversized tooltips obscure surrounding data.
4. Position tooltips to avoid obscuring adjacent data points; flip position at edges — tooltips that cover related data undermine their own purpose.
5. For multi-series charts, show all series values in a single tooltip at the hovered x-position — splitting tooltips per series forces users to move the mouse to compare values.

## Sources

- Nielsen Norman Group — Tooltips (nngroup.com)
- Edward Tufte — The Visual Display of Quantitative Information
