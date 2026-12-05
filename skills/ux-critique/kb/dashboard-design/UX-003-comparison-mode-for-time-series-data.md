---
id: UX-003
title: Comparison Mode for Time-Series Data
category: Dashboard Design
subcategory: Data Display
tags: [filtering, data-visualization, kpi, progressive-disclosure]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Data display patterns apply to any interface presenting structured information to users"
related:
  - id: UX-011
    type: complements
---

# UX-003 — Comparison Mode for Time-Series Data

**Category:** Dashboard Design · Data Analysis
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  Revenue Trend                          Compare to: [ This Period ▼]  [Last Year] [Target]      ║
║                                                                                                  ║
║  $1.4M ─┤                                                          ·····                        ║
║         │                                              ············                             ║
║  $1.2M ─┤                           ╭─────────────────                                          ║
║         │                     ╭─────╯  ← Current (solid)                                       ║
║  $1.0M ─┤              ╭──────╯                                                                 ║
║         │       ╭──────╯         - - - - ← Prior year (dashed, lighter)                        ║
║  $0.8M ─┤───────╯                                                                               ║
║         │                                                                                        ║
║         Jan    Feb    Mar    Apr    May    Jun    Jul    Aug                                     ║
║                                                                                                  ║
║  [Tooltip on hover: Aug 15 | Current: $1.31M | Prior Year: $1.18M | ↑ $130K (+11%)]           ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Comparison control — "Compare to" dropdown: prior period, prior year, target, custom
[2] Primary series — solid line, full saturation
[3] Comparison series — dashed, lighter weight/opacity; never same visual weight as primary
[4] Tooltip — shows delta value, not just both absolutes; period labeled explicitly
```

---

## Context

When users need to evaluate performance over time or compare current vs. prior periods. Common in financial dashboards, operational reporting, sales performance, and any context where trend direction matters more than absolute values.

## What & Why

Raw values are rarely meaningful without context. "Revenue: $1.2M" is uninformative without a reference point. Comparison mode gives users the ability to overlay prior periods, benchmarks, or targets — transforming data points into signals. This aligns with how humans naturally evaluate performance: relative, not absolute.

A single time-series line answers "what happened." A comparison overlay answers "was that good or bad?" — the question users actually care about. Without comparison mode, users either do mental math from memory or switch between views to estimate the delta.

## How to Implement

1. Offer a "Compare to" control: prior period, prior year, target, or benchmark — cover the most common comparison scenarios before custom ranges.
2. Render the comparison series as a lighter/dashed line, never the same weight as the primary — visual hierarchy must distinguish current from reference.
3. Show the delta value in the tooltip, not just both absolute values — users want the computed difference, not to subtract in their head.
4. Default to the most common comparison for the context: prior period for ops dashboards, prior year for financial dashboards.
5. Allow overlay dismissal without losing the current view state — users should be able to toggle comparison on/off without resetting the date range.

## Sources

- Edward Tufte — The Visual Display of Quantitative Information
- Stephen Few — Show Me the Numbers
