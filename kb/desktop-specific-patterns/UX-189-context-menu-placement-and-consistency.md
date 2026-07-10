---
id: UX-189
title: Context Menu Placement and Consistency
category: Desktop-Specific Patterns
subcategory: Menus & Navigation
tags: [affordance, design-systems, desktop]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard desktop interaction pattern — expected by all users of keyboard-and-mouse interfaces"
---

# UX-189 — Context Menu Placement and Consistency

**Category:** Desktop-Specific Patterns · Menus & Navigation
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
CONTEXT MENU PLACEMENT LOGIC
                  ┌──────────────────┐
Right-click here →│ Open             │← appears below-right of cursor
                  │ Rename      F2   │
                  │ Duplicate        │
                  │ ──────────────── │
                  │ Cut        Cmd+X │
                  │ Copy       Cmd+C │
                  │ Paste      Cmd+V │
                  │ ──────────────── │
                  │ Delete   ⌫  [!]  │← destructive at bottom, red
                  └──────────────────┘

VIEWPORT EDGE FLIP:  cursor near bottom → menu opens upward [1]
                     cursor near right  → menu opens left   [2]
```

---

## Context
Desktop applications and web applications running in a browser on desktop where right-click context menus are a primary interaction pattern. Any product where users work with files, records, or objects.

## What & Why
Context menus are one of the most efficient interaction patterns in desktop UI: they surface relevant actions without requiring the user to navigate away or scan a toolbar. Power users invoke context menus constantly. For them, the predictability of context menu content and placement is a learned skill — violations cause errors.

**Placement rules** are critical: a menu that appears partially off-screen is unusable. The correct behavior is to detect proximity to viewport edges and flip the menu's opening direction. This mirrors OS-native behavior on both macOS and Windows.

**Consistency rules**: the same object type must always produce the same context menu. A file in a list and a file in a grid view should show identical context menus. This seems obvious but is frequently violated when different teams own different views.

**Ordering conventions**: Apple HIG and Microsoft Fluent both specify that destructive actions (Delete, Remove) appear at the bottom of context menus, separated by a divider. Keyboard shortcuts appear right-aligned next to their actions. Disabled items should be visible but grayed out (not hidden), so users understand capability exists but is currently unavailable.

**Depth**: avoid deeply nested context submenus (>2 levels). Each level adds navigation overhead and the targeting becomes unreliable with mouse movement.

## How to Implement
1. Define a context menu component with smart positioning: calculate available space in all four directions from the click point, open in the direction with most space
2. Use a consistent action order: primary/open action first, secondary actions, divider, cut/copy/paste, divider, destructive last
3. Show keyboard shortcuts right-aligned for all actions that have them
4. Disable (not hide) actions that are unavailable in the current state
5. Ensure the same object type always produces the same menu, regardless of which view triggered it
6. Cap submenu depth at 1 level (one expandable item is acceptable; two is not)
7. Test context menus at all four viewport corners

## Sources
- Apple Human Interface Guidelines: Context Menus — developer.apple.com/design/human-interface-guidelines/context-menus
- Microsoft Fluent Design: Context menus — fluent2.microsoft.design/components/context-menu
- Nielsen Norman Group: Right-Click Context Menus — nngroup.com/articles/right-click-menus
