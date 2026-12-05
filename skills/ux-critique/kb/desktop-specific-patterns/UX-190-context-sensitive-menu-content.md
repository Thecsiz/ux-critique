---
id: UX-190
title: Context-Sensitive Menu Content
category: Desktop-Specific Patterns
subcategory: Menus & Navigation
tags: [affordance, customization, bulk-actions, feedback, desktop]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard desktop interaction pattern — expected by all users of keyboard-and-mouse interfaces"
---

# UX-190 — Context-Sensitive Menu Content

**Category:** Desktop-Specific Patterns · Menus & Navigation
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
SINGLE FILE SELECTED           MULTIPLE FILES SELECTED
┌─────────────────────┐        ┌─────────────────────────┐
│ Open                │        │ Open All          (3)   │
│ Open With...    ▶   │        │ ──────────────────────  │
│ Rename          F2  │        │ Cut              Cmd+X  │
│ Get Info   Cmd+I    │        │ Copy             Cmd+C  │
│ ─────────────────── │        │ ─────────────────────── │
│ Cut            ⌘X   │        │ Compress (3 items)      │
│ Copy           ⌘C   │        │ ─────────────────────── │
│ ─────────────────── │        │ Delete All        [!]   │
│ Delete          [!] │        └─────────────────────────┘
└─────────────────────┘
  [1] single-item actions       [2] multi-item actions surfaced
```

---

## Context
Any desktop application where users can select and interact with objects — file managers, design tools, project management apps, data tables. The context menu must reflect current selection state.

## What & Why
A context menu that ignores selection state is broken. If a user selects 10 items and right-clicks, they expect actions that apply to all 10 — not a single-item menu that would apply only to the item under the cursor. Presenting single-item actions when multiple items are selected leads to unintended operations and data loss.

Context-sensitivity goes beyond selection count:
- **Object type**: right-clicking an image should offer image-specific actions (Resize, Crop, Set as Cover) that don't appear when right-clicking text
- **State**: a published document should offer "Unpublish" where a draft offers "Publish"
- **Permission**: actions the user doesn't have permission to perform should be hidden or disabled (not removed — see UX-225)
- **Relationship**: right-clicking a linked item might offer "Go to source" that a standalone item doesn't have

This is the Nielsen heuristic of "match between system and the real world" applied to menus: the system should speak the user's language at the moment of interaction.

macOS Finder is the canonical reference: right-clicking one file, multiple files, a folder, a volume, and an alias all produce different menu content — yet each menu feels immediately correct because it matches the nature of the selected object.

## How to Implement
1. **Define menu profiles per object type** — what actions apply to a file? an image? a folder? a record? a selection of mixed types?. Support Shift+click for range selection and Ctrl/Cmd+click for toggle across all multi-select interfaces.
2. **Define selection-count variants** — single vs. multi-select produce different menus — test all combinations. Support Shift+click for range selection and Ctrl/Cmd+click for toggle across all multi-select interfaces.
3. **Build a menu factory** — a function that takes (objectType, selectionCount, userPermissions, objectState) and returns the correct menu configuration. Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.
4. **Handle mixed selections** — when multiple types are selected, show only the intersection of their available actions. Support Shift+click for range selection and Ctrl/Cmd+click for toggle across all multi-select interfaces.
5. **Use plural labels for multi-select** — "Delete Items (5)" not "Delete". Support Shift+click for range selection and Ctrl/Cmd+click for toggle across all multi-select interfaces.
6. **Test context menus for** — every object type × every state combination. Limit to 5-7 most relevant actions for the target element type, organized by frequency of use.

## Sources
- Apple Human Interface Guidelines: Context Menus — developer.apple.com/design/human-interface-guidelines/context-menus
- Nielsen Norman Group: 10 Usability Heuristics — nngroup.com/articles/ten-usability-heuristics
- Microsoft Fluent Design: Menus — fluent2.microsoft.design/components/menu
