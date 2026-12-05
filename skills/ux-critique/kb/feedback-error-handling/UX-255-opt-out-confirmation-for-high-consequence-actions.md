---
id: UX-255
title: Opt-Out Confirmation for High-Consequence Actions
category: Feedback & Error Handling
subcategory: Error Prevention
tags: [enterprise, destructive-actions, safety]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Error handling pattern important for complex or high-stakes interaction flows"
related:
  - id: UX-245
    type: complements
---

# UX-255 — Opt-Out Confirmation for High-Consequence Actions

**Category:** Feedback & Error Handling · Error Prevention
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
OPT-OUT CONFIRMATION (high-consequence non-destructive):
┌──────────────────────────────────────────┐
│  Leave without saving?                   │
│                                          │
│  You have unsaved changes to this        │
│  document. If you leave now, your        │
│  changes will be lost.                   │
│                                          │
│  [Stay on page]    [Leave without saving]│
│       ↑                    ↑             │
│  (safe default)       (consequence-      │
│                         labeled)         │
└──────────────────────────────────────────┘

COMPARISON WITH CONFIRMATION DIALOG (UX-245):
  Destructive action:  User initiates delete → confirm destroy
  Opt-out:             User navigates away   → confirm abandonment

INLINE OPT-OUT VARIANT:
┌──────────────────────────────────────────┐
│  ⚠ You have unsaved changes              │
│  [Discard changes]   [Keep editing]      │
└──────────────────────────────────────────┘
```

---

## Context

Opt-out confirmations differ from standard confirmation dialogs (UX-245) in a subtle but important way: they intercept an action the user is trying to leave, rather than confirming an action they're trying to take. The classic example is "Leave without saving?" — the user navigated away, and the system intercepts to prevent accidental data loss.

## What & Why

Users often navigate away from forms, editors, or multi-step flows without intending to lose their work. The browser's `beforeunload` event and in-app route guards can catch these moments. The opt-out confirmation asks: "Are you sure you want to leave, given what you'll lose?"

Key differences from standard confirm dialogs:
- The "safe" action is **staying** (not the default proceeding action)
- The consequence is loss of work, not destruction of existing data
- The pattern is triggered by navigation, not by a user-initiated destructive action

## How to Implement

1. **Trigger on navigation with unsaved state** — Only show this dialog when there are genuinely unsaved changes. Never show it if nothing would be lost.
2. **Safe action = default** — "Stay on page" or "Keep editing" should be the visually prominent button and the keyboard default.
3. **Consequence-labeled exit** — "Leave without saving" or "Discard changes" — not "OK" or "Confirm."
4. **Don't overuse** — This pattern is specifically for unsaved-work scenarios. Don't use it for navigation in general.
5. **Auto-save as an alternative** — If you implement auto-save reliably, this dialog becomes unnecessary. Auto-save is the better UX.
6. **Browser back button** — Use the `beforeunload` browser event to catch tab closes and browser navigation. In-app route guards handle SPA navigation.
7. **Preserve state on "Stay"** — If the user stays, nothing should change — cursor position, scroll, form state all preserved.

## Sources

- Nielsen Norman Group — "Prevent Errors: UX Tips and Techniques" (nngroup.com)
- Nielsen Norman Group — "The 10 Usability Heuristics" — Error Prevention (nngroup.com)
