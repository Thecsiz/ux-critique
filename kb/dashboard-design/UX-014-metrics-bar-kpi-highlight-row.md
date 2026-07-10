---
id: UX-014
title: Metrics Bar — KPI Highlight Row
category: Dashboard Design
subcategory: Dashboard Components
tags: [dashboard, kpi, data-visualization]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Dashboard component patterns are essential for any analytics, monitoring, or metrics interface"
---

# UX-014 — Metrics Bar — KPI Highlight Row

**Category:** Dashboard Design · Component Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  ┌────────────────────────────────────────────────────────────────────────────────────────┐     ║
║  │  Revenue          Active Users     Conversion       Orders          Avg Order Value    │ [1] ║
║  │                                                                                        │     ║
║  │  $1,284,392       48,291           3.47%            10,482          $84.20             │ [2] ║
║  │  ↑ +8.3%          ↓ −2.1%          ↑ +0.4%           ↑ +12%          ↑ +$3.10          │ [3] ║
║  │  vs last month    vs last month    vs last month    vs last month   vs last month      │     ║
║  │  ▁▂▃▄▅▄▆▇█       █▇▆▅▄▅▃▂▁        ▁▂▁▃▄▅▅▆▇        ▂▃▄▃▄▅▆▇▇       ▃▄▃▄▅▅▆▆▇         │ [4] ║
║  └────────────────────────────────────────────────────────────────────────────────────────┘     ║
║  (each card is clickable → drills into detail view)                                       [5]  ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Metrics bar — always at top; first rendered; 3–6 KPIs max
[2] Primary value — large, bold, monospace; equal sizing across all cards
[3] Delta — color + arrow icon; period label always present
[4] Sparkline — 30-day trend; omits all axes/labels; consistent window
[5] Clickable — each card links to detail view; cursor: pointer on hover
```

---

## Context

Any operational or strategic dashboard that needs to surface 3–6 key performance indicators at a glance. The metrics bar is the single highest-value component in dashboard design — it is seen first, used most, and relied on for quick status checks.

## What & Why

The metrics bar is the dashboard's subject line — it answers "how are we doing right now?" before the user reads any detail. Consistent placement at the top creates a reliable scanning pattern. Users build a mental model of the bar and detect anomalies at a glance once familiar.

The key insight: users often open a dashboard just to check the metrics bar and close it. Treating this as the primary use case — not an introduction to deeper exploration — ensures the most common interaction is optimized. Everything else on the dashboard is secondary.

## How to Implement

1. Limit to 3–6 KPIs — more than 6 reduces impact and creates scanning fatigue; fewer is better if the metrics are the right ones.
2. Use consistent card anatomy across all metrics (label, value, delta, trend) — inconsistency forces re-learning with each card.
3. Size cards equally — don't imply importance through size unless intentional; size variance should encode meaning, not fill space.
4. Make each card clickable to drill into the underlying detail view — the metrics bar is a summary entry point, not a terminal display.
5. Ensure the bar is the first element rendered on page load — prioritize this data in the API; skeleton states are acceptable, but this section must load first.

## Sources

- Stephen Few — Information Dashboard Design
- Nielsen Norman Group — Dashboard Design (nngroup.com)
