---
id: UX-033
title: Row-Level and Batch Actions Design in Tables
category: Data Display & Tables
subcategory: Table Interaction
tags: [bulk-actions, tables]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Tables appear in virtually every data-driven product — this pattern is essential"
related:
  - id: UX-217
    type: complements
---

# UX-033 — Row-Level and Batch Actions Design in Tables

**Category:** Data Display & Tables · Table Interaction
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                  ║
║  AT REST (no selection):                                                                         ║
║  [Search...]   [Filter ▼]   [Sort ▼]   [Export ↓]                                              ║
║  ┌──┬──────────────────┬────────────┬─────────────────────────────────────────────────────┐   ║
║  │☐ │ Name             │  Revenue   │                                                     │   ║
║  ├──┼──────────────────┼────────────┼─────────────────────────────────────────────────────┤   ║
║  │☐ │ Acme Corp        │  $128,400  │                        (hover → row actions appear) │   ║
║  │☐ │ Globex Inc       │   $84,200  │                                                     │   ║
║  └──┴──────────────────┴────────────┴─────────────────────────────────────────────────────┘   ║
║                                                                                                  ║
║  WITH SELECTION (3 rows checked):                                                                ║
║  ┌─── Batch Action Bar ──────────────────────────────────────────────────────────────────┐ [1] ║
║  │  ☑ 3 selected  [Select all 289 ▼]  [📤 Export]  [🏷 Tag]  [📋 Assign]  [🗑 Delete]   │     ║
║  └────────────────────────────────────────────────────────────────────────────────────────┘     ║
║  ┌──┬──────────────────┬────────────┬─────────────────────────────────────────────────────┐   ║
║  │☑ │ Acme Corp        │  $128,400  │  [✏]  [↗]  [⋯]                              [2]   │   ║
║  │☑ │ Globex Inc       │   $84,200  │  [✏]  [↗]  [⋯]                                   │   ║
║  │☐ │ Initech LLC      │   $72,100  │                                                    │   ║
║  └──┴──────────────────┴────────────┴─────────────────────────────────────────────────────┘   ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Batch action bar — appears above table when ≥1 rows selected; shows count + bulk actions
[2] Row actions — remain visible on hover even during selection mode
[3] "Select all" distinction — "Select all on page" vs "Select all 289 records" are separate actions
```

---

## Context

Tables where users need to take action on one or multiple records simultaneously. Applies to any CRUD-heavy table: user management, content management, order processing, data review, and similar operational contexts.

## What & Why

Two distinct action patterns serve different use cases: row-level actions (delete this record) and batch actions (delete selected, export selected). Conflating these — or providing only one — forces users into inefficient single-record workflows for bulk tasks. Clear separation of action types prevents confusion about scope.

The visual design challenge is making both patterns available without cluttering the at-rest state. The solution is progressive disclosure by interaction state: row actions appear on hover, batch actions appear when selections are made. Neither pattern is visible until the user signals their intent.

## How to Implement

1. Row-level actions: expose on row hover (icon buttons, max 3) with an overflow menu — this is the single-record operation pattern.
2. Batch actions: reveal a contextual action bar above the table when ≥1 rows are selected — the bar replaces or overlays the normal table toolbar.
3. The batch action bar replaces or overlays the table toolbar — shows count and available bulk actions; the count confirms how many records will be affected.
4. Provide "Select all on page" and "Select all N records" separately — they have very different scopes; conflating them causes accidental bulk operations.
5. Disable batch actions that don't apply to the current selection; show a tooltip explaining why — never silently fail a batch operation.

## Sources

- Nielsen Norman Group — Bulk Actions (nngroup.com)
- Google Material Design — Data Tables (material.io)
