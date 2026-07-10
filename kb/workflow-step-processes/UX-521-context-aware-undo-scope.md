---
id: UX-521
title: Context-Aware Undo Scope
category: Workflow & Step Processes
subcategory: Undo Patterns
tags: [undo, progressive-disclosure, information-architecture, permissions, error-recovery]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Workflow technique relevant for complex multi-stage processes with branching or conditional steps"
---

# UX-521 — Context-Aware Undo Scope

**Category:** Workflow & Step Processes · Undo Patterns
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
┌──────────────────────────────────────────────────────────┐
│ Context defines undo scope:                              │
│                                                          │
│ Text editor: Ctrl+Z undoes character-level changes       │
│   → typed "Hello" → Ctrl+Z → "Hell" → Ctrl+Z → "Hel"     │
│                                                          │
│ Configuration builder: Ctrl+Z undoes last operation      │
│   → added a filter condition → Ctrl+Z → filter removed   │
│   → changed a setting → Ctrl+Z → setting reverted        │
│                                                          │
│ Batch import: Undo unavailable after commit              │
│   → "This import cannot be undone — continue?"           │
│   → After import: only recovery is to delete records     │
│                                                          │
│ Scope must match user's mental model of "one step."      │
└──────────────────────────────────────────────────────────┘
```

---

## Context

Undo scope varies by context: text editing undo works at character level; workflow undo works at action level; batch operations may not support undo at all. Context-aware undo designs the granularity and availability of undo to match the user's mental model for each context.

## What & Why

Undo granularity that doesn't match user mental models creates frustration:
- Too granular (character-by-character in a configuration builder): users must undo many steps to reverse a single "action"
- Too coarse (undoes multiple changes they wanted to keep): unexpected data loss
- Unavailable where expected: forces users to manually reverse changes

The principle: **one "undo" should reverse one "action" as the user perceives it**.

## How to Implement

1. **Map contexts to undo granularity**: text editing → character; form fields → field-value change; workflow actions → discrete operation.
2. **Disable undo for irreversible operations** — clearly communicate that the action cannot be undone (before committing). Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
3. **Scope to the current context** — undo in a modal should undo modal-scoped changes, not global app state. Test labels with 5 representative users — if any misinterpret the meaning, revise.
4. **Visual undo history for complex builders** — allow users to see what each Ctrl+Z will reverse. Always pair icons with text labels for accessibility and clarity.
5. **Session vs. persistent undo** — undo typically scoped to current session; version history (UX-423) for cross-session. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Undo (nngroup.com)
- Nielsen Norman Group — User Control and Freedom (nngroup.com)
