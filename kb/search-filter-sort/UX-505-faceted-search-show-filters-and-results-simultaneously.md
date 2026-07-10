---
id: UX-505
title: Faceted Search — Show Filters and Results Simultaneously
category: Search, Filter & Sort
subcategory: Filter Design
tags: [filtering, search]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Search and filtering are core navigation patterns in any product with queryable content"
---

# UX-505 — Faceted Search — Show Filters and Results Simultaneously

**Category:** Search, Filter & Sort · Filter Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌───────────────────┬─────────────────────────────────┐
│ Filters           │ 47 invoices                     │
│ ─────────────     │ ─────────────────────────────── │
│ Status            │ Acme Corp    #1042  $2,400  Due  │
│ ☑ Active (32)     │ Beta LLC     #1043  $1,200  Paid │
│ ☑ Overdue (8)     │ Gamma Inc    #1044  $3,100  Due  │
│ ☐ Draft (7)       │ ...                             │
│ ─────────────     │                                 │
│ Client            │                                 │
│ 🔍 Search...      │                                 │
│ ☐ Acme Corp (12)  │                                 │
└───────────────────┴─────────────────────────────────┘
Filters and results visible simultaneously — no page refresh
```

---

## Context

When filters and results are shown simultaneously (side-by-side or stacked), users get immediate feedback on how filter changes affect the result set. This creates an efficient exploration loop: apply filter → see results → refine.

## What & Why

The pattern: filter panel (persistent, left) + results (right). Applying a filter updates results instantly without navigating to a new page.

Benefits:
- Immediate visual feedback on filter effect
- Users can see result counts as filters are applied
- No page-reload interruption between refinements
- Users learn what data is available by watching counts change

Contrast with: filter page → results page (2-step process) where users don't see the impact until they submit.

## How to Implement

1. **Persistent filter panel** — on left (or top for fewer filters); results panel on right. Show the number of matching results updating in real-time as the user types or selects filters.
2. **Live update** — results update on every filter change without explicit submit. Show the number of matching results updating in real-time as the user types or selects filters.
3. **Filter counts** — next to each option showing how many results remain. Show the number of matching results updating in real-time as the user types or selects filters.
4. **Active filter summary** — at the top of results: "Showing: Active, Overdue · Client: Acme.". Show the number of matching results updating in real-time as the user types or selects filters.
5. **"Clear all" quick action** — on the active filter summary. Show the number of matching results updating in real-time as the user types or selects filters.
6. **Collapse filter panel** — for more results space; persistent "Filters (3)" button to reopen. Use a consistent spacing scale (4px, 8px, 16px, 24px, 32px) to maintain visual rhythm.

## Sources

- Nielsen Norman Group — Faceted Search (nngroup.com)
- Baymard Institute — Filtering UX (baymard.com)
