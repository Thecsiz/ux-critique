---
id: UX-312
title: "Common Region for Dashboard KPI Containers"
category: Gestalt Principles
subcategory: Connectedness
tags: [common-region, dashboard, kpi, data-visualization]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Perceptual law that governs how every user groups and interprets visual elements on screen"
related:
  - id: UX-116
    type: implements
  - id: UX-352
    type: complements
---

# UX-312 — Common Region for Dashboard KPI Containers

**Category:** Gestalt Principles · Common Region
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
DASHBOARD KPI ROW — Common Region creates semantic grouping

┌────────────────────────────────────────────────────┐
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │ Revenue      │  │ Users        │  │ Conversion   │ │
│  │ $1.2M        │  │ 48,231       │  │ 3.4%         │ │
│  │ ↑ +12%       │  │ ↑ +8%        │  │ ↓ -0.2%      │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└────────────────────────────────────────────────────┘
  ↑ Each metric in its own card = its own Common Region
    Metric title + value + trend = perceived as one unit

WITHOUT ENCLOSURE — harder to parse
  Revenue       Users         Conversion
  $1.2M         48,231        3.4%
  ↑ +12%        ↑ +8%         ↓ -0.2%
  
  ← Values and labels blur together across metrics
```

---

## Context

Common Region (also called "enclosure") is the Gestalt principle describing how elements enclosed within a shared boundary are perceived as a group. Dashboard KPI cards are perhaps the most direct real-world application: each metric's title, value, and trend indicator are wrapped in a card, making them a semantic unit distinct from neighboring metrics.

This pattern is universal in business intelligence, analytics dashboards, and executive reporting tools.

---

## What & Why

Without card enclosure, KPI values bleed into each other. Users must parse which number belongs to which label using proximity alone — which is fragile at small spacings and unreliable when scanning quickly. The Common Region of a card container provides an explicit, unambiguous boundary.

Key benefits:
1. **Prevents cross-metric confusion** — the value "3.4%" is unambiguously linked to "Conversion" because they share a card
2. **Enables independent status signaling** — each card can carry its own color, icon, or state without creating visual noise across metrics
3. **Supports glanceable scanning** — cards can be reordered, added, or removed without breaking the perceptual structure

---

## How to Implement

1. **Consistent card dimensions** — All KPI cards in a row should be the same height. Variable heights break the row's visual rhythm and undermine enclosure clarity.

2. **Internal hierarchy** — Within each card: metric name (smallest, top), value (largest, dominant), trend/delta (medium, supporting). This sub-hierarchy reinforces the enclosure.

3. **Border vs. shadow vs. background** — Three enclosure techniques:
   - Subtle border: `1px solid rgba(0,0,0,0.1)` — clean, low contrast
   - Shadow: `box-shadow: 0 1px 3px rgba(0,0,0,0.12)` — lightweight elevation
   - Background fill: different from page background — strongest enclosure signal

4. **Avoid enclosure overload** — If every section of a dashboard uses the same card style, enclosure loses its grouping signal. Reserve heavier enclosure for primary KPI containers.

5. **Responsive handling** — On mobile, KPI cards should stack vertically and maintain their individual enclosure. Don't merge them into a single list.

---

## Sources

- Stephen Few — Information Dashboard Design (2006)
- Stephen Few — Show Me the Numbers (2004)
- Kurt Koffka — Principles of Gestalt Psychology (1935)
- Nielsen Norman Group — "Dashboard Design" (nngroup.com)
