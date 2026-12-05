---
id: UX-508
title: Global Search with Federated Results
category: Search, Filter & Sort
subcategory: Search Patterns
tags: [search, navigation]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Applies to most products where users need to find, narrow, or organize collections of items"
related:
  - id: UX-510
    type: complements
  - id: UX-104
    type: implements
---

# UX-508 — Global Search with Federated Results

**Category:** Search, Filter & Sort · Search Patterns
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌──────────────────────────────────────────────────────┐
│ 🔍 Search...                                  ⌘K    │
│ ──────────────────────────────────────────────────── │
│ Contacts                                             │
│   👤 John Smith — Acme Corp                         │
│   👤 Sarah Chen — Beta LLC                          │
│ Projects                                             │
│   📁 Acme Corp Redesign                             │
│ Invoices                                             │
│   📄 Invoice #1042 — Acme Corp  $2,400              │
│ ──────────────────────────────────────────────────── │
│ View all results →                                  │
└──────────────────────────────────────────────────────┘
```

---

## Context

Federated global search queries multiple entity types and data sources simultaneously, presenting results grouped by type. This allows users to find what they need without knowing which section of the application it lives in.

## What & Why

In applications with multiple entity types (contacts, projects, invoices, documents), users often don't know which "section" contains what they need. Federated search eliminates the need to know the IA — they just search and find.

Federated results should:
- Group results by entity type with clear type labels
- Show the most relevant 2–3 results per type
- Link to "see all [Type] results" for each group
- Return results from a single search query

## How to Implement

1. **Single search input** — in the global header. Show the number of matching results updating in real-time as the user types or selects filters.
2. **Backend** — search API that queries multiple entity indices simultaneously (Elasticsearch, Algolia, or similar). Show the number of matching results updating in real-time as the user types or selects filters.
3. **Result grouping** — section headers by entity type in dropdown; visual icon differentiation. Always pair icons with text labels for accessibility and clarity.
4. **Relevance ranking within groups** — most relevant result first within each type. Aim for 3-5 items per group — this aligns with working memory capacity limits.
5. **Show 2–3 results per type** — in dropdown; full results page for more. Apply this consistently across all instances in the interface to build user expectations.
6. **Include actions in results** — "Create new contact named 'Acme'" as a search result option. Show the number of matching results updating in real-time as the user types or selects filters.
7. **Performance** — federated search must still return in <300ms. Show the number of matching results updating in real-time as the user types or selects filters.

## Sources

- Nielsen Norman Group — Site Search (nngroup.com)
- Nielsen Norman Group — Search Result Design (nngroup.com)
