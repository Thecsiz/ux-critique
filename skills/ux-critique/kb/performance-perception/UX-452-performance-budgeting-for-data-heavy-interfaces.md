---
id: UX-452
title: Performance Budgeting for Data-Heavy Interfaces
category: Performance & Perception
subcategory: Performance Engineering
tags: [performance, density, infinite-scroll]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Frontend performance optimization applies to any product where load time affects user retention"
---

# UX-452 — Performance Budgeting for Data-Heavy Interfaces

**Category:** Performance & Perception · Performance Engineering
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌────────────────────────────────────────────────────────────┐
│ Performance budget example:                                │
│   Initial page load:     <2s    (LCP target)               │
│   Interactive:           <3s    (TTI target)               │
│   Filter response:       <400ms (Doherty threshold)        │
│   Search results:        <300ms                            │
│   Table: max rows at once: 100  (virtualize beyond this)   │
│   Images per page:       lazy-load all below fold          │
│   API payload:           <50KB per request                 │
└────────────────────────────────────────────────────────────┘
```

---

## Context

Data-heavy interfaces (data tables, dashboards, analytics) have an inherent tension between completeness and performance. Loading all data at once may provide the most complete view, but it's often unusable due to rendering time, scroll performance, and network overhead.

## What & Why

Performance budgets are explicit constraints on technical metrics that directly correlate to user experience:
- **LCP (Largest Contentful Paint)**: how long until the main content is visible
- **TTI (Time to Interactive)**: how long until the page is responsive to user input
- **Filter/search response time**: critical for exploration tasks

Common data-heavy interface problems:
- Tables with thousands of rows that block rendering
- Dashboards that load all chart data synchronously
- Reports that time out on large datasets

## How to Implement

1. **Set explicit budget numbers before building** — define target response times for each interaction type: page load under 2s, filter/sort under 400ms, search under 1s, chart render under 3s. Write these into the project's technical spec and measure against them in CI. Any regression beyond the budget triggers a blocking issue.
2. **Paginate or virtualize tables beyond 100 rows** — virtual scrolling (react-window, TanStack Virtual) renders only the rows visible in the viewport plus a small overscan buffer. This keeps DOM node count constant regardless of dataset size. For a 10,000-row table, virtual scrolling reduces initial render time from 5-10s to under 200ms.
3. **Lazy load below-fold charts and heavy components** — use Intersection Observer to detect when a chart container enters the viewport, then trigger the data fetch and render. This prevents loading 6 dashboard charts simultaneously when the user can only see 2. Prioritize above-fold content to achieve a faster First Contentful Paint.
4. **Limit initial API responses to 50-100 records** — paginate with cursor-based or offset pagination for larger sets. For infinite-scroll patterns, fetch the next page when the user scrolls within 200px of the bottom. Never load a full 10,000-record dataset in one API call.
5. **Cache data client-side for instant filtering** — once a dataset is loaded, store it in memory or a client-side cache (React Query, SWR). Subsequent filter and sort operations on the cached data eliminate network round-trips entirely, achieving sub-100ms response times for interactive exploration.
6. **Load dashboards in priority tiers** — KPI numbers first (small payloads, render in under 500ms), charts second (moderate payloads, skeleton screens while loading), and detail tables last (largest payloads, lazy-loaded). This ensures users see the most important summary data immediately.
7. **Measure with production-scale data volumes** — performance with 50 test records versus 50,000 production records can differ by 10x or more. Use anonymized production snapshots or realistic synthetic data generators for all performance testing. Never sign off on performance using seed data alone.

## Sources

- Nielsen Norman Group — Performance in UX (nngroup.com)
- Google — Core Web Vitals (web.dev)
