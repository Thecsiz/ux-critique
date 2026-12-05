---
id: UX-398
title: Direct Manipulation — Act Directly on UI Elements
category: Interaction Patterns
subcategory: Selection & Input
tags: [affordance]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard interaction convention — users expect this behavior in all interactive interfaces"
---

# UX-398 — Direct Manipulation — Act Directly on UI Elements

**Category:** Interaction Patterns · Interaction Models
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Indirect manipulation:
  Select row → open dialog → change priority → save → close

✓ Direct manipulation:
  ┌─────────────────────────────────────┐
  │  Task A  ⠿ [drag handle]  High ▾   │ ← drag to reorder
  │  Task B  ⠿              Medium ▾   │ ← click dropdown to change
  │  Task C  ⠿               Low ▾    │
  └─────────────────────────────────────┘
  [1] Act on the element itself — no dialog needed
```

---

## Context

Early software required users to describe what they wanted through commands or dialogs, then wait for the result. Direct manipulation inverts this: users act on the objects themselves, with immediate visible feedback.

## What & Why

Ben Shneiderman's principles of direct manipulation (1983):
1. **Continuous representation** of objects and actions
2. **Physical actions** (pointing, dragging) instead of complex syntax
3. **Rapid, incremental, reversible operations**
4. **Immediate feedback** at every step

Direct manipulation produces:
- Lower learning curves (physical metaphors are intuitive)
- Faster task completion
- Fewer errors
- Greater sense of control

Examples: drag-and-drop reordering, inline text editing, resize handles, color pickers, sliders, canvas manipulation in design tools.

## How to Implement

1. **Inline editing** — click a field to edit it in place (vs. opening a separate form). Apply this consistently across all instances in the interface to build user expectations.
2. **Drag-to-reorder** — list items with drag handles; visual feedback during drag (ghost element, drop target highlight). Always pair icons with text labels for accessibility and clarity.
3. **Resize handles** — visible on selection, draggable. Apply this consistently across all instances in the interface to build user expectations.
4. **Direct selection** — click to select, then act on the selection. Apply this consistently across all instances in the interface to build user expectations.
5. **Immediate feedback** — changes appear instantly as the user acts (not after a submit). Show feedback within 400ms of the user action to maintain the perception of direct manipulation.
6. **Reversibility** — all direct manipulation actions should be undoable. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
7. **Show affordances** — drag handles, hover states, cursor changes signal what's directly manipulable. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Direct Manipulation (nngroup.com)
- Don Norman — The Design of Everyday Things
- Ben Shneiderman — Direct Manipulation: A Step Beyond Programming Languages (1983)
