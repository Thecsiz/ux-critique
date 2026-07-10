---
id: UX-258
title: Undo Feedback Toast
category: Feedback & Error Handling
subcategory: Error Recovery
tags: [undo, feedback, error-recovery]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Applies to most products where user actions can fail or produce ambiguous outcomes"
related:
  - id: UX-422
    type: implements
  - id: UX-515
    type: implements
  - id: UX-145
    type: complements
---

# UX-258 — Undo Feedback Toast

**Category:** Feedback & Error Handling · Error Recovery
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
UNDO TOAST ANATOMY:
┌────────────────────────────────────────────┐
│  ✓  "Project Alpha" deleted    [Undo]  [✕] │
│     ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░  (countdown bar) │
└────────────────────────────────────────────┘
  ← 8–10 second timer before permanent action

UNDO TOAST STATES:
  1. Active:   [✓ Message deleted    [Undo] ]
  2. Clicked:  [↩ Undoing…                 ]
  3. Complete: [✓ Undo successful           ]  (2s, then dismiss)
  4. Expired:  (toast disappears, action committed)

WITHOUT UNDO (use confirmation instead):
  Irreversible + no server-side rollback
    → Use confirmation dialog (UX-245)

WITH UNDO (prefer over confirmation):
  Reversible within a time window
    → Use undo toast, skip confirmation dialog
```

---

## Context

Nielsen's heuristic #3 — user control and freedom — calls for "clearly marked 'emergency exits.'" The undo toast is the most elegant implementation: it allows the user to take an action, get instant feedback, and reverse it within a time window — all without the friction of a blocking confirmation dialog.

## What & Why

Confirmation dialogs (UX-245) interrupt the flow before an action. Undo toasts allow the action to happen and offer a reversal window after. For reversible actions — deletion that goes to trash, archiving, sending a message — undo toasts provide better UX:

- No interruption of intent (action happens immediately)
- Safety net if the action was a mistake
- Less cognitive overhead than reading and deciding in a confirmation dialog

The key requirement: **the action must be undoable server-side.** True permanent deletions (hard deletes) cannot use this pattern. Soft deletes, trash/recycle patterns, scheduled sends, and reversible state changes can.

## How to Implement

1. **Execute immediately** — The action completes instantly; the toast appears simultaneously. No delay on the action itself.
2. **Show what was done** — "Report deleted," "Message sent," "3 items archived." Be specific.
3. **Undo button inline** — High-contrast "Undo" button within the toast. Easy to find, easy to click (44px touch target minimum).
4. **Timer window** — 5–10 seconds is standard. Gmail uses ~5 seconds for undo send, Google Files uses ~10 for deletions. Longer is more forgiving.
5. **Countdown visualization** — A progress bar in the toast communicating remaining time helps users understand the urgency.
6. **Undo response** — When Undo is clicked, revert the action immediately and confirm with "Undo successful."
7. **Dismiss = commit** — Manually dismissing the toast (clicking ✕) immediately commits the action, removing the undo window.
8. **Don't stack** — If multiple undo-able actions fire quickly, either collapse into one toast or handle gracefully without a cascade of toasts.

## Sources

- Nielsen Norman Group — "Undo Patterns in UI Design" (nngroup.com)
- Nielsen Norman Group — "10 Usability Heuristics — User Control and Freedom" (nngroup.com)
