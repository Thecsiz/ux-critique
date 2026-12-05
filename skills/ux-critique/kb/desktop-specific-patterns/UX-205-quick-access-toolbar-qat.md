---
id: UX-205
title: Quick Access Toolbar (QAT)
category: Desktop-Specific Patterns
subcategory: Toolbars & Controls
tags: [desktop, customization, power-users]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Desktop pattern relevant for power-user or professional-grade applications"
---

# UX-205 — Quick Access Toolbar (QAT)

**Category:** Desktop-Specific Patterns · Toolbars & Controls
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
QUICK ACCESS TOOLBAR (above or below ribbon/menu)
┌─────────────────────────────────────────────────────────────────┐
│ [💾][↩][↪][🖨][✂] ▾ Customize...        File Edit View Tools   │
└─────────────────────────────────────────────────────────────────┘
   [1] user-pinned           [2] dropdown to add/remove buttons
   Save Undo Redo Print Cut

CUSTOMIZE DROPDOWN:
┌───────────────────────────────────┐
│ ✓ Save                            │
│ ✓ Undo                            │
│ ✓ Redo                            │
│ ○ New                             │
│ ○ Open                            │
│ ───────────────────────────────── │
│ More Commands...                  │
│ Show Below the Ribbon             │
└───────────────────────────────────┘
```

---

## Context
Feature-rich desktop applications with ribbon toolbars or complex menu structures — office suites, design tools, ERP applications. Users who repeat specific actions constantly and want one-click access regardless of which ribbon tab is active.

## What & Why
The Quick Access Toolbar originated in Microsoft Office 2007 alongside the Ribbon. The problem it solved: the Ribbon is tab-organized, so navigating between tabs to reach frequently used tools in different categories is slow. The QAT sits outside the Ribbon structure, always visible, containing whatever the user has decided to put there.

This is a form of persistent user customization — the user curates their own shortcut bar from the full application command set. It solves the "I use this 50 times a day but it's three clicks away" problem without requiring keyboard shortcut memorization.

The QAT is appropriate for:
- Applications with ribbon/tab-based toolbars (see UX-208) where the most frequent actions are spread across multiple tabs
- Users with highly repetitive workflows where the same 5–10 actions dominate daily use
- Environments where mouse-primary workflows are standard

It is less appropriate for:
- Applications with simple single-row toolbars (the toolbar itself is already the QAT)
- Applications where keyboard shortcuts cover the same need more efficiently

Microsoft's research during Office 2007 development showed that users' top QAT candidates were nearly always Save, Undo, and Redo — confirming that the highest-frequency actions across all users are the same, even if the second tier varies by role.

## How to Implement
1. **Display a small persistent** — toolbar above or below the primary toolbar/ribbon. Store per user account so configurations survive across sessions, devices, and browser clears.
2. **Pre-populate with 3–5 universal defaults** — Save, Undo, Redo. Store per user account so configurations survive across sessions, devices, and browser clears.
3. **Add a [▾] dropdown** — with "Add to Quick Access Toolbar" for all commands. Group related actions with visual dividers and limit visible items to 7-9 to prevent cognitive overload.
4. **Allow right-click on any** — toolbar/menu item → "Add to Quick Access Toolbar". Group related actions with visual dividers and limit visible items to 7-9 to prevent cognitive overload.
5. **Support position preference** — above or below the ribbon/menu bar. Store per user account so configurations survive across sessions, devices, and browser clears.
6. **Persist customization in user preferences** — survives app restart. Store per user account so configurations survive across sessions, devices, and browser clears.

## Sources
- Microsoft Fluent Design: Toolbar — fluent2.microsoft.design
- Nielsen Norman Group: Toolbars — nngroup.com/articles/ui-toolbars
- Microsoft Office: Quick Access Toolbar documentation — support.microsoft.com
