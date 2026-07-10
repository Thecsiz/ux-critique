---
id: UX-419
title: Soft Delete / Trash Pattern for Recoverable Deletion
category: Interaction Patterns
subcategory: Decision Support
tags: [undo]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard interaction convention — users expect this behavior in all interactive interfaces"
---

# UX-419 — Soft Delete / Trash Pattern for Recoverable Deletion

**Category:** Interaction Patterns · Destructive Actions
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Delete action:
  ┌───────────────────────────────────────────────────┐
  │ ✓ Invoice #1042 moved to Trash          [Undo] ✕  │ ← Toast, 5s
  └───────────────────────────────────────────────────┘
  (No confirmation dialog — undo is the safety net)

Trash / Archive view:
  ┌───────────────────────────────────────────────┐
  │ Trash                        [Empty Trash]    │
  │ Items are permanently deleted after 30 days   │
  ├───────────────────────────────────────────────┤
  │ Invoice #1042  Deleted Mar 1   [Restore] [✗]  │
  └───────────────────────────────────────────────┘
```

---

## Context

Permanent deletion with a confirmation dialog ("Are you sure?") is friction-heavy for experienced users and still doesn't prevent accidental deletion. Soft delete moves items to a trash/archive state first, allowing recovery — with undo as the immediate safety net.

## What & Why

Two benefits of soft delete:
1. **Eliminates confirmation dialogs** for common delete actions — undo is available immediately
2. **Enables recovery** after a delay (30–90 days before permanent deletion)

This reduces friction for the 99% case (intentional deletion) while providing a recovery path for the rare error case. It also builds user confidence — knowing deletion is recoverable makes users less hesitant to act.

## How to Implement

1. **Immediate toast with Undo** — 5–10 second window to immediately reverse. Apply this consistently across all instances in the interface to build user expectations.
2. **Soft-delete state** — mark the record as deleted in the database; exclude from normal queries. Apply this consistently across all instances in the interface to build user expectations.
3. **Trash/Deleted section** — in the app: accessible via navigation or filter. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
4. **Restore action** — one-click restore moves the item back to active state. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
5. **Permanent deletion** — either on explicit "Delete Permanently" action or after N days automatically. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
6. **Email notification for significant deletions** — "Your project 'Acme Redesign' was deleted. Restore it here.". Apply this consistently across all instances in the interface to build user expectations.
7. **Admin recovery** — even after the user's trash is emptied, maintain a super-admin recovery window. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Preventing User Errors (nngroup.com)
- Nielsen Norman Group — Confirmation Dialogs (nngroup.com)
