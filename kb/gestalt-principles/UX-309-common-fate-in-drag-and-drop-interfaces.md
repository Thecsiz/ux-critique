---
id: UX-309
title: "Common Fate in Drag-and-Drop Interfaces"
category: Gestalt Principles
subcategory: Common Fate
tags: [common-fate, affordance, bulk-actions, animation]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Common fate (coordinated motion) signals grouping in animated, filtered, or transition-heavy UIs"
related:
  - id: UX-311
    type: deepens
---

# UX-309 — Common Fate in Drag-and-Drop Interfaces

**Category:** Gestalt Principles · Common Fate
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
MULTI-SELECT DRAG — Common Fate signals grouped selection

Step 1: User selects 3 items
┌──────────────────────────────┐
│  ☑ Document A  ←─ selected   │
│  ☑ Document B  ←─ selected   │
│  ☐ Document C                │
│  ☑ Document D  ←─ selected   │
└──────────────────────────────┘

Step 2: User drags — ALL selected items move together
┌──────────────────────────────┐
│  [Document A]                │
│  [Document B]  ──────────►  Folder X
│  [Document D]                │
│  ↑ move in lockstep          │
│    = perceived as one unit   │
│                              │
│  Document C stays put        │
└──────────────────────────────┘

Ghost preview shows count:  📄 3 items
```

---

## Context

Drag-and-drop interfaces rely on Common Fate to communicate which items are part of a selection. When a user drags a selected group, all members of that group must move in perfect synchrony — any lag or independent movement breaks the perceptual bond and makes the selection feel unstable.

This is critical in file managers, kanban boards, design tools (Figma, Sketch), and list reordering interfaces.

---

## What & Why

Common Fate in drag-and-drop serves two functions:

1. **Confirms selection membership** — when dragging begins and multiple items move together, users immediately understand what they've selected. Any item that doesn't move with the group is perceptually excluded.

2. **Signals drop target validity** — if a drop target highlights while items hover over it, that target's visual change happens at the same time as the drag position changes — synchronized motion creates a causal bond between the dragged items and the potential destination.

Anti-pattern: dragging one item while the rest "snap" or animate to their new positions asynchronously during the drag. This creates uncertainty about whether the drag is working.

---

## How to Implement

1. **Lock selected item transforms together** — In React DnD, Dnd-kit, or custom drag implementations, calculate the delta transform once and apply it identically to all selected items.

2. **Ghost/preview** — Show a composite ghost image or an item count badge (📄 3 items) to reinforce that multiple items travel as a unit.

3. **Snap all on drop** — When dropped, all items should resolve to their new positions with the same easing curve and duration. No item should "arrive" before others.

4. **Highlight group on hover** — When a cursor hovers over any item in a multi-selection, highlight the entire selection — not just the hovered item.

5. **Drop zone feedback** — When the dragged group hovers over a valid drop zone, that zone's state should change instantly and remain changed while the group is present (Common Fate between group position and zone state).

---

## Sources

- Max Wertheimer — Gestalt motion grouping (1912)
- Nielsen Norman Group — "Drag-and-Drop: How to Design for Ease of Use" (nngroup.com)
- dnd-kit documentation — multi-select patterns (dndkit.com)
