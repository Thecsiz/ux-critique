---
id: UX-449
title: Doherty Threshold — Target Sub-400ms Response for Interactive Operations
category: Performance & Perception
subcategory: Perceived Performance
tags: [doherty-threshold, performance, affordance]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Perceived speed is as important as actual speed — skeleton screens and spinners affect every loading state"
---

# UX-449 — Doherty Threshold — Target Sub-400ms Response for Interactive Operations

**Category:** Performance & Perception · Response Time
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌─────────────────────────────────────────────────────────────┐
│ Response time guidelines:                                   │
│   <100ms  → Instantaneous (no feedback needed)              │
│   <400ms  → [Doherty Threshold] → feels immediate           │
│   <1000ms → Noticeable delay (user notices but tolerates)   │
│   1–5s    → Spinner appropriate; user waits                 │
│   5–10s   → Skeleton screen; user may lose focus            │
│   >10s    → Progress bar; user likely context-switches      │
└─────────────────────────────────────────────────────────────┘
```

---

## Context

The Doherty Threshold (1982, IBM Research) states that productivity peaks when computer responses occur in less than 400ms. Above this threshold, users experience a break in flow — they notice the wait, potentially context-switch, and suffer reduced engagement.

## What & Why

Walter Doherty and Ahrvind Thadani's research showed that keeping system response times below 400ms isn't just a "nice to have" — it's a productivity multiplier. Users in flow states achieve significantly more work when response times don't interrupt them.

Specific impact:
- <100ms: user feels they directly manipulated the system
- 100–400ms: system feels fast; user stays in flow
- 400ms–1s: user notices the delay; slight attention interruption
- >1s: user attention explicitly breaks from the task

For interactive operations (search, filter, click, toggle), 400ms is the budget.

## How to Implement

1. **Profile and measure every key interaction** — instrument click-to-render times for navigation, filtering, sorting, and form submission. Set 400ms as the hard performance budget. Any interaction exceeding this threshold should be logged and triaged as a performance bug. Use browser Performance API or Real User Monitoring (RUM) tools to track p50 and p95 latencies.
2. **Optimize server response times** — implement caching layers (Redis/Memcached for hot data), database query indexing, and CDN for static assets. Target server response under 200ms to leave headroom for client rendering within the 400ms budget. Monitor API response times separately from total page render time.
3. **Use optimistic UI updates** (UX-414) — update the UI immediately on user action, then sync with the server in the background. For example, when a user toggles a status, show the new status instantly and reconcile if the server rejects it. This makes the perceived response time effectively zero.
4. **Filter and sort client-side when feasible** — for datasets under 5,000 rows that fit in browser memory, perform filtering and sorting locally without a server round-trip. This eliminates network latency entirely for the most common interactive operations.
5. **Prefetch anticipated content** — analyze user navigation patterns and preload the next likely screen or data. On a list view, prefetch the detail view for the hovered item. On a wizard, prefetch the next step's data while the user fills the current step.
6. **Use skeleton screens for 400ms-2s transitions** (UX-454) — when optimization cannot bring response below 400ms, show a skeleton screen that matches the expected layout. This maintains perceived responsiveness even when actual load time exceeds the threshold.

## Sources

- Laws of UX — Doherty Threshold (lawsofux.com)
- Nielsen Norman Group — Response Time Limits (nngroup.com)
