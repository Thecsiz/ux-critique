---
id: UX-503
title: Design for All Four Information-Seeking Modes
category: Search, Filter & Sort
subcategory: Information-Seeking
tags: [scanning, search]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Information-seeking behavior patterns apply to any product where users hunt for specific content"
---

# UX-503 — Design for All Four Information-Seeking Modes

**Category:** Search, Filter & Sort · Information-Seeking
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌────────────────────────────────────────────────────────────────────┐
│ Four modes:                                                        │
│   Known-item search:  "Find INV-1042"    → direct search           │
│   Exploratory:        "What's overdue?"  → filter + browse         │
│   Re-finding:         "That thing I saw" → recents + history       │
│   Serendipitous:      "What else?"       → browse, related items   │
│                                                                    │
│ Design supports all four:                                          │
│   🔍 Global search      ← known-item                               │
│   📋 Filters + browse   ← exploratory                              │
│   🕐 Recents            ← re-finding                               │
│   🔗 Related records    ← serendipitous                            │
└────────────────────────────────────────────────────────────────────┘
```

---

## Context

NNGroup identifies four distinct information-seeking modes users employ. Most search/navigation designs optimize only for "known-item" seeking (user knows exactly what they want). But exploratory seeking, re-finding, and serendipitous discovery are equally real needs.

## What & Why

**Known-item seeking**: user knows what they want; search by name/ID.
Design: global search with high-precision results.

**Exploratory seeking**: user has a general question; browsing to discover.
Design: filter + sort controls; category browsing.

**Re-finding**: user has seen something before; trying to return to it.
Design: recents, history, bookmarks/favorites.

**Serendipitous discovery**: user discovers something they didn't know to look for.
Design: related items, "you might also need," recommendations.

Products that only support known-item seeking leave exploratory and re-finding users unsupported.

## How to Implement

1. **Known-item** — global search with fast, fuzzy matching. Show the number of matching results updating in real-time as the user types or selects filters.
2. **Exploratory** — filter panel, category navigation, sort controls. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
3. **Re-finding** — "Recently viewed" in search dropdown and homepage; favorites/bookmarks. Show the number of matching results updating in real-time as the user types or selects filters.
4. **Serendipitous** — "Related records" sections; "Customers with similar profiles"; "Also used by this team.". Apply this consistently across all instances in the interface to build user expectations.
5. **Audit your current design** — which modes does it support? What's missing?.

## Sources

- Nielsen Norman Group — Four Information-Seeking Modes (nngroup.com)
- Nielsen Norman Group — Search and Navigation (nngroup.com)
