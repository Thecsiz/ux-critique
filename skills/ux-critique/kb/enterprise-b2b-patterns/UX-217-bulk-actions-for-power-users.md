---
id: UX-217
title: Bulk Actions for Power Users
category: Enterprise & B2B Patterns
subcategory: Admin & Configuration
tags: [bulk-actions, power-users, enterprise, simplicity]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Enterprise-critical pattern — required for any B2B product handling roles, data, or compliance"
related:
  - id: UX-410
    type: complements
  - id: UX-033
    type: complements
---

# UX-217 — Bulk Actions for Power Users

**Category:** Enterprise & B2B Patterns · Power User Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
BULK ACTION FLOW
Step 1: Select items
┌────────────────────────────────────────────────────────────────┐
│ ☑ Select all (47)   ☑ Acme Corp   ☑ Globex   ☐ Initech ...   │
└────────────────────────────────────────────────────────────────┘

Step 2: Contextual toolbar appears
┌────────────────────────────────────────────────────────────────┐
│ ✓ 3 selected  [Assign ▾] [Tag ▾] [Move to ▾] [Archive] [🗑]   │
│                                              [✕ Deselect all] │
└────────────────────────────────────────────────────────────────┘

Step 3: Confirmation for destructive actions
┌─────────────────────────────────────────┐
│ Archive 3 records?                      │
│ This will move them to the archive.     │
│ [Cancel]               [Archive 3]      │
└─────────────────────────────────────────┘
```

---

## Context
Enterprise applications where users manage large volumes of records — CRMs, project management tools, support ticket systems, e-commerce backends. Users need to apply the same action to many items efficiently.

## What & Why
Bulk operations are the highest-leverage efficiency pattern in data management applications. A user who needs to reassign 50 leads to a new sales rep without bulk actions must do 50 individual operations — each requiring multiple clicks. With bulk actions, the same task is 3 operations: select all, click Assign, choose person.

Nielsen Norman Group research on enterprise workflow efficiency identifies bulk operations as one of the most requested missing features in enterprise products, and one of the highest-satisfaction additions when implemented correctly.

Critical design decisions:

**Select all vs. select page**: "Select all 47" should select across all pages, not just the current visible page. A "select all on this page" option may also be needed. The count must always be visible.

**Confirmation for destructive actions**: Delete and Archive require confirmation. The confirmation shows the count: "Archive 3 records?" not "Archive records?" The count makes the scope explicit.

**Undo for destructive bulk actions**: if technically feasible, bulk operations should be undoable for a short window (30–60 seconds). A toast notification with an "Undo" link prevents catastrophic mistakes.

**Partial success handling**: if a bulk action fails for some records (e.g., permission denied for 2 of 10), the UI must clearly report what succeeded and what failed — not silently ignore failures.

## How to Implement
1. **Add checkboxes to list/table rows** — visible on hover or always visible depending on context. Allow users to resize, reorder, and toggle column visibility, persisting their layout preferences across sessions.
2. **"Select all" checkbox in header** — distinct behavior for "select all on page" vs. "select all records". Support Shift+click for range selection and Ctrl/Cmd+click for toggle across all multi-select interfaces.
3. **Show selection count persistently** — when anything is selected. Store per user account so configurations survive across sessions, devices, and browser clears.
4. **Display contextual bulk action** — toolbar on first selection (see UX-192). Group related actions with visual dividers and limit visible items to 7-9 to prevent cognitive overload.
5. **Confirmation dialog for Archive, Delete** — shows count, action, and consequence. Include timestamp, user identity, action type, affected entity, and before/after values for every logged event.
6. **Post-action toast with undo** — option (where feasible). Provide at minimum a 5-10 second undo window via toast notification, plus Ctrl+Z keyboard support.
7. **Partial success report** — "10 updated, 2 failed (no permission) — [View failed]". Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.

## Sources
- Nielsen Norman Group: Bulk Actions Checklist — nngroup.com/articles/bulk-action-checklist
- Atlassian Design System: Bulk editing — atlassian.design
- Salesforce Lightning Design System: Selection and bulk actions — lightningdesignsystem.com
