---
id: UX-004
title: Contextual Filtering and Date Ranges on Dashboards
category: Dashboard Design
subcategory: Filtering & Interaction
tags: [filtering, categorization, progressive-disclosure, forms]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Core dashboard pattern — any product with data visualization or KPI tracking needs this"
---

# UX-004 — Contextual Filtering and Date Ranges on Dashboards

**Category:** Dashboard Design · Filtering
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  ┌─────────────────────────────────────────────────────────────────────────────────────────┐    ║
║  │ [Today] [Last 7d] [Last 30d] [This Quarter] [Custom ▼]   Region: [All ▼]  Team: [All ▼]│[1] ║
║  │                                              Active: [Last 30d ×] [Region: West ×]      │[2] ║
║  └─────────────────────────────────────────────────────────────────────────────────────────┘    ║
║                                                                                                  ║
║  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                        ║
║  │ Revenue      │  │ Users        │  │ Conversion   │  │ Orders       │                        ║
║  │ $892K        │  │ 31,204       │  │ 3.1%         │  │ 10,482       │                        ║
║  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘                        ║
║                                                                                                  ║
║                                               [Reset all filters]                          [3]  ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Persistent filter bar — always visible in dashboard header; presets + custom range + segment filters
[2] Active filter badges — pills showing applied filters with × to remove; no hunting through menus
[3] Reset all — accessible but not prominent; requires intentional click
```

---

## Context

Any dashboard with time-based data or multi-dimensional data that varies by segment. Filtering is what converts a static report into an analytical tool — without it, users are locked into a single view that may not match their actual question.

## What & Why

Global filters on dashboards change the context for all displayed data simultaneously. When filters are buried or require multiple steps, users stop using them — defaulting to a single static view that may not match their actual question. Accessible filtering is what transforms a report into an analytical tool.

The filter bar should be treated as a first-class UI element, not an afterthought. Its presence and usability directly determines how much analytical value the dashboard delivers. A well-designed filter bar lets users move from "this is the default view" to "this is my view" in seconds.

## How to Implement

1. Place date range and primary filters in a persistent header bar, always visible — never hide filters in a sidebar that requires a click to open.
2. Offer presets (Today, Last 7 days, Last 30 days, This quarter, Custom) — don't force date pickers for common ranges; presets eliminate cognitive overhead.
3. Show active filter state persistently — a badge or pill indicating what's applied, so users always know what context they're in.
4. Apply filters instantly on selection; don't require an "Apply" button for single-value filters — immediate feedback confirms the filter worked.
5. Include a "Reset filters" affordance that's accessible but not disruptive — easy to find, but not so prominent it invites accidental resets.

## Sources

- Nielsen Norman Group — Filters in UX (nngroup.com)
- Baymard Institute — Filtering Patterns (baymard.com)
