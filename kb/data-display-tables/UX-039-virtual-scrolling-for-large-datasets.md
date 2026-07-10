---
id: UX-039
title: Virtual Scrolling for Large Datasets
category: Data Display & Tables
subcategory: Performance
tags: [infinite-scroll, performance]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Performance directly impacts user satisfaction and conversion in any interactive product"
related:
  - id: UX-031
    type: complements
---

# UX-039 — Virtual Scrolling for Large Datasets

**Category:** Data Display & Tables · Performance
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                  ║
║  WITHOUT VIRTUAL SCROLLING (10,000 rows all in DOM):                                             ║
║  ┌───────────────────────────────────────────────────────────────────────────────────────────┐  ║
║  │  10,000 DOM nodes  →  2–5s initial render  →  scroll jank  →  high memory               │  ║
║  └───────────────────────────────────────────────────────────────────────────────────────────┘  ║
║                                                                                                  ║
║  WITH VIRTUAL SCROLLING (only ~40 rows in DOM at any time):                                      ║
║  ┌───────────────────────────────────────────────────────────────────────────────────────────┐  ║
║  │  [spacer: height = rows 1-46 × row height]    ← placeholder, not rendered               │  ║
║  │  ╔══════════════════════════════════════════════════════════════════════════════════╗    │  ║
║  │  ║  Row 47  │ Acme Corp         │ $128,400 │  842  │ ● Active   [rendered]        ║    │  ║
║  │  ║  Row 48  │ Globex Inc        │  $84,200 │  531  │ ● Active                     ║    │  ║
║  │  ║  Row 49  │ Initech LLC       │  $72,100 │  421  │ ⚠ At Risk                    ║    │  ║
║  │  ║  ...~40 rows visible + buffer...                                                ║    │  ║
║  │  ╚══════════════════════════════════════════════════════════════════════════════════╝    │  ║
║  │  [spacer: height = rows 87-10000 × row height]   ← placeholder, not rendered           │  ║
║  │                                                                                           │  ║
║  │  Total: 10,000 records  ·  Rows 47–86 of 10,000  ·  Scroll: ▓▓▒▒▒▒▒▒▒▒  [1]          │  ║
║  └───────────────────────────────────────────────────────────────────────────────────────────┘  ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Row position indicator — shows current range + total; orientation is critical in large datasets
[2] Spacers — placeholder elements maintain scroll height without rendering actual rows
[3] Fixed row height — simplest virtualization; variable heights require estimated sizing
```

---

## Context

Tables or lists with datasets large enough (1,000+ rows) to cause rendering performance degradation. This is a technical implementation pattern with direct UX implications for perceived performance and usability.

## What & Why

Rendering 10,000 DOM nodes simultaneously causes severe performance degradation — scroll jank, slow initial paint, high memory consumption. Virtual scrolling solves this by maintaining only ~20–50 rendered rows at any time, recycling DOM nodes as the user scrolls. The visual result is indistinguishable from a fully-rendered list while using a fraction of the resources.

The user experience of virtual scrolling is identical to normal scrolling — users see a continuous list that responds to scroll input. The difference is purely in implementation: only visible rows (plus a small buffer) exist in the DOM. As the user scrolls, rows that leave the viewport are recycled and repopulated with new data.

## How to Implement

1. Define a threshold for when to enable virtual scrolling — typically 500–1,000 rows; below this, the complexity isn't justified by the performance gain.
2. Use an established library: react-window, react-virtual, @tanstack/virtual, or AG Grid's built-in virtualization — don't build from scratch; virtualization has complex edge cases around accessibility, focus management, and variable heights.
3. Set a fixed `estimatedItemSize` — even rough estimates dramatically improve scroll position accuracy; without estimates, the scrollbar will jump as rows render.
4. Show total row count and current scroll position to maintain user orientation — without context, a virtually-scrolled list feels infinite and disorienting.
5. Combine with server-side pagination for datasets >100K rows — virtual scroll solves render performance, not data fetch performance; fetching 100K rows is a separate problem.

## Sources

- Google Chrome Developers — Virtualize Long Lists (web.dev)
- Marcy Sutton — Accessible Infinite Lists
