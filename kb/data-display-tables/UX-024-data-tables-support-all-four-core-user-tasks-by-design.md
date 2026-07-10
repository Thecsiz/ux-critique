---
id: UX-024
title: Data Tables — Support All Four Core User Tasks by Design
category: Data Display & Tables
subcategory: Table Structure
tags: [tables, design-thinking, search, filtering, discoverability]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Table structure fundamentals apply to every interface displaying structured rows-and-columns data"
---

# UX-024 — Data Tables — Support All Four Core User Tasks by Design

**Category:** Data Display & Tables · Table Strategy
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  [🔍 Search rows...]              [Filter ▼]   [Sort: Revenue ↓]   [⚙ Columns]  [Export ↓]    ║
║  ┌──────────────────────┬───────────┬─────────┬─────────┬──────────────────────────────────┐  ║
║  │ ☐ Name               │  Revenue ↓│ Orders  │ Conv %  │ 30d Trend          Status        │  ║
║  ├──────────────────────┼───────────┼─────────┼─────────┼──────────────────────────────────┤  ║
║  │ ☐ Acme Corp          │  $128,400 │    842  │   4.1%  │ ▁▂▃▄▅▆▇█           ● Active      │  ║
║  │ ☑ Globex Inc         │   $84,200 │    531  │   3.2%  │ ▇▆▅▄▃▄▃▂           ● Active      │  ║
║  │ ☑ Initech LLC        │   $72,100 │    421  │   2.8%  │ ▃▃▄▄▄▅▄▄           ⚠ At Risk     │  ║
║  └──────────────────────┴───────────┴─────────┴─────────┴──────────────────────────────────┘  ║
║                                                                                                  ║
║  TASK COVERAGE:                                                                                  ║
║  Find: [🔍 Search]  Compare: [☑ Multi-select + sort]  Filter: [Filter ▼]  Discover: [Trend+⚠] ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Find — global search or per-column filter; deep-link support for specific rows
[2] Compare — multi-row checkbox selection; sortable columns reveal rank ordering
[3] Filter/Sort — filter panel + sort controls on all relevant columns
[4] Discover — sparklines + status encoding + conditional formatting surface anomalies visually
```

---

## Context

Scoping or auditing the functionality of any primary data table in a product. This framework should be applied at the beginning of table design and during design reviews to ensure the table serves all its users.

## What & Why

Research identifies four core tasks users perform with tables: find a specific item, compare multiple items, filter/sort to a subset, and discover unexpected patterns. Tables designed for only one task — typically "find" — fail the other three. A well-designed table supports all four through sorting, filtering, column management, and visual encoding.

Most table design failures trace to implicit assumptions about use case. A team designing a "list view" imagines users scrolling and reading — optimizing for "find." But the same table is used for comparison ("which customer is performing best?"), filtering ("show me only at-risk accounts"), and discovery ("are there any anomalies I should know about?"). Each task requires different design affordances.

## How to Implement

1. Find: implement global search or per-column filter; support deep-linking to specific rows so users can share or bookmark findings.
2. Compare: enable multi-row selection; support column sorting and column management so users can create custom comparison views.
3. Filter/Sort: expose sort controls on all relevant columns; provide a filter panel or inline column filters for subsetting; these must be fast and persistent.
4. Discover: use conditional formatting, sparklines, or status encoding to surface anomalies visually — discovery shouldn't require explicit searching.
5. Audit the table against each task: "Can a user complete this in under 3 steps?" — if any task requires more, it's a design gap.

## Sources

- Nielsen Norman Group — Data Tables (nngroup.com)
- Vin D'Amico — Designing Tables for Reusability
