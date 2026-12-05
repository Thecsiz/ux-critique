---
id: UX-035
title: Sortable Columns with Clear State Indicators
category: Data Display & Tables
subcategory: Sorting & Filtering
tags: [filtering, tables, feedback, affordance]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Tables appear in virtually every data-driven product — this pattern is essential"
---

# UX-035 — Sortable Columns with Clear State Indicators

**Category:** Data Display & Tables · Sorting
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                  ║
║  DEFAULT (no sort active):              HOVER on Revenue header:    SORTED by Revenue (desc):   ║
║  ┌──────────────┬──────────┬──────┐    ┌──────────────┬──────────┐  ┌──────────────┬──────────┐║
║  │ Name         │ Revenue  │ Ord. │    │ Name         │ Revenue↕ │  │ Name         │ Revenue↓ │║
║  ├──────────────┼──────────┼──────┤    └──────────────┴──────────┘  └──────────────┴──────────┘║
║  │ Acme Corp    │ $128,400 │  842 │                                                             ║
║  │ Globex Inc   │  $84,200 │  531 │    ↕ = sortable affordance (on hover)                      ║
║  └──────────────┴──────────┴──────┘    ↓ = currently sorted descending (always visible)        ║
║                                                                                                  ║
║  CLICK SEQUENCE on a sortable column:                                                            ║
║  ┌──────────────────────────────────────────────────────────────────────────────────────────┐  ║
║  │  First click → ↑ Ascending   →   Second click → ↓ Descending   →   Third click → no sort│  ║
║  └──────────────────────────────────────────────────────────────────────────────────────────┘  ║
║                                                                                                  ║
║  UNSORTABLE column:     ACTIVE sort:            INACTIVE sortable (hover state):                 ║
║  │ Internal Notes │     │ Revenue ↓ │           │ Name  ↕ │                                     ║
║  (no sort icon ever)    (always shown)          (only on hover)                                  ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Sortable affordance ↕ — shown on hover only; not permanently on all headers (too noisy)
[2] Active sort indicator ↑/↓ — always visible when column is sorted; not just on hover
[3] Unsortable columns — no icon, ever; never show a sort icon that does nothing
```

---

## Context

Any data table with sortable columns. This applies universally — every sortable column needs both affordance (can I sort this?) and state (is it currently sorted?).

## What & Why

Users need two pieces of information: which columns can be sorted (affordance), and which column is currently sorted in which direction (state). Failing to communicate either creates confusion — users click unsortable columns expecting response, or lose track of their current sort and make incorrect comparisons.

The challenge is communicating affordance without polluting the at-rest header state. The solution: show sort icons only on hover for unsorted columns (affordance), always show the sort icon for the actively sorted column (state). This gives users what they need on demand without making every header look like a control.

## How to Implement

1. Show a sort icon (↕) on all sortable column headers on hover — not on all headers at all times; permanent icons create visual noise on tables with many sortable columns.
2. Show the active sort column's direction with a filled arrow (↑ or ↓) persistently — the active sort state must always be visible, not just on hover.
3. Cycle through: ascending → descending → no sort on repeated clicks — three states, clearly cycled; users should always be able to return to default order.
4. Only allow one active sort at a time unless multi-sort is a primary feature — multi-sort is a power feature that should not be the default; it confuses most users.
5. Reset to default sort when the user explicitly clicks a sorted column a third time — make the "return to default" behavior predictable and documented.

## Sources

- Nielsen Norman Group — Data Tables (nngroup.com)
- Google Material Design — Data Tables (material.io)
