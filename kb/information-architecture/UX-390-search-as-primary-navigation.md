---
id: UX-390
title: Search as Primary Navigation
category: Information Architecture
subcategory: Search & Shortcuts
tags: [search, navigation, desktop, power-users, simplicity]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Search shortcuts and command palettes improve efficiency in any productivity or content-heavy product"
---

# UX-390 — Search as Primary Navigation

**Category:** Information Architecture · Search Navigation
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌────────────────────────────────────────────────┐
│  🔍 Search or jump to...          ⌘K           │
│  ──────────────────────────────────────────    │
│  Recent                                        │
│  📁 Acme Corp Project                          │
│  📄 Q3 Report                                  │
│  ──────────────────────────────────────────    │
│  Actions                                       │
│  ✚ Create new project                          │
│  ✚ Add team member                             │
│  ──────────────────────────────────────────    │
│  Help                                          │
│  📖 How to export reports                      │
└────────────────────────────────────────────────┘
```

---

## Context

In applications with large datasets or many features, experienced users prefer to "think in search" — bypassing traditional navigation hierarchies by typing what they want. For these users, search is not a fallback when navigation fails; it's the preferred primary entry point.

## What & Why

Search-as-navigation is effective when:
- The application has many records (100+) across multiple entity types
- Power users know what they're looking for and just need fast access
- Traditional navigation is multi-level and click-heavy
- Actions need to be discoverable alongside records

The **command palette** pattern (popularized by VS Code, Linear, Notion) extends search-navigation to include commands and actions — not just records. Pressing ⌘K or ⌃K opens a modal search that finds everything.

## How to Implement

1. **Global search always visible** — prominent in the header on every page. Show the number of matching results updating in real-time as the user types or selects filters.
2. **Keyboard shortcut** — (⌘K / ⌃K): trigger search from anywhere. Show the number of matching results updating in real-time as the user types or selects filters.
3. **Federated results** — search across all entity types simultaneously. Show the number of matching results updating in real-time as the user types or selects filters.
4. **Include actions** — "Create project", "Invite team member" as search results. Show the number of matching results updating in real-time as the user types or selects filters.
5. **Include help articles** — documentation search in the same interface. Show the number of matching results updating in real-time as the user types or selects filters.
6. **Show recents** — when the search field is empty and focused. Show the number of matching results updating in real-time as the user types or selects filters.
7. **Fast** — results should appear within 200ms of typing. Apply this consistently across all instances in the interface to build user expectations.
8. **Fuzzy matching** — handle typos and partial matches. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Search as Primary Navigation (nngroup.com)
- Nielsen Norman Group — Site Search Suggestions (nngroup.com)
