---
id: UX-030
title: Pagination vs. Infinite Scroll — Choose by Task Type
category: Data Display & Tables
subcategory: Table Interaction
tags: [infinite-scroll, workflow, navigation, layout]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Tables appear in virtually every data-driven product — this pattern is essential"
related:
  - id: UX-031
    type: complements
---

# UX-030 — Pagination vs. Infinite Scroll — Choose by Task Type

**Category:** Data Display & Tables · Navigation
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                  ║
║  USE PAGINATION for task-based lookup:           USE INFINITE SCROLL for browsing/discovery:    ║
║  ─────────────────────────────────────           ─────────────────────────────────────────      ║
║  ┌────────────────────────────────────┐          ┌────────────────────────────────────────┐    ║
║  │  Data Table / Search Results       │          │  Social Feed / Content Stream          │    ║
║  │  ─────────────────────────────     │          │  ──────────────────────────────────    │    ║
║  │  Row 1 ─ specific record I need    │          │  Post A                                │    ║
║  │  Row 2                             │          │  Post B                                │    ║
║  │  Row 3                             │          │  Post C                                │    ║
║  │                                    │          │  (loading more...)                     │    ║
║  │  ← 1  [2]  3  4  5 →   25/page ▼ │          │                                        │    ║
║  │  Page 2 of 12 · 289 total records  │          │  Position doesn't matter here          │    ║
║  └────────────────────────────────────┘          └────────────────────────────────────────┘    ║
║                                                                                                  ║
║  Pagination enables: specific page, back navigation, export, sharing a position                  ║
║  Infinite scroll enables: effortless browsing, no interruption to flow                          ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Pagination controls — current page, total pages, items per page, jump-to-page
[2] Never use infinite scroll when position matters — tables, search results, admin lists
[3] Items per page control — 10/25/50/100 options; default to 25–50 for tables
```

---

## Context

Any list or table view with more records than can fit a single viewport. The choice between pagination and infinite scroll is one of the most consequential UX decisions for any data-heavy product.

## What & Why

Infinite scroll optimizes for browsing and discovery. Pagination optimizes for task-based lookup — finding a specific item, returning to a known position, sharing a specific page of results. Using infinite scroll for task-based tables makes it impossible to navigate to a specific record by position or share a view state.

The failure mode of infinite scroll in task contexts: a user finds a record on the "200th loaded item" and wants to share a link or return to it later. With infinite scroll, there is no position to return to — the page must be re-scrolled from the top each time. Pagination solves this by making position discrete, bookmarkable, and shareable.

## How to Implement

1. Use pagination for: data tables, search results, admin lists, any task-based lookup — anywhere position and shareability matter.
2. Use infinite scroll for: social feeds, image galleries, content streams where position doesn't matter — anywhere browsing without interruption is the goal.
3. For pagination: show current page, total pages, items per page control, and jump-to-page input — all four elements are required for full navigation control.
4. For tables: default to 25–50 rows per page; let users choose 10/25/50/100 — give users control over information density.
5. Never use infinite scroll in tables where users need to export, compare, or bookmark specific rows — these tasks require positional stability that infinite scroll cannot provide.

## Sources

- Nielsen Norman Group — Infinite Scrolling (nngroup.com)
- Baymard Institute — Pagination Best Practices (baymard.com)
