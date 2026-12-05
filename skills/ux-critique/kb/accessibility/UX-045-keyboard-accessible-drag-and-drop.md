---
id: UX-045
title: Keyboard-Accessible Drag and Drop
category: Accessibility
subcategory: Keyboard & Focus
tags: [affordance, keyboard, accessibility, wcag]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Accessibility enhancement valuable for specific user populations or interaction contexts"
related:
  - id: UX-043
    type: complements
---

# UX-045 — Keyboard-Accessible Drag and Drop

**Category:** Accessibility · Keyboard
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
Keyboard D&D — Kanban board example
┌──────────────────────────────────────────────────────────┐
│  To Do              In Progress         Done              │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐  │
│  │ ▶ Task A [1] │   │   Task C     │   │   Task D     │  │
│  │   Task B     │   └──────────────┘   └──────────────┘  │
│  └──────────────┘                                         │
│                                                           │
│  Status bar: "Task A selected. Use arrow keys to move.   │
│  Press Enter to drop. Press Escape to cancel." [2]       │
└──────────────────────────────────────────────────────────┘

[1] Item in "grabbed" state — visually indicated (border/highlight)
[2] Live region announces instructions and state changes
```

---

## Context
Apply to any interface using drag and drop for primary functionality: kanban boards, sortable lists, file upload areas, priority reordering, builder interfaces (page builders, email editors), and tree navigation. WCAG 2.1 SC 2.1.1 requires keyboard equivalents for all drag-and-drop functionality. WCAG 2.5.7 (WCAG 2.2) specifically targets dragging movements.

## What & Why
Drag and drop is inherently a mouse-centric interaction. It requires fine motor control over the pointing device — a capability that many users with motor disabilities do not have. Additionally, screen reader users operate primarily via keyboard and cannot initiate drag events.

**WCAG 2.2 SC 2.5.7 (Dragging Movements)** — introduced in WCAG 2.2 — requires that any functionality using a dragging movement can also be accomplished with a single pointer without dragging (e.g., click-to-select + click-to-place). Combined with SC 2.1.1 (Keyboard), this means all drag-and-drop must have non-drag alternatives.

**The interaction model for keyboard D&D:**
The most widely adopted pattern uses a "grab and place" model:
1. User navigates to a draggable item (Tab)
2. Presses Space or Enter to "grab" the item (activates move mode)
3. Uses arrow keys to move the item to target position
4. Presses Enter or Space to confirm placement
5. Presses Escape to cancel and return to original position

**ARIA support:** `aria-grabbed` (deprecated in ARIA 1.1 but still used) and `aria-dropeffect` provide semantic support. The current best practice is to use live regions (`aria-live="polite"`) to announce state during the operation, rather than relying on the deprecated attributes.

**The alternative approach:** For some interfaces, providing a modal/panel alternative for keyboard users is more practical than full keyboard D&D. E.g., "Move item" → dialog with "Move to: [dropdown]" → Confirm. This is acceptable if it provides equivalent functionality.

## How to Implement
1. **Implement Space/Enter to initiate grab.** When a draggable element has focus, pressing Space or Enter enters "move mode." Update `aria-pressed` or `aria-selected` to indicate grabbed state. Apply a visual style change to the item.
2. **Arrow keys move the item.** In a list: Up/Down arrows move item position. In a 2D grid (kanban): Left/Right move between columns, Up/Down within a column. After each movement, announce the new position via `aria-live` region: "Task A moved to position 2 of 4 in In Progress column."
3. **Enter/Space to drop.** Confirm placement. Announce final position. Return focus to the moved item in its new position.
4. **Escape to cancel.** Return item to original position. Announce cancellation. Return focus to the item.
5. **Provide visual state indication.** The grabbed item should visually indicate it's in move mode (border, shadow, color change). Drop target positions should be indicated as the item moves.
6. **ARIA live announcements.** All state changes should be announced: "Grabbed Task A. Use arrow keys to move, Enter to drop, Escape to cancel." / "Task A moved to column 3, position 1." / "Task A dropped in Done column."
7. **Alternative method for complex cases.** If full keyboard D&D is prohibitively complex (physics-based, visual positioning), provide a "Move item" button that opens a dialog with a positional dropdown or input. Document this as the accessible alternative.
8. **Test with keyboard only and with screen readers.** The experience must be operable without a mouse. Screen reader users need full announcements to understand state without visual feedback.

## Sources
- W3C/WAI — WCAG 2.1 SC 2.1.1 Keyboard (w3.org/WAI)
- W3C/WAI — WCAG 2.2 SC 2.5.7 Dragging Movements (w3.org/WAI)
- W3C/WAI — ARIA Authoring Practices — Drag and Drop (w3.org/WAI/ARIA/apg)
- WebAIM — Accessible Drag and Drop (webaim.org)
