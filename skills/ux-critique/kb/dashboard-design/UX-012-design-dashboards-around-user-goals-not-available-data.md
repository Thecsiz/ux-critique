---
id: UX-012
title: Design Dashboards Around User Goals — Not Available Data
category: Dashboard Design
subcategory: Layout & Strategy
tags: [design-thinking, filtering, information-architecture]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: felt
practicality_reason: "Core dashboard pattern — any product with data visualization or KPI tracking needs this"
---

# UX-012 — Design Dashboards Around User Goals — Not Available Data

**Category:** Dashboard Design · Strategy
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                  ║
║  ✗ DATA-DRIVEN (show everything)      ✓ GOAL-DRIVEN (show what enables decisions)               ║
║  ────────────────────────────────     ─────────────────────────────────────────                 ║
║  ┌──────────────────────────────┐     ┌──────────────────────────────────────────────────┐     ║
║  │ [24 KPI cards ← overload]    │     │ Question: "Is the business growing this month?"  │     ║
║  │ DB queries  │ Server CPU     │     │                                                  │     ║
║  │ Cache hits  │ Error rate     │     │  Revenue vs Target    CAC trend    Churn rate    │     ║
║  │ Deploy freq │ P95 latency    │     │  ↑ $1.28M ($1.1M)   ↓ $42 (−8%)  ↑ 2.1% (↑)   │     ║
║  │ User signups│ Bounce rate    │     │                                                  │     ║
║  │ ...and 18 more widgets...    │     │  → These 3 metrics answer the question.          │     ║
║  └──────────────────────────────┘     └──────────────────────────────────────────────────┘     ║
║                                                                                                  ║
║  Process: User question → metric selection → layout    (not: data available → show all)         ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Anti-pattern — "show all available data" produces 24+ widget overload; signal lost in noise
[2] Goal-driven pattern — 3 metrics that answer the primary decision question; nothing more
[3] Design process — starts with interview ("what decision?"), ends with minimum sufficient metrics
```

---

## Context

Initial scoping of any dashboard, especially when data teams drive requirements. This is the most common failure mode in dashboard design — and the one with the most leverage to correct early in the process.

## What & Why

The most common dashboard failure mode: displaying all available data rather than the data needed to answer specific questions. This produces information overload — users can't identify signal amid noise. Goal-directed design inverts the process: start with the question the user needs to answer, then select only the data that answers it.

A dashboard is not a data warehouse — it's a decision support tool. When data availability drives the design, the result is a technically complete but practically useless display. When user decisions drive the design, every element on the screen has a clear job to do.

## How to Implement

1. Interview users with "What are you trying to decide or accomplish when you open this dashboard?" — this reveals intent, not just data preferences.
2. Map each proposed metric to a specific user question — cull anything that doesn't map clearly to a decision or action.
3. Prioritize metrics by decision frequency, not data availability — the most important metric is the one users act on most often, not the one easiest to fetch.
4. Design for the most common question first; add secondary questions as secondary views — don't try to answer everything on one screen.
5. Validate with a paper prototype: "Does this answer your question?" before any development — paper prototypes surface goal mismatches early when changes are free.

## Sources

- Stephen Few — Information Dashboard Design
- Nielsen Norman Group — User Research Methods (nngroup.com)
