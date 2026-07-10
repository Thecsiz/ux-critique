---
id: UX-424
title: Visible Drag Affordances and Drop Zone Feedback
category: Interaction Patterns
subcategory: Selection & Input
tags: [affordance, feedback]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Selection and input patterns apply to most products with interactive data manipulation"
---

# UX-424 — Visible Drag Affordances and Drop Zone Feedback

**Category:** Interaction Patterns · Direct Manipulation
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Default state (drag handle visible):
  ┌──────────────────────────────────────────┐
  │ ⠿  Task A  High   In Progress            │ ← drag handle
  │ ⠿  Task B  Med    To Do                  │
  │ ⠿  Task C  Low    Done                   │
  └──────────────────────────────────────────┘

During drag (ghost + drop zone):
  ┌──────────────────────────────────────────┐
  │ ⠿  Task A  (ghost, 50% opacity, dragging)│
  │ ════════════════════════════════════════ │ ← drop zone highlight
  │ ⠿  Task B  Med    To Do                  │
  │ ⠿  Task C  Low    Done                   │
  └──────────────────────────────────────────┘
```

---

## Context

Drag-and-drop is powerful for reordering, organizing, and moving items between containers. But without clear affordances (drag handles) and drop zone feedback, users don't know what's draggable or where they can drop — leading to failed attempts and frustration.

## What & Why

Two critical moments in drag-and-drop UX:
1. **Before drag**: the user must know the item is draggable
2. **During drag**: the user must see valid drop targets highlighted

Without affordances, users try to drag items that can't be dragged. Without drop zone feedback, users drop items in wrong places or abandon the drag.

## How to Implement

**Drag affordances:**
1. **Drag handle icon** (⠿ or ≡): visible on hover or always visible for reorderable lists.
2. **Cursor change**: `cursor: grab` on hover over handle, `cursor: grabbing` during drag.
3. **Visual treatment on drag start**: slight elevation (shadow) or opacity reduction.

**During drag:**
4. **Ghost image**: semi-transparent copy of the dragged item follows the cursor.
5. **Drop zone highlighting**: valid targets illuminate with a colored border or background when the dragged item enters their zone.
6. **Insertion indicator**: for list reordering, show a blue line between items indicating where the item will drop.
7. **Invalid drop feedback**: cursor change (`cursor: no-drop`) over non-valid targets.

**On drop:**
8. **Snap animation**: items smoothly move to their new positions (200ms).
9. **Optimistic update**: immediately show the new order; sync to server in background.

## Sources

- Nielsen Norman Group — Drag and Drop (nngroup.com)
- Google Material Design — Drag (m3.material.io)
