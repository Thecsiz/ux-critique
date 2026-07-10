---
id: UX-001
title: Alert and Threshold-Based Notifications
category: Dashboard Design
subcategory: Data Display
tags: [feedback, kpi, enterprise]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Core dashboard pattern — any product with data visualization or KPI tracking needs this"
---

# UX-001 — Alert and Threshold-Based Notifications

**Category:** Dashboard Design · Data Monitoring
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  Dashboard                                                          [⚠ 3 Alerts]  [⚙]  [👤]   ║
╠══════════════════════════════════════════════════════════════════════════════════════════════════╣
║                                                                                                  ║
║  ┌─────────────────────────────────────────────────────────────────────────────────────────┐    ║
║  │ ⚠  ALERT — Revenue dropped below threshold                               [View] [Dismiss]│  ║
║  │    Revenue: $892K  |  Threshold: $950K  |  −6.1% below target                           │    ║
║  └─────────────────────────────────────────────────────────────────────────────────────────┘    ║
║  ┌─────────────────────────────────────────────────────────────────────────────────────────┐    ║
║  │ ℹ  INFO — Conversion rate recovered to normal range                      [View] [Dismiss]│  ║
║  │    Conversion: 3.4%  |  Normal range: 3.0–4.0%                                          │    ║
║  └─────────────────────────────────────────────────────────────────────────────────────────┘    ║
║                                                                                                  ║
║  Alert Settings: Revenue [< $950K ▼] [🔔 On]   Conversion [< 2.5% ▼] [🔔 On]   [+ Add]       ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Alert banner — color + icon + text (never color alone); severity tier: ⚠ critical, ℹ info
[2] Threshold context — shows current value, threshold, and deviation inline
[3] Notification center route — alerts go here, not as page-blocking overlays
[4] User-configurable thresholds — per-metric, with on/off toggle
```

---

## Context

Any dashboard displaying metrics that have acceptable or unacceptable ranges — financial, operational, or health data. This applies broadly to any monitoring interface where data can fall outside expected bounds and where users need to be notified to take corrective action.

## What & Why

Users can't continuously watch dashboards. Threshold alerts shift the cognitive load from vigilance to exception handling — users trust the system to surface anomalies and focus attention only when action is needed. This matches the brain's natural shift from active monitoring to passive awareness.

Without threshold alerts, users either monitor dashboards obsessively (inefficient) or miss critical changes entirely (risky). A well-designed alert system is the difference between a passive report and an active operational tool.

## How to Implement

1. Identify the 3–5 metrics that require action when they breach a threshold — not every metric warrants alerting.
2. Let users set their own thresholds — defaults aren't universal; what's critical for one team may be normal for another.
3. Use color + icon + text together (never color alone) for alert severity — ensures accessibility for color-blind users.
4. Route alerts to a notification center, not inline banners that interrupt workflow — banners that block content create alert fatigue.
5. Include the threshold value and current value in the alert message, not just "out of range" — give users the context to act immediately.

## Sources

- Nielsen Norman Group — Notifications (nngroup.com)
- Stephen Few — Information Dashboard Design
