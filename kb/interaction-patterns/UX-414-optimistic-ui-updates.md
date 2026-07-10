---
id: UX-414
title: Optimistic UI Updates
category: Interaction Patterns
subcategory: State & Feedback
tags: [perceived-performance, feedback, performance]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Common interaction pattern that most products with direct manipulation or real-time UI should implement"
---

# UX-414 — Optimistic UI Updates

**Category:** Interaction Patterns · Async Patterns
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
✗ Pessimistic (wait for server):
  Click "Like" → spinner → (300ms) → ♥ appears

✓ Optimistic (instant + reconcile):
  Click "Like" → ♥ appears instantly → (300ms async) → confirmed
                                      → if error: revert + toast "Failed"

┌─────────────────────────────────────────────┐
│ User action → Immediate UI change           │
│             → Background API call           │
│             → Success: keep change          │
│             → Error: revert + error message │
└─────────────────────────────────────────────┘
```

---

## Context

Most user actions succeed. Requiring the UI to wait for server confirmation before showing a result wastes time and makes apps feel sluggish. Optimistic UI updates the interface immediately, then reconciles with the server's response — reverting only on failure.

## What & Why

Optimistic updates make applications feel **instantaneous** because the visible change doesn't depend on network latency. The user sees their action take effect immediately.

This pattern is appropriate when:
- The action succeeds >99% of the time
- The state change is reversible if the server rejects it
- The delay without optimistic update is noticeable (>200ms)

**Risk**: showing state that may be reverted. Mitigate with:
- Clear error messaging and state reversion on failure
- Subtle "saving" indicator for high-stakes mutations

## How to Implement

1. **Apply the state change immediately** — in local/UI state when the user triggers the action. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
2. **Fire the API call** — in the background without awaiting it. Apply this consistently across all instances in the interface to build user expectations.
3. **On success** — no visible change needed (state already correct). Show feedback within 400ms of the user action to maintain the perception of direct manipulation.
4. **On error** — revert the UI state and show an error toast with retry option. Display error messages inline next to the relevant field, not in a generic banner at the top.
5. **Appropriate for** — likes/stars, toggles, archiving, drag-and-drop reordering. Default to the sort order that serves the most common use case and allow user override.
6. **Not appropriate for** — financial transactions, irreversible deletions, actions with regulatory implications — use confirmed patterns instead. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).

## Sources

- Nielsen Norman Group — Response Time Limits (nngroup.com)
- Google Material Design — Loading and Progress (m3.material.io)
