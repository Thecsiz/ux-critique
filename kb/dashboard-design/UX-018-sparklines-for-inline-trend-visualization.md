---
id: UX-018
title: Sparklines for Inline Trend Visualization
category: Dashboard Design
subcategory: Data Display
tags: [data-visualization, progressive-disclosure]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Core dashboard pattern — any product with data visualization or KPI tracking needs this"
---

# UX-018 — Sparklines for Inline Trend Visualization

**Category:** Dashboard Design · Data Visualization
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  Top Accounts                                                                                    ║
║  ┌──────────────────┬──────────────┬──────────┬────────────────────────────────────────────┐   ║
║  │ Account          │ Revenue (MoM)│ Δ        │ 30-day Trend                               │   ║
║  ├──────────────────┼──────────────┼──────────┼────────────────────────────────────────────┤   ║
║  │ Acme Corp        │ $128,400     │ ↑ +12%   │ ·▁▂▃▃▄▅▅▆▇█·                        [1]  │   ║
║  │ Globex Inc       │  $84,200     │ ↓  −3%   │ ·▇▆▇▆▅▅▄▄▃▂·                             │   ║
║  │ Initech LLC      │  $72,100     │ ↑  +4%   │ ·▃▃▃▄▄▄▅▅▄▅·                             │   ║
║  │ Umbrella Co      │  $61,800     │ ↔   0%   │ ·▄▄▃▄▄▄▄▅▄▄·                             │   ║
║  └──────────────────┴──────────────┴──────────┴────────────────────────────────────────────┘   ║
║                                                                                                  ║
║  [Hover on sparkline → full 30-day chart in tooltip]                                       [2]  ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Sparkline anatomy — no axes, no labels, no gridlines; shape only; start/end dots for orientation
[2] Consistent window — all sparklines show same 30-day period for valid comparison
[3] Tooltip reveal — hover on sparkline shows full chart; sparkline is entry point, not destination
[4] Height — sized to row height; never taller than surrounding text
```

---

## Context

KPI cards, data tables, and list views where trend context adds value without requiring a full chart. Sparklines are most valuable when they appear alongside a primary value — providing directional context without demanding additional visual space.

## What & Why

Sparklines are small, data-dense trend lines embedded within text or table cells. They communicate directional trend at a glance — up, down, volatile, stable — without requiring a separate chart. This allows trend context to be embedded wherever a metric appears, not just on dedicated chart pages.

Invented by Edward Tufte, sparklines follow his principle of data density: pack the maximum information into the minimum space. A sparkline takes the same visual space as a word while conveying a full time series. Their power is in ubiquity — they can appear in every row of a table, turning a static list into a trend-aware view.

## How to Implement

1. Size sparklines to the height of the surrounding text — don't make them large enough to read individual values; the shape is the information.
2. Omit axes, labels, and gridlines entirely — adding these elements converts a sparkline into a micro-chart, which defeats the purpose; the shape communicates, not the values.
3. Mark the start and end points with small dots for orientation — these anchor points help users understand the time direction without axes.
4. Use a consistent time window across all sparklines on the same dashboard — comparing sparklines with different windows is misleading and should never happen.
5. On hover, reveal a full-size chart in a tooltip — the sparkline is the entry point, not the destination; always provide a path to precise values.

## Sources

- Edward Tufte — Beautiful Evidence
- Stephen Few — Show Me the Numbers
