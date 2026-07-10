---
id: UX-346
title: "Prägnanz Applied to Dashboard Information Density"
category: Gestalt Principles
subcategory: Closure & Symmetry
tags: [pragnanz, dashboard, density, data-visualization, cognitive-load]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: felt
practicality_reason: "Perceptual law that governs how every user groups and interprets visual elements on screen"
---

# UX-346 — Prägnanz Applied to Dashboard Information Density

**Category:** Gestalt Principles · Prägnanz
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
HIGH-DENSITY DASHBOARD — violates Prägnanz

┌──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┐
│K1│K2│K3│K4│K5│K6│K7│K8│K9│K10│K11│K12│  ← 12 KPI tiles
├──┴──┴──┴──┴──┴──┴──┴──┴──┴───┴───┴──┤
│[Chart 1] [Chart 2] [Chart 3] [Chart4]│  ← 4 charts
├──────────────────────────────────────┤
│[Table 1 - 20 columns, 50 rows]       │  ← Full data table
└──────────────────────────────────────┘

= Brain cannot find simplest interpretation. Everything competes.

PRÄGNANZ-OPTIMIZED DASHBOARD

┌─────────────────────────────────────────┐
│  Revenue   Users   Conversion   NPS     │ ← 4 primary KPIs only
│  $1.2M     48K     3.4%         72      │   (simplest meaningful set)
├─────────────────────────────────────────┤
│  [Primary Chart: Revenue Trend]         │ ← One hero chart
│                                         │
├─────────────────────────────────────────┤
│  [Secondary: Users] [Secondary: Conv.]  │ ← Supporting details
└─────────────────────────────────────────┘
  ← Clear hierarchy. Simplest path to insight.
```

---

## Context

Dashboards are the highest-stakes arena for Prägnanz application. The tendency to add metrics — "stakeholders want to see everything" — creates information environments where no clear simplest interpretation exists. The brain must work to find what matters. Prägnanz-optimized dashboards present the minimum information required for the user's primary decision, with additional detail available but not competing for attention.

---

## What & Why

Dashboards violate Prägnanz when:
1. Too many KPIs at equal visual weight — no primary signal
2. Charts that show the same data in different visualizations (redundancy without hierarchy)
3. Data tables at full resolution when summaries would serve the primary task
4. Secondary metrics at the same visual prominence as primary metrics

The Prägnanz hierarchy for dashboards:
1. **Hero number/KPI** — The single most important metric for this user/role
2. **Supporting KPIs** — 3–5 contextualizing metrics
3. **Primary visualization** — One chart showing the main trend
4. **Supporting visualizations** — Secondary charts in reduced visual weight
5. **Detail on demand** — Tables and full data available via drill-down, not on the primary surface

---

## How to Implement

1. **Start with one question** — What is the primary decision this dashboard supports? Design the layout to answer that question first, most prominently.

2. **Limit primary KPIs to 4–6** — Above 6 KPIs, users stop seeing individual numbers and scan for anomalies. If anomaly detection is the goal, use a sparkline grid instead.

3. **Hierarchy through scale** — Primary metric: largest font, most contrast. Supporting metrics: smaller, less contrast. Trend/delta: smallest, lowest contrast.

4. **Progressive drill-down** — Don't put full data tables on the overview dashboard. Put summary stats + a "View full report" link. This is Prägnanz applied to navigation.

5. **Audit with executive user testing** — Show a senior stakeholder the dashboard for 30 seconds, then ask: "What's the most important thing you saw?" If they can't answer clearly, Prägnanz has failed.

---

## Sources

- Stephen Few — Information Dashboard Design (2006)
- Edward Tufte — The Visual Display of Quantitative Information (2001) — data-ink ratio
- Max Wertheimer — Law of Prägnanz
- Nielsen Norman Group — "Dashboard Design" (nngroup.com)
