---
id: UX-511
title: Provide Navigation Alongside Search — Not Search Alone
category: Search, Filter & Sort
subcategory: Search Patterns
tags: [search, navigation, scanning, discoverability]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Search is a primary navigation strategy in any content-rich or catalog-based product"
---

# UX-511 — Provide Navigation Alongside Search — Not Search Alone

**Category:** Search, Filter & Sort · Search Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Search-only (navigation missing):
  🔍 Search...
  (user must know what to search for)

✓ Search + Navigation:
  🔍 Search...
  ──────────────────────────
  📁 Projects
  📊 Reports
  👥 Contacts
  ──────────────────────────
  [recent items]
```

---

## Context

Search requires knowing what you're looking for. Navigation supports discovery and exploration. Providing only search leaves users who are exploring — or who don't know the exact terminology — without a viable entry point.

## What & Why

NNGroup research consistently shows that some users prefer to search while others prefer to navigate, and the same user may switch modes based on their current task. A search-only interface:
- Fails exploratory users who don't have a specific query
- Fails users who don't know the vocabulary of the system
- Forces all entry through a single narrow channel

Navigation alongside search:
- Supports both known-item and exploratory seeking
- Provides a visual overview of the system's structure
- Helps new users understand what's available

## How to Implement

1. **Never replace navigation with search** — search supplements navigation; it doesn't replace it. Violations of this rule should be flagged in design reviews as high-priority issues.
2. **Navigation structure** — should always be visible alongside the search field. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
3. **Search empty state** — when focused with no query, show navigation categories + recents. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
4. **Zero-results page** — when search returns nothing, show navigation options. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
5. **Design for mode-switching** — users should be able to move from search to browse and back fluidly. Show the number of matching results updating in real-time as the user types or selects filters.

## Sources

- Nielsen Norman Group — Search and Navigation (nngroup.com)
- Nielsen Norman Group — Site Search (nngroup.com)
