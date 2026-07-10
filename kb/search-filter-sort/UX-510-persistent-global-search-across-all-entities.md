---
id: UX-510
title: Persistent Global Search Across All Entities
category: Search, Filter & Sort
subcategory: Search Patterns
tags: [search, navigation, filtering]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Search is a primary navigation strategy in any content-rich or catalog-based product"
related:
  - id: UX-508
    type: complements
---

# UX-510 — Persistent Global Search Across All Entities

**Category:** Search, Filter & Sort · Search Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Global search always in header:
  ┌────────────────────────────────────────────────────┐
  │ [Logo]  🔍 Search...              [User] [?] [+]  │ ← every page
  ├────────────────────────────────────────────────────┤
  │  [any page content]                                │
  └────────────────────────────────────────────────────┘
  
  Always accessible — regardless of current page
  Keyboard shortcut: ⌘K from anywhere
```

---

## Context

Global search must be present on every page of the application — not only the home page or search page. Users may need to search at any point in their workflow, and requiring navigation to a "search page" creates unnecessary friction.

## What & Why

Persistent global search means:
- Available on every page (always in the header)
- Searches across all entity types
- Accessible via keyboard shortcut from anywhere

This is standard in modern enterprise SaaS (Salesforce, HubSpot, Linear, GitHub) because experienced users rely on search as their primary navigation mechanism. Making them navigate to a search page to search defeats the purpose.

The search field in the header is the most consistent piece of UI in the entire application — it's always in the same place, always works the same way.

## How to Implement

1. **Place in the global header** — centered or left-of-center; consistent position on every page. Apply this consistently across all instances in the interface to build user expectations.
2. **Keyboard shortcut** — ⌘K (Mac) / Ctrl+K (Windows) — universal, always works. Apply this consistently across all instances in the interface to build user expectations.
3. **Placeholder text** — "Search or jump to..." signals navigation use as well as search. Test labels with 5 representative users — if any misinterpret the meaning, revise.
4. **Federated results** — (UX-508): search across all entity types. Show the number of matching results updating in real-time as the user types or selects filters.
5. **Focus on click** — clicking the search field immediately ready for typing (no extra clicks). Show the number of matching results updating in real-time as the user types or selects filters.
6. **Never hide or disable** — the search field should never disappear or become non-functional. Violations of this rule should be flagged in design reviews as high-priority issues.

## Sources

- Nielsen Norman Group — Persistent Search (nngroup.com)
- Nielsen Norman Group — Search as Navigation (nngroup.com)
