---
id: UX-512
title: Saved Filters and Search Views
category: Search, Filter & Sort
subcategory: Filter Persistence
tags: [filtering, navigation, simplicity, power-users]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Filter persistence prevents user frustration in any interface where applied filters span page loads"
---

# UX-512 — Saved Filters and Search Views

**Category:** Search, Filter & Sort · Filter Persistence
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Views / Saved filters:
  ┌──────────────────────────────────────────────────┐
  │ Views:  [All]  [My Open Items]  [Overdue]  [+ Save]│
  ├──────────────────────────────────────────────────┤
  │  Filters: Status=Overdue · Assigned=Me · [×]    │
  │                                          [Save view]│
  ├──────────────────────────────────────────────────┤
  │  [filtered results...]                           │
  └──────────────────────────────────────────────────┘
```

---

## Context

Power users return to the same filtered views repeatedly — "Show me all overdue invoices assigned to me." Without saved filters, they re-apply these combinations every session. Saved filters/views let users bookmark filter configurations for one-click access.

## What & Why

Saved filters:
- Eliminate repeated filter setup for common queries
- Allow teams to share views ("All Q3 Renewals")
- Improve consistency when multiple users need the same filtered view
- Reduce navigation overhead for experienced users

This is a power-user feature that compounds in value over time — the more a user relies on filtered views, the more valuable saved filters become.

## How to Implement

1. **Save current filter state** — "Save this view" button appears when filters are active. Show the number of matching results updating in real-time as the user types or selects filters.
2. **Name the view** — prompt for a name ("My Open Invoices"). Apply this consistently across all instances in the interface to build user expectations.
3. **Saved views as tabs or dropdown** — accessible near the top of the list view. Test with at least 3 role types to verify the UI adapts correctly for each permission level.
4. **Personal vs. shared** — some views are personal (per user); allow sharing team-wide. Apply this consistently across all instances in the interface to build user expectations.
5. **Edit and delete saved views** — users should be able to rename, update filter criteria, or delete. Show the number of matching results updating in real-time as the user types or selects filters.
6. **Default view** — allow setting a saved view as the default landing state for the section. Document the rationale for the default so future designers understand the decision.
7. **Encode in URL** — each saved view has a shareable URL. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Faceted Search (nngroup.com)
- Nielsen Norman Group — Personalization in UX (nngroup.com)
