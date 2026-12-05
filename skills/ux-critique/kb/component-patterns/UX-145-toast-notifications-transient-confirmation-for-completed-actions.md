---
id: UX-145
title: Toast Notifications — Transient Confirmation for Completed Actions
category: Component Patterns
subcategory: Feedback & Status
tags: [feedback, undo, destructive-actions]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Status feedback is expected after every user action — silence creates confusion and distrust"
related:
  - id: UX-257
    type: complements
  - id: UX-258
    type: complements
---

# UX-145 — Toast Notifications — Transient Confirmation for Completed Actions

**Category:** Component Patterns · Feedback & Status
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Standard toast anatomy and placement:
┌──────────────────────────────────────────────────────────────┐
│  [page content]                                              │
│                                                              │
│                                                              │
│                                                              │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  ✓  Project archived successfully.    [Undo]  [×]    │  │[1]
│  └───────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
            ↑ Bottom-center or bottom-right — out of main flow

Toast variants:
┌──────────────────────────────────────────────────────────────┐
│  ✓ Success:  File saved.                          [×]        │[2]
│  ⚠ Warning:  Storage 90% full. Free up space.    [Manage]   │[3]
│  ✕ Error:    Save failed. Retrying…               [×]        │[4]
│  ℹ Info:     Sarah Chen joined your workspace.   [View]     │[5]
└──────────────────────────────────────────────────────────────┘
[1] Undo action in toast — reversibility without modal interruption
[2] Success: green, brief, auto-dismisses in 3-5s
[3] Warning: amber, longer display, optional action
[4] Error: red, persistent (requires manual dismiss), explains situation
[5] Info: blue/neutral, auto-dismiss, optional link
```

---

## Context
Use toast notifications for: confirming completed actions (saved, deleted, sent), providing undo opportunities for destructive actions, notifying of asynchronous background results (upload complete, export ready), and surfacing non-critical system events. Do not use for errors requiring user action or critical information that must be read.

## What & Why
Toast notifications are the minimal-interruption pattern for action confirmation. They appear briefly at the screen periphery, confirm that an action occurred, and disappear without requiring user acknowledgment — preserving the user's focus on their primary task.

Nielsen's heuristic #1 — Visibility of System Status — requires that the system keep users informed. Toasts fulfill this requirement for completed actions without the interruption cost of modals or persistent alerts.

The "undo" pattern implemented via toast is a major UX improvement for destructive actions. Instead of requiring a confirmation modal before deletion (which interrupts the flow and asks users to predict regret before acting), the system executes immediately and provides a brief window to undo. This is psychologically and practically superior for most deletion scenarios — Google Inbox, Gmail, and many other products have validated this pattern extensively.

Key behavioral rules:
- **Success toasts** auto-dismiss after 3-5 seconds. Users confirmed their action and don't need to re-confirm receipt of confirmation.
- **Error toasts** persist until manually dismissed. Errors requiring user attention must not disappear before the user has responded.
- **Toasts with actions** (Undo, View, Manage) should persist long enough for the user to act — 5-8 seconds minimum, or until manually dismissed.
- **Never stack more than 3 toasts.** Multiple simultaneous toasts signal a design problem upstream. The system is generating too many events that require user awareness.

## How to Implement
1. **Position at bottom-right or bottom-center.** Peripheral to the main content area; doesn't obscure primary UI elements; easy to reach without disturbing focus.
2. **Auto-dismiss success toasts after 4 seconds.** Provide a manual dismiss button always — some users read slowly or are distracted.
3. **Keep toast copy to 1 sentence.** "File deleted." / "Saved." / "Link copied." If the message requires more, it's not toast content — it's an inline notification or alert.
4. **Include Undo for reversible destructive actions.** Delete, archive, move, bulk actions — offer undo in the toast rather than pre-action confirmation dialogs.
5. **Never put critical information in auto-dismiss toasts.** If the user must act on the information, the toast must persist or the pattern is wrong.
6. **Pause auto-dismiss on hover.** When the user's cursor is on the toast, they're reading it. Dismissing while they're reading is a usability failure.
7. **Stack multiple toasts in a queue.** Don't show more than 2-3 simultaneously. Queue subsequent ones to appear after previous ones dismiss.

## Sources
- Nielsen, J. — *Usability Engineering* (1993), Heuristic #1: Visibility of System Status
- Nielsen Norman Group — "Indicators, Validations, and Notifications" (nngroup.com)
- Google Material Design — "Snackbars" (m3.material.io/components/snackbar)
- Apple Human Interface Guidelines — "Notifications" (developer.apple.com/design)
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
