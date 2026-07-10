---
id: UX-034
title: Smart Defaults for Sort Order
category: Data Display & Tables
subcategory: Sorting & Filtering
tags: [filtering, defaults, tables, content-priority, serial-position-effect]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Tables appear in virtually every data-driven product — this pattern is essential"
---

# UX-034 — Smart Defaults for Sort Order

**Category:** Data Display & Tables · Sorting
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌─────────────────────────────────────────────────────────────────┐
│  Task Queue — Default Sort: Priority ▼, then Date ▲            │
│                                                                 │
│  ┌──────────┬──────────────────┬───────────┬──────────────────┐ │
│  │ Priority │ Task             │ Date ▲    │ Status           │ │
│  │   ▼      │                  │           │                  │ │
│  ├──────────┼──────────────────┼───────────┼──────────────────┤ │
│  │ 🔴 High  │ Fix auth bug     │ Mar 12    │ In Progress      │ │
│  │ 🔴 High  │ Deploy hotfix    │ Mar 14    │ Pending          │ │
│  │ 🟡 Med   │ Update docs      │ Mar 10    │ Open             │ │
│  │ 🟡 Med   │ Review PR #42    │ Mar 13    │ Open             │ │
│  │ 🟢 Low   │ Refactor utils   │ Mar 08    │ Open             │ │
│  └──────────┴──────────────────┴───────────┴──────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
[1] Priority descending surfaces urgent items first
[2] Date ascending within priority shows oldest-waiting items
[3] Sort indicator (▼ ▲) visible in active column headers
```

## Context

Any table that displays data in a default, unsorted state before user interaction. The default sort order is a design decision that affects every user on every session, before they touch any controls.

## What & Why

The default sort order is the most important design decision in a table — it's what 80% of users will see without touching sort controls. The right default surfaces the most actionable data first: most recent items, highest-priority records, or items requiring attention. "Insertion order" or "alphabetical by ID" are almost never the right default.

Most users don't sort tables — they rely on the default. This means the default sort order implicitly defines what the table is *for*. A task queue sorted by creation date ascending shows the oldest tasks first — the opposite of actionable. A sorted by priority descending, then date ascending surfaces the most urgent tasks first. Default sort order is invisible design that has outsized impact.

## How to Implement

1. Ask: "What would the user most likely want to see first?" — design the default around that answer, not around technical convenience (insertion order, alphabetical ID).
2. For task queues: sort by priority descending, then date ascending (oldest high-priority first) — the most urgent, longest-waiting items at the top.
3. For activity/event tables: sort by most recent first — users want to see what just happened, not what happened a month ago.
4. For contact/entity lists: sort alphabetically by name — users expect this convention; alphabetical is appropriate when no other ordering is more meaningful.
5. Make the active sort column and direction clearly visible in the header; allow one-click reversal — users must always be able to see and change the current sort without ambiguity.

## Sources

- Nielsen Norman Group — Data Tables (nngroup.com)
- Baymard Institute — List Sorting (baymard.com)
