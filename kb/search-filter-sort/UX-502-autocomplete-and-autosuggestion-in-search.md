---
id: UX-502
title: Autocomplete and Autosuggestion in Search
category: Search, Filter & Sort
subcategory: Search Patterns
tags: [autocomplete, search, simplicity]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Search is a primary navigation strategy in any content-rich or catalog-based product"
---

# UX-502 — Autocomplete and Autosuggestion in Search

**Category:** Search, Filter & Sort · Search Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌──────────────────────────────────────────────────────┐
│ 🔍  acme                                             │
│ ──────────────────────────────────────────────────── │
│ Recent searches                                      │
│   🕐 Acme Corp Q3 Invoice                           │
│ Suggestions                                          │
│   📁 Acme Corp  (Project)                           │
│   👤 Acme Accounting — Sarah Chen  (Contact)        │
│   📄 Acme Contract 2024.pdf  (File)                 │
│ ──────────────────────────────────────────────────── │
│ Search all results for "acme" →                     │
└──────────────────────────────────────────────────────┘
```

---

## Context

Autocomplete and autosuggestion reduce the effort required to find what users are looking for by predicting and surfacing likely matches as the user types. This is especially valuable in applications with large datasets.

## What & Why

Autocomplete benefits:
- Reduces typing effort (user selects from suggestions vs. typing full query)
- Corrects misspellings and variations
- Reveals what's searchable (discovery)
- Speeds navigation for experienced users

Key patterns:
- **Typeahead**: matches starting from the typed prefix
- **Fuzzy/contains**: matches anywhere in the title
- **Federated**: suggests from multiple entity types simultaneously

## How to Implement

1. **Trigger on first keystroke** — (or after 300ms debounce). Apply this consistently across all instances in the interface to build user expectations.
2. **Show 5–8 suggestions** — maximum; "see all results" at the bottom. Validate this threshold with real usage data and adjust based on observed behavior.
3. **Group by type** — Projects, Contacts, Files — with type labels. Test labels with 5 representative users — if any misinterpret the meaning, revise.
4. **Show recent searches** — when input is empty and focused. Show the number of matching results updating in real-time as the user types or selects filters.
5. **Highlight the matched portion** — of each result (bold the part that matches the query). Apply this consistently across all instances in the interface to build user expectations.
6. **Keyboard navigation** — arrow keys to select, Enter to navigate, Esc to dismiss. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
7. **Performance** — results must appear in <200ms; debounce to avoid API call on every keystroke. Violations of this rule should be flagged in design reviews as high-priority issues.

## Sources

- Nielsen Norman Group — Search Suggestions (nngroup.com)
- Baymard Institute — Autocomplete Design (baymard.com)
