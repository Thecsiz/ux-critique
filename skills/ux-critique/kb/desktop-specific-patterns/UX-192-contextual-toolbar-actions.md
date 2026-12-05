---
id: UX-192
title: Contextual Toolbar Actions
category: Desktop-Specific Patterns
subcategory: Toolbars & Controls
tags: [desktop, progressive-disclosure, bulk-actions, affordance]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard desktop interaction pattern — expected by all users of keyboard-and-mouse interfaces"
---

# UX-192 — Contextual Toolbar Actions

**Category:** Desktop-Specific Patterns · Toolbars & Controls
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
DEFAULT TOOLBAR (no selection)
┌────────────────────────────────────────────────────────────────────┐
│ [+ New]  [Import]  [Filter ▾]  [Sort ▾]  [View ▾]         [⚙ ⋯] │
└────────────────────────────────────────────────────────────────────┘

CONTEXTUAL TOOLBAR (3 items selected)
┌────────────────────────────────────────────────────────────────────┐
│ ✓ 3 selected  [Assign ▾]  [Tag ▾]  [Archive]  [Delete]   [✕ Clear]│
└────────────────────────────────────────────────────────────────────┘
  [1] toolbar transforms on selection — default actions hidden
  [2] selection count displayed, clear action always present
```

---

## Context
Any desktop application with a list, table, or canvas where users can select one or more items and perform batch operations. The toolbar must respond to selection state.

## What & Why
A toolbar that doesn't respond to selection state forces users to hunt for relevant actions while mentally tracking what they've selected. This cognitive overhead compounds in high-density workflows where users are moving quickly.

Contextual toolbars — popularized by applications like Notion, Airtable, Figma, and Linear — transform the toolbar on selection. The default CRUD-and-filter toolbar is replaced with (or augmented by) selection-aware batch actions. This pattern communicates two things simultaneously: (1) the system acknowledges the selection, and (2) here are the things you can do with it.

The selection count indicator ("3 selected") is essential — it confirms the selection is registered and tells the user the scope of their upcoming action. A "Clear" button prevents users from needing to click away or use keyboard shortcuts to deselect.

Microsoft's Office ribbon pioneered the concept of contextual tab groups (Format, Table Tools, Drawing Tools) that appear only when the relevant object is selected. Apple adopted this in Pages, Keynote, and Numbers. Web apps have adapted this into contextual toolbars and floating action bars.

The action set should include only actions applicable to the *current selection* — not the full action set for that object type. If an action requires single selection, disable it (with explanation) when multiple items are selected.

## How to Implement
1. **Define two toolbar states** — default (global actions) and selection (batch actions). Group related actions with visual dividers and limit visible items to 7-9 to prevent cognitive overload.
2. **On first item selection,** — animate toolbar transition to selection mode. Group related actions with visual dividers and limit visible items to 7-9 to prevent cognitive overload.
3. **Show selection count with** — a clear affordance to deselect all. Support Shift+click for range selection and Ctrl/Cmd+click for toggle across all multi-select interfaces.
4. **Populate batch actions relevant to the selection** — Assign, Tag, Bulk-edit, Archive, Delete. Support Shift+click for range selection and Ctrl/Cmd+click for toggle across all multi-select interfaces.
5. **Disable single-item-only actions with** — tooltip explanation when multiple are selected. Keep content to 1-2 sentences with a concrete example; link to full documentation for complex topics.
6. **Restore default toolbar immediately** — when selection is cleared. Store per user account so configurations survive across sessions, devices, and browser clears.
7. **Persist selection through scrolling** — don't lose selection on scroll events. Store per user account so configurations survive across sessions, devices, and browser clears.

## Sources
- Microsoft Fluent Design: Command Bar — fluent2.microsoft.design/components/command-bar
- Atlassian Design System: Toolbar patterns — atlassian.design
- Nielsen Norman Group: Bulk Actions — nngroup.com/articles/bulk-action-checklist
