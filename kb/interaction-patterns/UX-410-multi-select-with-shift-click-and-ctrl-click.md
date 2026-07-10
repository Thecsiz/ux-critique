---
id: UX-410
title: Multi-Select with Shift+Click and Ctrl+Click
category: Interaction Patterns
subcategory: Selection & Input
tags: [bulk-actions, power-users]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Selection and input patterns apply to most products with interactive data manipulation"
related:
  - id: UX-217
    type: complements
---

# UX-410 — Multi-Select with Shift+Click and Ctrl+Click

**Category:** Interaction Patterns · Selection Patterns
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌─────────────────────────────────────────────────┐
│ ☑ Invoice #1042  Acme Corp      $2,400  Due     │ ← selected [1]
│ ☑ Invoice #1043  Acme Corp      $1,200  Paid    │ ← shift+click selects range
│ ☑ Invoice #1044  Beta LLC       $3,100  Due     │ ← selected
│ ☐ Invoice #1045  Gamma Inc      $5,000  Draft   │
├─────────────────────────────────────────────────┤
│ 3 selected  [Mark Paid] [Export] [Archive] [✕]  │ ← [2] Bulk action bar
└─────────────────────────────────────────────────┘
[1] Checkbox visible on hover and when selected
[2] Contextual bulk action toolbar appears on selection
```

---

## Context

Power users working with lists need to perform bulk actions efficiently. The file-manager-style selection model (Shift+Click for range, Ctrl/Cmd+Click for individual additions) is the best-known multi-select pattern — it should be implemented consistently in any list-based UI.

## What & Why

Standard multi-select conventions:
- **Click checkbox**: select/deselect individual item
- **Shift+Click**: select contiguous range from last-selected to clicked item
- **Ctrl/Cmd+Click**: add/remove individual item from existing selection
- **"Select All" checkbox** in header: selects all items on page (see also UX-522 cross-page selection)

When items are selected, a **bulk action toolbar** should appear, replacing or supplementing the normal toolbar with contextually relevant actions for the selection.

This pattern is deeply learned from OS file managers and email clients — matching it reduces the need for any training.

## How to Implement

1. **Show checkboxes on hover** — for list items; show immediately for already-selected items. Apply this consistently across all instances in the interface to build user expectations.
2. **Selection state** — highlighted row background (don't rely on checkbox alone). Violations of this rule should be flagged in design reviews as high-priority issues.
3. **Bulk action bar**: appears at top or bottom of list when items are selected; shows count + available actions.
4. **Shift+Click range** — store the "anchor" item (last explicitly clicked); extend range to clicked item. Apply this consistently across all instances in the interface to build user expectations.
5. **Header checkbox** — indeterminate state (−) when some items selected; checked when all selected. Apply this consistently across all instances in the interface to build user expectations.
6. **Persist selection during filter/sort changes** — when feasible. Show the number of matching results updating in real-time as the user types or selects filters.
7. **Keyboard** — Space to toggle, Arrow keys to navigate, Shift+Arrow to extend selection. Count the total navigation items visible at any level — more than 7 creates cognitive overload.

## Sources

- Nielsen Norman Group — Bulk Actions in Tables (nngroup.com)
- Apple HIG — Selection and Edit Mode (developer.apple.com/design)
