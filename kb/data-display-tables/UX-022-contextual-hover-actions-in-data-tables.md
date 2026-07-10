---
id: UX-022
title: Contextual Hover Actions in Data Tables
category: Data Display & Tables
subcategory: Table Interaction
tags: [affordance, progressive-disclosure, tables]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Tables appear in virtually every data-driven product — this pattern is essential"
---

# UX-022 — Contextual Hover Actions in Data Tables

**Category:** Data Display & Tables · Row Interaction
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                  ║
║  AT REST (no hover):                                                                             ║
║  ┌──────────────────┬────────────┬─────────┬───────────────────────────────────────────────┐   ║
║  │ Acme Corp        │ $128,400   │   842   │                                               │   ║
║  │ Globex Inc       │  $84,200   │   531   │                                               │   ║
║  └──────────────────┴────────────┴─────────┴───────────────────────────────────────────────┘   ║
║                                                                                                  ║
║  ON HOVER (row 1 highlighted):                                                                   ║
║  ┌──────────────────┬────────────┬─────────┬───────────────────────────────────────────────┐   ║
║  │ Acme Corp        │ $128,400   │   842   │  [✏ Edit]  [↗ View]  [⋯]              [1][2] │   ║
║  └──────────────────┴────────────┴─────────┴───────────────────────────────────────────────┘   ║
║  │ Globex Inc       │  $84,200   │   531   │                                               │   ║
║                                                                                                  ║
║  OVERFLOW MENU (⋯ expanded):                                                                    ║
║  ┌──────────────────────────────────┐                                                           ║
║  │ ↗ View details                   │                                                           ║
║  │ ✏ Edit record                    │                                                           ║
║  │ 📋 Duplicate                     │                                                           ║
║  │ 📤 Export row                    │                                                           ║
║  │ ─────────────────                │                                                           ║
║  │ 🗑 Delete          [destructive] │                                                           ║
║  └──────────────────────────────────┘                                                           ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Max 3 inline actions — additional actions in overflow (⋯) menu with text labels
[2] Full row hover target — entire row height is the hover zone, not just the action buttons
```

---

## Context

Data tables where users need to take action on individual rows (edit, delete, view, export). Applies to any CRUD-heavy table where row-level operations are common but shouldn't clutter the at-rest view.

## What & Why

Displaying action buttons for every row at all times creates visual noise that competes with the data. Revealing actions on row hover keeps the table scannable at rest while surfacing controls precisely when the user's attention is on that row. This is the table equivalent of progressive disclosure — show complexity only when it's relevant.

At-rest, a table should look like a table, not a control panel. The data itself should dominate. Actions are tools for working with data, not the data itself — they should appear on demand, not permanently compete for visual attention.

## How to Implement

1. Reveal row actions on hover using a right-aligned action zone within the row — the right edge is conventional and expected; don't put actions in unexpected locations.
2. Show a maximum of 3 actions inline; put additional actions in a "•••" overflow menu — the overflow uses text labels (not icons) for clarity.
3. Use icon buttons with tooltips for inline actions — labels only in the overflow menu; icons save space, tooltips ensure discoverability.
4. Keep the hover target the full row height, not just the action buttons — a larger target reduces miss-clicks and makes the interaction feel fluid.
5. For keyboard users: reveal action buttons when the row receives focus via Tab — hover-only actions create an accessibility gap.

## Sources

- Nielsen Norman Group — Data Tables (nngroup.com)
- Nielsen Norman Group — Icon Usability (nngroup.com)
