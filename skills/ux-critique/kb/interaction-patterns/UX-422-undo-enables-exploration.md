---
id: UX-422
title: Undo Enables Exploration
category: Interaction Patterns
subcategory: State & Feedback
tags: [undo, error-recovery, search, safety]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard interaction convention — users expect this behavior in all interactive interfaces"
related:
  - id: UX-515
    type: complements
  - id: UX-247
    type: complements
---

# UX-422 — Undo Enables Exploration

**Category:** Interaction Patterns · Error Recovery
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Toast-based undo (immediate):
  ┌──────────────────────────────────────────┐
  │  ✓ Report archived            [Undo] ✕  │ ← 5–10s window
  └──────────────────────────────────────────┘

Command-palette undo (Ctrl+Z):
  Any state change → Ctrl+Z → reverts last action
  Stack of undoable actions → Ctrl+Z multiple times

Settings with clear reset:
  ┌──────────────────────────────────────────┐
  │  [Reset to defaults]                     │
  └──────────────────────────────────────────┘
```

---

## Context

Undo is not just error recovery — it's a **prerequisite for confident exploration**. Users who know they can undo will try things they'd otherwise avoid. This creates more engaged, capable users and reduces the anxiety that makes complex software feel risky.

## What & Why

Nielsen's heuristic "User Control and Freedom" specifically calls for emergency exits and undo. The deeper principle: **reversibility enables exploration**.

When undo is available:
- Users click unfamiliar features without fear
- They experiment with configurations
- They make changes they're unsure about (knowing they can revert)
- Error rates matter less because recovery is fast

When undo isn't available:
- Users over-confirm before acting
- They avoid exploring features
- One mistake can cause significant work loss
- System anxiety is high

## How to Implement

1. **Immediate toast undo** — for discrete actions (archive, delete, status change) — 5–10 second window. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
2. **Ctrl+Z / Cmd+Z** — for continuous editing workflows (text, configuration, design tools). Test labels with 5 representative users — if any misinterpret the meaning, revise.
3. **"Revert to saved"** — for form-based editing — discard all changes since last save. Apply this consistently across all instances in the interface to build user expectations.
4. **Version history** — for documents and collaborative content (see UX-423). Apply this consistently across all instances in the interface to build user expectations.
5. **Scope undo appropriately** — undo should affect the action, not unrelated state. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
6. **Show undo history** — for complex tools (Adobe-style history panel). Apply this consistently across all instances in the interface to build user expectations.
7. **Design for undo from the start** — it's much harder to add retroactively. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Jakob Nielsen — 10 Usability Heuristics (nngroup.com)
- Nielsen Norman Group — Undo (nngroup.com)
