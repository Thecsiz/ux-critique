---
id: UX-522
title: Cross-Page Bulk Selection
category: Workflow & Step Processes
subcategory: Bulk Operations
tags: [bulk-actions, infinite-scroll]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Workflow technique relevant for complex multi-stage processes with branching or conditional steps"
---

# UX-522 — Cross-Page Bulk Selection

**Category:** Workflow & Step Processes · Bulk Operations
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
Standard selection (page 1 of 5):
  ☑ All 50 on this page selected.

Cross-page offer:
  ╭──────────────────────────────────────────────╮
  │ 50 records selected. Select all 247 records? │
  │ [Select all 247]  [Keep page selection only]  │
  ╰──────────────────────────────────────────────╯

After selecting all 247:
  ☑ All 247 records selected.    [Clear selection]
  [Archive selected]  [Export selected]  [Assign...]
```

---

## Context

When a paginated list has more items than fit on one page, users who select all items on the visible page may intend to act on all matching records — not just the current page's 50. Cross-page bulk selection offers to extend the selection to all matching records.

## What & Why

The Gmail-style "select all" pattern:
1. User checks the header checkbox → selects all items on the current page
2. A message appears offering to select all items across all pages
3. User can accept (select all N records) or keep just the current page selection

This is critical for operations where the user's intent is dataset-level (e.g., "archive all completed records") but the UI shows a paginated view.

Without this pattern, users operating on large datasets must repeat their action across many pages — defeating the purpose of bulk actions.

## How to Implement

1. **First header checkbox click** — selects all items on current page (standard behavior). Apply this consistently across all instances in the interface to build user expectations.
2. **Show cross-page offer** — banner/notice "50 of 247 records selected. [Select all 247].". Apply this consistently across all instances in the interface to build user expectations.
3. **"Select all N"** — changes selection scope to all records matching current filters. Show the number of matching results updating in real-time as the user types or selects filters.
4. **Visual indicator** — "All 247 records selected" — different from "47 of 50 on this page.". Always pair icons with text labels for accessibility and clarity.
5. **Clear selection button** — prominent, to allow quick reset. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
6. **Action confirmation** — when acting on all-records selection, confirm with count ("This will archive 247 records"). Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).

## Sources

- Nielsen Norman Group — Bulk Actions (nngroup.com)
- Gmail — Select All Pattern (product reference)
