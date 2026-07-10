---
id: UX-381
title: Deep Linking and URL State Persistence
category: Information Architecture
subcategory: Labeling & Taxonomy
tags: [navigation]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Navigation and findability affect every product with more than a single screen"
---

# UX-381 — Deep Linking and URL State Persistence

**Category:** Information Architecture · URL Architecture
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌───────────────────────────────────────────────────────────┐
│ ✗ State not in URL:                                       │
│   app.com/reports  →  (filters lost on share/refresh)     │
│                                                           │
│ ✓ State in URL:                                           │
│   app.com/reports?status=active&date=2024-Q1&view=chart   │
│                                                           │
│ [1] Colleague opens link → sees exact same view           │
│ [2] Back button → correct previous state                  │
│ [3] Bookmark → returns to specific filtered view          │
└───────────────────────────────────────────────────────────┘
```

---

## Context

Modern web apps frequently use client-side state (React state, local variables) for filters, active tabs, sort order, and modal state. This state is invisible to the browser — back buttons break, refreshes reset the view, and sharing a URL gives a collaborator a completely different context.

## What & Why

URL state persistence means **encoding application state into the URL so the view is reproducible from the URL alone**. This is foundational to:

- **Shareability**: Team members can share a specific filtered report view
- **Back/forward navigation**: Browser history works correctly
- **Bookmarking**: Users can save specific views
- **Debugging**: Support teams can reproduce user-reported issues exactly
- **Deep links from external systems**: Emails, notifications, and integrations can link to specific states

## How to Implement

1. **Encode in query params** — filters, sort, pagination, active tab, view mode.
   - `?status=active&sort=date-desc&tab=timeline&page=2`. Show the number of matching results updating in real-time as the user types or selects filters.
2. **Use path segments for primary entities** — `/projects/123/timeline`. Apply this consistently across all instances in the interface to build user expectations.
3. **Use `pushState` vs `replaceState` deliberately** — pagination changes → `replaceState`; tab changes → `pushState`. Apply this consistently across all instances in the interface to build user expectations.
4. **Parse URL on load** — initialize all UI state from URL params before rendering. Apply this consistently across all instances in the interface to build user expectations.
5. **Handle missing/invalid params gracefully** — fall back to sensible defaults. Document the rationale for the default so future designers understand the decision.
6. **Modals and panels** — encode open state in URL for shareability (`?detail=456`). Apply this consistently across all instances in the interface to build user expectations.
7. **Don't encode sensitive data** — in URLs (tokens, passwords). Violations of this rule should be flagged in design reviews as high-priority issues.

## Sources

- Nielsen Norman Group — Preserve Users' Navigation State (nngroup.com)
- Google Material Design — Navigation (m3.material.io)
