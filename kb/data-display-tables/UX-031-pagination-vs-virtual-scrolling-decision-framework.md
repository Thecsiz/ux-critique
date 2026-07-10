---
id: UX-031
title: Pagination vs. Virtual Scrolling Decision Framework
category: Data Display & Tables
subcategory: Performance
tags: [infinite-scroll, performance]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Performance directly impacts user satisfaction and conversion in any interactive product"
related:
  - id: UX-039
    type: complements
  - id: UX-030
    type: complements
---

# UX-031 — Pagination vs. Virtual Scrolling Decision Framework

**Category:** Data Display & Tables · Performance
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                  ║
║  DECISION FRAMEWORK:                                                                             ║
║                                                                                                  ║
║  Dataset size?                                                                                   ║
║  ├── < 500 rows ──────────────────────────────► Standard pagination (simple, reliable)          ║
║  ├── 500–10,000 rows + continuous scroll UX? ──► Virtual scrolling (react-window, etc.)         ║
║  └── > 100,000 rows ──────────────────────────► Virtual scroll + server-side pagination         ║
║                                                                                                  ║
║  VIRTUAL SCROLLING (only ~30 DOM nodes active at any time):                                      ║
║  ┌─────────────────────────────────────────────────────────────────────────────────────────┐    ║
║  │  ╔══════════════════════════════════════════════════════════════╗                        │    ║
║  │  ║  Row 47    [visible viewport — ~20-50 rows rendered]        ║  ← rendered rows       │    ║
║  │  ║  Row 48                                                     ║                        │    ║
║  │  ║  Row 49                                                     ║                        │    ║
║  │  ╚══════════════════════════════════════════════════════════════╝                        │    ║
║  │  [                       scrollbar indicates position in full 10,000 rows              ]│    ║
║  │                                                                                          │    ║
║  │  Total: 10,482 records   Scroll position: ~47%   [Filter to reduce set]                 │    ║
║  └─────────────────────────────────────────────────────────────────────────────────────────┘    ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Only visible rows are in DOM — rows above/below are placeholder height elements
[2] Scroll position indicator — shows user's location in the full dataset
[3] Total count — always visible; users need orientation in large datasets
```

---

## Context

Tables with very large datasets (10,000+ rows) where rendering all rows simultaneously would degrade performance. This is a performance architecture decision that has UX implications.

## What & Why

Virtual scrolling renders only the rows currently visible in the viewport, destroying and recreating DOM nodes as the user scrolls. This solves the performance problem of large datasets while maintaining the visual continuity of a single scrollable list — the right choice when datasets are too large for pagination to feel responsive.

The key distinction: pagination divides data into discrete pages (good for task-based lookup); virtual scrolling provides continuous scrolling without the DOM penalty of rendering all rows (good for browsing large lists). Virtual scrolling is not a replacement for pagination — it's a performance technique that can be combined with server-side pagination for very large datasets.

## How to Implement

1. Use virtual scrolling when dataset exceeds 1,000 rows AND users need continuous scrolling context — below this threshold, standard rendering performs adequately.
2. Implement using a proven library (react-window, react-virtual, AG Grid) — don't build from scratch; virtualization edge cases (variable row heights, dynamic content, accessibility) are complex.
3. Maintain a fixed row height for simplest implementation; variable heights require more complex virtualization with estimated sizes.
4. Show a scroll progress indicator or total count so users can orient within the dataset — without orientation cues, infinite-feeling lists create anxiety.
5. Combine with server-side filtering — virtual scroll solves render performance, not data fetch performance; for 100K+ rows, combine with server-side pagination.

## Sources

- Google Chrome Developers — Virtualize Long Lists
- Nielsen Norman Group — Data Tables (nngroup.com)
