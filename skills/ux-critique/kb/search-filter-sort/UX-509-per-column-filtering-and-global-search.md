---
id: UX-509
title: Per-Column Filtering and Global Search
category: Search, Filter & Sort
subcategory: Filter Design
tags: [filtering, tables, search]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Filter design applies to any product where users narrow results from a large collection"
---

# UX-509 — Per-Column Filtering and Global Search

**Category:** Search, Filter & Sort · Table Features
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Table with both:
  ┌─────────────────────────────────────────────────┐
  │ 🔍 Search all columns...    [Filters ▾]         │ ← global
  ├──────────┬──────────────┬──────────┬────────────┤
  │ Client ▾ │ Status ▾     │ Amount ▾ │ Due Date ▾ │ ← per-column
  ├──────────┼──────────────┼──────────┼────────────┤
  │ Acme     │ ● Overdue    │ $2,400   │ Mar 15     │
  │ Beta     │ ● Paid       │ $1,200   │ Paid       │
  └──────────┴──────────────┴──────────┴────────────┘
  
  Column filter dropdown:
  ▼ Status
  ☑ Active  ☑ Overdue  ☐ Draft  ☐ Paid
```

---

## Context

Data tables often need two complementary search/filter modes: a global search that scans across all columns (for known-item seeking) and per-column filters that allow precise attribute-based narrowing (for exploratory seeking).

## What & Why

Global search and column filters serve different needs:
- **Global search**: "find anything with 'Acme'" — scans all columns
- **Column filter**: "show only Overdue items" — precise attribute filter

For data-heavy applications, supporting both gives users flexibility. Power users prefer column filters for precision; occasional users prefer global search for simplicity.

The combination is common in data grids (Airtable, spreadsheets, CRM tables) and is an expected capability in enterprise data tables.

## How to Implement

1. **Global search bar** — above the table; full-text search across all columns. Test labels with 5 representative users — if any misinterpret the meaning, revise.
2. **Column header filters** — dropdown or popover triggered by ▾ icon in each column header. Always pair icons with text labels for accessibility and clarity.
3. **Column filter types by data type**: text = text input; status = checkbox list; date = date range picker; number = range input.
4. **Active filter indicators** — highlighted column header when a column filter is active. Show the number of matching results updating in real-time as the user types or selects filters.
5. **Combined state** — global search + column filters work simultaneously. Show the number of matching results updating in real-time as the user types or selects filters.
6. **Clear per-column** — individual column filter dismiss; global "clear all filters.". Show the number of matching results updating in real-time as the user types or selects filters.

## Sources

- Baymard Institute — Data Table Design (baymard.com)
- Nielsen Norman Group — Data Tables (nngroup.com)
