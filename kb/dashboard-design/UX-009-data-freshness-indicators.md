---
id: UX-009
title: Data Freshness Indicators
category: Dashboard Design
subcategory: Data Display
tags: [feedback, trust]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Data display patterns apply to any interface presenting structured information to users"
---

# UX-009 — Data Freshness Indicators

**Category:** Dashboard Design · Data Transparency
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  Revenue Dashboard                              ⟳ Last updated: 2 min ago  [↻ Refresh]    [1]  ║
║                                                                                                  ║
║  ┌─────────────────────────┐   ┌───────────────────────────────────────────────────────────┐   ║
║  │ Total Revenue           │   │ Live Orders Feed                                           │   ║
║  │  $1,284,392             │   │  ● LIVE — updates every 30s                          [2]  │   ║
║  │  ↑ 8.3%                 │   │  Order #4821  $492  ·  2s ago                             │   ║
║  │                         │   │  Order #4820  $84   ·  8s ago                             │   ║
║  │  ⚠ Data as of 4h ago [3]│   └───────────────────────────────────────────────────────────┘   ║
║  └─────────────────────────┘                                                                    ║
║                                                                                                  ║
║  [1] Global: relative time for recent, absolute for older — "2 min ago" vs "Mar 1, 2:30 PM"    ║
║  [2] Live badge: only shown when genuinely real-time; pulsing dot indicator                      ║
║  [3] Staleness warning: amber tone when data older than expected; per-widget level               ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Freshness indicator — top-right, muted; relative or absolute time depending on age
[2] Live indicator — pulsing dot + "LIVE" label; only for genuine real-time data
[3] Per-widget staleness — amber warning when widget data is older than global expectation
```

---

## Context

Dashboards displaying data that is cached, batched, or has any delay between source and display. This applies to most production dashboards — very few show truly instantaneous data for all metrics simultaneously.

## What & Why

Users make decisions based on dashboard data. When data is stale and users don't know it, they may act on outdated information. A timestamp or freshness indicator is a trust signal — it shows the system is transparent about what it knows and when it knew it. Hidden staleness erodes trust when users eventually discover it.

Transparency about data age is not a weakness — it's evidence of a trustworthy system. A dashboard that tells users "this data is 4 hours old" earns more trust than one that silently serves stale data. Users can adjust their confidence and decision-making accordingly when they have this context.

## How to Implement

1. Display "Last updated: [relative time]" in a consistent, muted location — typically top-right of dashboard or per-widget; never let users wonder when the data was fetched.
2. Use relative time for recent updates ("2 minutes ago") and absolute time for older data — "Mar 1, 2:30 PM" is more useful than "3 hours ago" when data is more than a few hours old.
3. For live data, show a pulsing indicator or "Live" badge — only if genuinely real-time; never misrepresent batched data as live.
4. When data is older than expected, shift the freshness indicator to an amber/warning tone — this signals to users that the data may not reflect current state.
5. Include a manual refresh button adjacent to the freshness indicator — give users agency to force a refresh when they need confidence in data currency.

## Sources

- Nielsen Norman Group — Trust and Credibility (nngroup.com)
- Stephen Few — Information Dashboard Design
