---
id: UX-002
title: Card Component Anatomy for Dashboard KPIs
category: Dashboard Design
subcategory: Dashboard Components
tags: [kpi, cards, metrics, dashboard, density]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Dashboard component patterns are essential for any analytics, monitoring, or metrics interface"
---

# UX-002 — Card Component Anatomy for Dashboard KPIs

**Category:** Dashboard Design · Component Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  ┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────┐  ┌────────────────┐ ║
║  │ Total Revenue    [1]│  │ Active Users         │  │ Conversion Rate     │  │ Avg Order Val  │ ║
║  │                     │  │                      │  │                     │  │                │ ║
║  │  $1,284,392    [2]  │  │  48,291              │  │  3.47%              │  │  $84.20        │ ║
║  │  ↑ $98K (+8.3%)[3] │  │  ↓ −2.1%             │  │  ↑ +0.4%            │  │  ↑ +$3.10      │ ║
║  │  vs last month      │  │  vs last month       │  │  vs last month      │  │  vs last month │ ║
║  │  ─────────────      │  │  ─────────────       │  │  ─────────────      │  │  ───────────── │ ║
║  │  ▁▂▃▄▅▄▆▇█    [4] │  │  █▇▆▅▄▅▃▂▁           │  │  ▁▂▁▃▄▅▅▆▇          │  │  ▃▄▃▄▅▅▆▆▇    │ ║
║  └─────────────────────┘  └─────────────────────┘  └─────────────────────┘  └────────────────┘ ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Metric label — small, muted text; max 3 words, else use tooltip
[2] Primary value — large, bold, monospace font for numbers
[3] Delta — colored (↑ green, ↓ red) with period label; color on delta only, not entire card
[4] Sparkline — omits axes/labels; shape only; consistent 30-day window across all cards
```

---

## Context

Displaying summary metrics in a KPI row or highlight area at the top of a dashboard. These cards are the first element users see and scan most frequently — making their anatomy a critical design decision.

## What & Why

KPI cards are the most scanned element on any dashboard. Consistent anatomy — label, value, delta, trend sparkline — reduces the cognitive work of interpreting each card. When card structure varies, users must re-learn the reading pattern for each metric.

The 4-part anatomy works because each element answers a distinct question: the label identifies *what* is being measured, the primary value shows *current state*, the delta shows *change direction*, and the sparkline shows *shape over time*. Together they provide full situational awareness in a compact, scannable form.

## How to Implement

1. Use a 4-part anatomy: metric label (small, muted) → primary value (large, bold) → delta vs. prior period → directional trend (sparkline or arrow).
2. Align all cards to a grid so values land in the same vertical position across the row — misaligned values force users to re-scan each card individually.
3. Color the delta only (not the entire card) — green/red for directional context; coloring the full card creates false severity signals.
4. Keep the label short — if it needs more than 3 words, it needs a tooltip; verbose labels break the compact form.
5. Make the card itself clickable to drill into the underlying detail — the KPI card is an entry point, not a terminal view.

## Sources

- Stephen Few — Information Dashboard Design
- Nielsen Norman Group — Data Dashboards (nngroup.com)
