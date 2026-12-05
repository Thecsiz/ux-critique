---
id: UX-245
title: Confirmation Dialogs for Destructive Actions
category: Feedback & Error Handling
subcategory: Error Prevention
tags: [destructive-actions, modal, error-recovery]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Preventing errors before they happen reduces support load and frustration across all flows"
related:
  - id: UX-255
    type: complements
---

# UX-245 — Confirmation Dialogs for Destructive Actions

**Category:** Feedback & Error Handling · Error Prevention
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
CONFIRMATION MODAL ANATOMY:
┌──────────────────────────────────────┐
│  ⚠️  Delete "Project Alpha"?          │
│                                      │
│  This will permanently delete the    │
│  project and all 24 associated       │
│  files. This cannot be undone.       │
│                                      │
│  ┌──────────────┐  ┌──────────────┐  │
│  │    Cancel    │  │ Delete project│  │
│  └──────────────┘  └──────────────┘  │
│       (default)       (destructive,  │
│                        red, right)   │
└──────────────────────────────────────┘

BUTTON PLACEMENT RULE:
  Cancel = left / outlined / neutral
  Confirm = right / filled / danger color

AVOID (friction theater):
┌──────────────────────────────────────┐
│  Are you sure?                       │
│     [Yes]   [No]                     │  ← vague labels
└──────────────────────────────────────┘
```

---

## Context

Destructive actions — delete, archive, remove, revoke, cancel subscription — are irreversible or costly to reverse. A misclick or misread should never silently destroy data. Confirmation dialogs act as the final safety gate between user intent and irreversible consequence.

## What & Why

Confirmation dialogs serve two functions: preventing accidental actions and ensuring informed consent. Without them, a single errant click can delete months of work. With poorly designed ones (vague labels, pre-selected "confirm"), they become noise that trains users to click through without reading.

Effective confirmation dialogs must:
- Be specific about what will be destroyed and what the consequence is
- Use action-labeled buttons ("Delete project", not "Yes")
- Make Cancel the path of least resistance (leftmost, visually neutral)
- Reserve this pattern for truly destructive actions — overuse causes habituation

## How to Implement

1. **Name the object** — "Delete 'Project Alpha'" not "Delete item." Specificity forces comprehension.
2. **State consequences** — Mention what will be lost and whether it's reversible. "This cannot be undone" or "Items will move to Trash for 30 days."
3. **Action-labeled confirm button** — Label it with the verb + object: "Delete project," "Remove member," "Cancel subscription."
4. **Destructive visual styling** — Confirm button should use a danger/red color. Cancel should be secondary/outlined.
5. **Cancel = default** — Keyboard focus should default to Cancel, not Confirm. Enter key should not trigger the destructive action.
6. **Don't use for low-stakes actions** — "Are you sure you want to save?" is unnecessary noise.
7. **Consider undo over confirmation** — For moderate-risk actions, undo (see UX-258) is less disruptive than a blocking dialog.

## Sources

- Nielsen Norman Group — "Confirmation Dialog Design" (nngroup.com)
- Nielsen Norman Group — "Error Prevention" (nngroup.com)
