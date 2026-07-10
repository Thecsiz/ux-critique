---
id: UX-504
title: Faceted Filtering Over Browse Hierarchies
category: Search, Filter & Sort
subcategory: Filter Design
tags: [filtering, search, layout]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Filter design applies to any product where users narrow results from a large collection"
---

# UX-504 — Faceted Filtering Over Browse Hierarchies

**Category:** Search, Filter & Sort · Filter Patterns
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Browse hierarchy (weak for multi-attribute finding):
  Products → Electronics → Cameras → DSLRs → ...
  (only works if user knows where category lives)

Faceted filtering (strong for multi-attribute):
  ┌────────────────┬─────────────────────────────┐
  │ Type: [DSLR ✓] │ [matched items]             │
  │ Brand: [Nikon] │                             │
  │ Price: [$500+] │                             │
  │ Rating: [4★+]  │                             │
  └────────────────┴─────────────────────────────┘
  (user can combine any facets to narrow results)
```

---

## Context

Browse hierarchies require users to commit to a category path before seeing results. Faceted filtering lets users narrow from any combination of attributes simultaneously, making it far more effective for finding items based on multiple criteria.

## What & Why

Faceted filtering's advantages:
- Users don't need to know the taxonomy — they filter by known attributes
- Multiple criteria can be combined and removed independently
- The result set updates dynamically as filters are added
- Each applied filter shows the remaining count

Browse hierarchies force users into a single-path decision tree. If the user's mental model doesn't match the taxonomy, they can't find what they need. Faceted filtering is attribute-based, not category-based — it works regardless of internal structure.

## How to Implement

1. **Identify the most useful filter attributes** — for your dataset (status, date range, type, owner, tags). Show the number of matching results updating in real-time as the user types or selects filters.
2. **Show counts next to filter values** — "Status: Active (42), Overdue (8), Draft (3).". Show the number of matching results updating in real-time as the user types or selects filters.
3. **Show selected filters as active badges** — in the filter panel. Show the number of matching results updating in real-time as the user types or selects filters.
4. **Allow multi-select within a facet** — Status = Active OR Overdue. Apply this consistently across all instances in the interface to build user expectations.
5. **Live update results** — as filters are applied (no "Apply" button needed for most filters). Show the number of matching results updating in real-time as the user types or selects filters.
6. **"Clear all filters" and per-filter clear buttons** — . Show the number of matching results updating in real-time as the user types or selects filters.

## Sources

- Nielsen Norman Group — Faceted Navigation (nngroup.com)
- Baymard Institute — Ecommerce Filters (baymard.com)
