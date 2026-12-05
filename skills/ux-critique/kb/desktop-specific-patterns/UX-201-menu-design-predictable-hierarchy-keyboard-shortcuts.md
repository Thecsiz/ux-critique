---
id: UX-201
title: Menu Design — Predictable Hierarchy, Keyboard Shortcuts
category: Desktop-Specific Patterns
subcategory: Menus & Navigation
tags: [navigation, desktop, keyboard, visual-hierarchy]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard desktop interaction pattern — expected by all users of keyboard-and-mouse interfaces"
---

# UX-201 — Menu Design — Predictable Hierarchy, Keyboard Shortcuts

**Category:** Desktop-Specific Patterns · Menus & Navigation
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
MENU BAR STRUCTURE (macOS/desktop app standard)
┌─────────────────────────────────────────────────────────────────┐
│ File    Edit    View    Insert    Format    Tools    Help        │
└─────────────────────────────────────────────────────────────────┘

FILE MENU EXPANDED:
┌────────────────────────────────┐
│ New                    Cmd+N   │← primary action first
│ New from Template...   Cmd+T   │
│ Open...                Cmd+O   │
│ Open Recent          ▶         │← submenu arrow right-aligned
│ ──────────────────────────── │← divider separates action groups
│ Save                   Cmd+S   │
│ Save As...       Shift+Cmd+S   │
│ Export As...            ▶      │
│ ──────────────────────────── │
│ Close                  Cmd+W   │← destructive actions at bottom
│ Quit                   Cmd+Q   │← app-level actions last
└────────────────────────────────┘
```

---

## Context
Desktop applications with a menu bar — native macOS/Windows apps, or web apps that replicate this convention (Figma, VS Code, Linear). The menu bar is the master map of all application capabilities.

## What & Why
The menu bar is a structured vocabulary of everything an application can do. Its design follows strict conventions that users have internalized across 40+ years of desktop computing. Violating these conventions is not creativity — it's regression.

**Predictable top-level categories**: File, Edit, View, [feature-specific menus], Help. Users have learned to look for "Save" under File, "Undo" under Edit, "Show/Hide panels" under View. Reorganizing this structure forces relearning with no benefit.

**Action grouping with dividers**: Related actions are grouped; unrelated actions are separated by dividers. Within a group, actions follow frequency × workflow order — most frequent or first-in-workflow at top, destructive at bottom.

**Keyboard shortcuts**: Displayed right-aligned next to menu items. Shortcut visibility in menus is the primary mechanism for shortcut discovery (see UX-188). Following platform conventions is non-negotiable.

**Submenu depth**: Limit to one level of submenus. Two levels of submenus require precise mouse control and are universally hated. If content requires two levels, reconsider the information architecture.

**Disabled vs. hidden**: Disabled menu items (grayed out) communicate "this capability exists but isn't available right now." Hidden items communicate "this capability doesn't exist." Hiding available capabilities based on state breaks user mental models. Disable; never hide based on state.

**Ellipsis convention**: Menu items followed by `...` open a dialog requiring additional input before execution. Items without `...` execute immediately. This convention is documented in Apple HIG and must be followed.

## How to Implement
1. **Follow platform-standard top-level menu structure** — File, Edit, View, [App menus], Help. Apply this consistently across all similar interfaces in the application to build predictable user expectations.
2. **Group related actions with dividers** — aim for 3–7 items per group. Show a cursor change (grab or resize handle) on hover to signal the affordance, and provide a keyboard alternative for accessibility.
3. **Display keyboard shortcuts right-aligned** — for all items that have them. Follow platform conventions (Ctrl on Windows, Cmd on Mac) and display shortcuts in tooltips next to their menu equivalents.
4. **Use `...` suffix for** — items that open dialogs. Include timestamp, user identity, action type, affected entity, and before/after values for every logged event.
5. **Disable unavailable actions** — do not hide them based on state. Size primary action targets at minimum 44x44px and use high-contrast fill color to stand out from secondary actions.
6. **Limit submenus to one** — level deep. Apply this consistently across all similar interfaces in the application to build predictable user expectations.
7. **Destructive actions (Delete, Quit,** — Close All) at the bottom of their group, not the top. Target 3-5 items per group to align with working memory capacity limits (Miller's Law).

## Sources
- Apple Human Interface Guidelines: Menus — developer.apple.com/design/human-interface-guidelines/menus
- Microsoft Fluent Design: Menu bar — fluent2.microsoft.design
- Nielsen Norman Group: Menu Usability — nngroup.com/articles/navigation-cognitive-strain
