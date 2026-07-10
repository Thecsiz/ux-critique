---
id: UX-507
title: Filter Panel Persistence and Active Filter Badges
category: Search, Filter & Sort
subcategory: Filter Design
tags: [navigation, filtering, rewards, feedback]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Search and filtering are core navigation patterns in any product with queryable content"
---

# UX-507 — Filter Panel Persistence and Active Filter Badges

**Category:** Search, Filter & Sort · Filter Design
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Active filter badges (above results):
  ┌──────────────────────────────────────────────────┐
  │  Showing: [Status: Overdue ✕] [Client: Acme ✕]  │
  │           [Clear all]                 47 results │
  ├──────────────────────────────────────────────────┤
  │  [result rows...]                                │
  └──────────────────────────────────────────────────┘

Filter panel toggle:
  [Filters ▾ (2)]  ← shows count of active filters
```

---

## Context

Users who apply multiple filters need to see their current filter state at all times — even after the filter panel is collapsed. Active filter badges serve this purpose: they summarize the applied filters persistently in the results view and allow individual filter removal.

## What & Why

Active filter badges solve two problems:
1. **Visibility**: user can always see what filters are applied without opening the filter panel
2. **Easy removal**: click the X on a badge to remove that specific filter without going back to the panel

Without active filter badges:
- Users forget which filters are applied (especially after closing the panel)
- Removing one filter requires reopening the panel and finding the right toggle
- Users who arrive via a filtered link can't tell the view is filtered

Filter state should also be in the URL (UX-381) for shareability and back-button support.

## How to Implement

1. **Active filter badges area** — just above the results, showing each active filter as a removable tag. Show the number of matching results updating in real-time as the user types or selects filters.
2. **Badge format** — "Category: Value ✕" — shows filter dimension + value + remove button. Show the number of matching results updating in real-time as the user types or selects filters.
3. **"Clear all"** — link/button clears all active filters at once. Show the number of matching results updating in real-time as the user types or selects filters.
4. **Filter button badge count** — "Filters (2)" shows how many filters are active even when panel is collapsed. Show the number of matching results updating in real-time as the user types or selects filters.
5. **Persist filter state** — in URL query parameters. Show the number of matching results updating in real-time as the user types or selects filters.
6. **Per-filter remove** — X on each badge removes only that filter, keeping others intact. Show the number of matching results updating in real-time as the user types or selects filters.

## Sources

- Nielsen Norman Group — Faceted Filtering (nngroup.com)
- Baymard Institute — Filtering UX (baymard.com)
