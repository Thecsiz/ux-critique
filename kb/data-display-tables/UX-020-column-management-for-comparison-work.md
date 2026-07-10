---
id: UX-020
title: Column Management for Comparison Work
category: Data Display & Tables
subcategory: Table Interaction
tags: [layout, filtering, configuration, customization, tables]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Table interaction patterns (sort, select, inline edit) apply to most data-centric products"
---

# UX-020 — Column Management for Comparison Work

**Category:** Data Display & Tables · Table Interaction
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  ┌─────────────────────────────────────────────────────────────────────────────────────────┐    ║
║  │  Name         │ Revenue    │ Orders  │ Conv  │ Margin  │        [⚙ Columns 5/14]  [1]  │   ║
║  ├─────────────────────────────────────────────────────────────────────────────────────────┤    ║
║  │  Acme Corp    │ $128,400   │  842    │ 4.1%  │  38%    │                                │   ║
║  └─────────────────────────────────────────────────────────────────────────────────────────┘    ║
║                                                                                                  ║
║  ┌─── Column Picker ──────────────────────────────────────────────────────────────────────┐    ║
║  │                                                                                         │    ║
║  │  ☑ Name (required)    ☑ Revenue      ☑ Orders       ☑ Conv Rate    ☑ Margin           │    ║
║  │  ☐ Created Date       ☐ Region       ☐ Account Mgr  ☐ MoM Change   ☐ Lifetime Val     │    ║
║  │  ☐ Last Activity      ☐ Plan Tier    ☐ ARR          ☐ NPS Score    ☐ Support Tickets   │    ║
║  │                                                                                         │    ║
║  │  Drag to reorder: [Name ⣿] [Revenue ⣿] [Orders ⣿] [Conv Rate ⣿] [Margin ⣿]          │    ║
║  │                                                                       [Apply]  [Cancel] │    ║
║  └─────────────────────────────────────────────────────────────────────────────────────────┘    ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Column badge — shows visible/total count ("5 of 14 columns") so users know full set exists
[2] Required column — primary identifier cannot be hidden; marked clearly
[3] Drag reorder — reordering available in picker or directly on headers
```

---

## Context

Data tables where users need to compare entities across multiple attributes or configure which columns are visible. Common in CRM, analytics, operations, and any domain where different users have different comparison priorities.

## What & Why

Users doing comparison work need control over which columns appear and in what order. Forcing a fixed column set means users either see irrelevant data or miss the attributes they need to compare. Column management converts a static table into an analytical tool — each user can configure the view to match their specific comparison task.

The key insight is that different users of the same table have different comparison tasks. A sales manager comparing accounts by revenue needs different columns than a customer success manager comparing by health score. A single fixed column set cannot serve both optimally.

## How to Implement

1. Add a column picker control (gear or column icon) to the table header — visible but unobtrusive; the badge showing count makes the control's purpose clear.
2. Allow column show/hide via checklist; allow drag-to-reorder within the picker or directly on headers — both operations should be available.
3. Persist column configuration per user to their profile, not just the session — configurations must survive page reloads and browser changes.
4. Define a minimum required column set that can't be hidden — usually the primary identifier (name, ID); this prevents users from creating unreadable tables.
5. Show the column count badge on the picker ("8 of 14 columns") so users know the full set is larger than what's currently visible — discovery of hidden columns must not require trial and error.

## Sources

- Nielsen Norman Group — Data Tables (nngroup.com)
- Baymard Institute — Complex Table Design (baymard.com)
