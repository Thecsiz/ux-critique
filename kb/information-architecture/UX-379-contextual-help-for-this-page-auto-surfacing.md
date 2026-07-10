---
id: UX-379
title: Contextual "Help for This Page" Auto-Surfacing
category: Information Architecture
subcategory: Contextual Help
tags: [enterprise, progressive-disclosure, onboarding, discoverability]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Contextual help patterns apply to any product with features that need explanation in-flow"
related:
  - id: UX-191
    type: implements
---

# UX-379 — Contextual "Help for This Page" Auto-Surfacing

**Category:** Information Architecture · Contextual Help
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌──────────────────────────────────────────┐
│  Reports                          [? Help]│ ← [1]
├──────────────────────────────────────────┤
│  ...page content...                      │
└──────────────────────────────────────────┘

[1] Help panel slides in, pre-filtered to this page:
┌─────────────────────────────────┐
│ Help — Reports                  │ ✕
├─────────────────────────────────┤
│ • How to create a report        │
│ • Scheduling reports            │
│ • Export formats                │
├─────────────────────────────────┤
│ 🔍 Search all help...           │
└─────────────────────────────────┘
```

---

## Context

Users often need help in the middle of a task. Sending them to a generic help center breaks their flow and rarely surfaces the most relevant content. Auto-surfacing contextual help articles tied to the current page keeps users in the product and reduces support load.

## What & Why

The key insight is that **help should find the user, not the other way around**. When a user opens help from a specific page, they almost always want help with that specific page's tasks — not the entire product documentation tree.

Benefits:
- Reduces support tickets by surfacing answers before users give up
- Keeps users in-app (vs. opening a new tab to a help center)
- Reduces cognitive effort to find relevant content
- Works well for feature-dense enterprise tools

## How to Implement

1. **Map each route/page to a set of help article IDs** — in configuration. Apply this consistently across all instances in the interface to build user expectations.
2. **"?" help button** — in the page header or top-right corner triggers the panel. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
3. **Pre-populate the help panel** — with 3–5 articles most relevant to that page. Apply this consistently across all instances in the interface to build user expectations.
4. **Include a search field** — at the bottom for anything not pre-surfaced. Show the number of matching results updating in real-time as the user types or selects filters.
5. **Track which articles are clicked** — per page to improve relevance over time.
6. **Consider proactive surfacing** — first-time visitors to complex pages auto-see the help panel. Apply this consistently across all instances in the interface to build user expectations.
7. **Panel, not modal** — use a slide-over panel so the page remains visible behind help (see UX-418). Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Contextual Help in the UI (nngroup.com)
- Nielsen Norman Group — Help and Documentation (nngroup.com/articles/help-and-documentation)
