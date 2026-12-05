---
id: UX-008
title: Dashboard Information Hierarchy
category: Dashboard Design
subcategory: Layout & Strategy
tags: [visual-hierarchy, layout, scanning, information-architecture, emphasis]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Core dashboard pattern — any product with data visualization or KPI tracking needs this"
related:
  - id: UX-013
    type: complements
  - id: UX-499
    type: complements
---

# UX-008 — Dashboard Information Hierarchy

**Category:** Dashboard Design · Layout
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  ┌── PRIMARY — KPI Metrics Bar ───────────────────────────────────────────────────────────┐ [1] ║
║  │  [Revenue $1.28M ↑8%]  [Users 48K ↓2%]  [Conv 3.4% ↑0.4%]  [Orders 10K ↑12%]        │     ║
║  └────────────────────────────────────────────────────────────────────────────────────────┘     ║
║  ┌── SECONDARY — Trend & Context ─────────────────────────────────────────────────────────┐ [2] ║
║  │  ┌───────────────────────────────────┐   ┌────────────────────────────────────────┐   │     ║
║  │  │  Revenue Trend (30 days)          │   │  Top Channels              %  of Total │   │     ║
║  │  │  ╭────────────────────────────   │   │  Organic Search            ████  42%   │   │     ║
║  │  │  │ trend line                    │   │  Paid Social               ██    18%   │   │     ║
║  │  └───────────────────────────────────┘   └────────────────────────────────────────┘   │     ║
║  └────────────────────────────────────────────────────────────────────────────────────────┘     ║
║  ┌── DETAIL — Data Table ──────────────────────────────────────────────────────────────────┐[3] ║
║  │  Customer          Revenue      Orders    Conv    Status                                 │    ║
║  │  Acme Corp         $128,400     842       4.1%    ● Active                               │    ║
║  └────────────────────────────────────────────────────────────────────────────────────────┘     ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Primary — KPI bar always at top; rendered first; answers "how are we doing?"
[2] Secondary — trend + context; spatial grouping via whitespace, not dividers
[3] Detail — table at bottom; progressive disclosure; summary → trend → detail
```

---

## Context

Laying out a dashboard with multiple data types, KPIs, charts, and tables. This applies to any complex dashboard that needs to serve users at different levels of detail-seeking.

## What & Why

Users scan dashboards in an F or Z pattern before reading anything in detail. Critical information placed in top-left and top-center zones is seen first. Tufte's data-ink ratio principle applies: every element must earn its space by supporting a decision. Decorative elements actively compete with data for attention.

The summary → trend → detail structure maps directly to how users think about dashboards: first they want to know if anything is wrong (summary), then they want to understand why (trend), then they want to act on specifics (detail). This vertical flow ensures users who only need a quick status check get it instantly, while users who need deeper investigation have a clear path.

## How to Implement

1. Map each element to a decision — if it doesn't support a specific decision, remove it; every widget must justify its presence.
2. Place primary KPIs in a metrics bar at the top — this is non-negotiable; it's the dashboard's subject line.
3. Structure vertically: summary → trend → detail (top to bottom) — this maps to increasing depth of investigation.
4. Group related metrics spatially using whitespace — avoid dividers and borders for grouping; whitespace is sufficient and cleaner.
5. Establish a clear size hierarchy: largest = most important, not just most available data; chart size should reflect information priority, not data volume.

## Sources

- Edward Tufte — The Visual Display of Quantitative Information
- Stephen Few — Show Me the Numbers
