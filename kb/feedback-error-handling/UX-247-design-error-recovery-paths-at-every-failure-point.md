---
id: UX-247
title: Design Error Recovery Paths at Every Failure Point
category: Feedback & Error Handling
subcategory: Error Recovery
tags: [error-recovery, graceful-degradation]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Applies to most products where user actions can fail or produce ambiguous outcomes"
related:
  - id: UX-422
    type: complements
---

# UX-247 — Design Error Recovery Paths at Every Failure Point

**Category:** Feedback & Error Handling · Error Recovery
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
FAILURE STATE ANATOMY:
┌─────────────────────────────────────┐
│                                     │
│   ⚠️  Something went wrong           │
│                                     │
│   We couldn't load your dashboard   │
│   data. This is on our end.         │
│                                     │
│   [Try Again]   [Go to Home]        │
│                                     │
│   If this keeps happening →         │
│   contact support                   │
└─────────────────────────────────────┘
  ↑ Explanation  ↑ Primary recovery
                   ↑ Escape hatch
                   ↑ Escalation path

RECOVERY PATH MATRIX:
  Error Type          → Recovery Action
  ─────────────────────────────────────
  Network timeout     → Retry button
  Validation failure  → Highlight field + message
  Auth expired        → Redirect to login (preserve state)
  Not found           → Search or go home
  Server error        → Retry + status page link
  Permission denied   → Explain why + upgrade/request path
```

---

## Context

Every point in a product where something can go wrong is a moment where users either recover smoothly or abandon. Most teams design the happy path thoroughly and treat error states as afterthoughts. Designing recovery paths means mapping every failure mode and ensuring users always have a clear, actionable next step.

## What & Why

An unrecoverable error state is a dead end. Users who hit a wall with no guidance either refresh and hope, abandon the task, or lose work. Systematic recovery path design ensures that every failure state has:

1. An explanation of what happened
2. A primary recovery action the user can take
3. An escape hatch if the primary path fails
4. An escalation path (support contact, status page) for persistent failures

This matters for trust as much as usability — a product that handles failure gracefully feels more reliable than one that panics silently.

## How to Implement

1. **Map failure points** — Audit every async operation, form submission, navigation event, and data load. List what can fail and how.
2. **Categorize by recoverable vs. unrecoverable** — Transient network errors are recoverable; corrupted data is not. Design accordingly.
3. **Always provide a next step** — Even "Contact support" is better than nothing. Never leave a blank screen or generic "Error."
4. **Retry with state preservation** — When offering a retry, restore the user's context (form data, scroll position, selection state).
5. **Escalation paths** — Link to status pages, support chat, or documentation for errors that may recur.
6. **Inline vs. page-level** — Field errors belong inline. Page-level failures (data load errors) belong in the content area, not a toast.
7. **Test error paths in QA** — Deliberately trigger errors in testing, not just happy paths.

## Sources

- Nielsen Norman Group — "Error Message Guidelines" (nngroup.com)
- Nielsen Norman Group — "Help and Documentation" (nngroup.com)
