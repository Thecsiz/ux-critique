---
id: UX-524
title: Delegation and Backup Approvers
category: Workflow & Step Processes
subcategory: Approval Workflows
tags: [workflow]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Workflow technique relevant for complex multi-stage processes with branching or conditional steps"
---

# UX-524 — Delegation and Backup Approvers

**Category:** Workflow & Step Processes · Approval Workflows
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
Out-of-office delegation:
  ┌──────────────────────────────────────────────────┐
  │  Sarah Chen — Approval Settings                  │
  │  ─────────────────────────────────────────────── │
  │  Out of office: [Mar 10] to [Mar 17]             │
  │  Delegate to: [Mark Wilson ▾]                    │
  │  ☑ Notify me of delegated approvals              │
  │  [Save delegation]                               │
  └──────────────────────────────────────────────────┘

Approval queue with delegate indicator:
  [Delegated from Sarah Chen] 3 pending approvals
```

---

## Context

Approval workflows fail when approvers are unavailable — on leave, traveling, or temporarily unreachable. Delegation and backup approver mechanisms ensure workflows don't stall when the designated approver is absent.

## What & Why

Without delegation:
- Approval requests queue indefinitely while the approver is away
- Submitters escalate manually (emails, Slack, calls)
- Time-sensitive processes miss deadlines

Delegation mechanisms:
- **Out-of-office delegation**: approver sets a date range + delegate before going out
- **Automatic escalation**: if not approved within N days, routes to manager
- **Backup approvers**: pre-defined secondary approver for each role

## How to Implement

1. **Delegation settings in profile** — "Out of office" date range + delegate selection. Apply this consistently across all instances in the interface to build user expectations.
2. **Automatic notification** — when delegation activates, notify the delegate and confirm to the approver. Apply this consistently across all instances in the interface to build user expectations.
3. **Delegated items labeled** — delegate sees approvals with "Delegated from [Name]" indicator. Test labels with 5 representative users — if any misinterpret the meaning, revise.
4. **Auto-escalation rules** — configurable escalation trigger (e.g., no action in 5 business days). Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
5. **Admin override** — admins can manually reassign stuck approvals. Apply this consistently across all instances in the interface to build user expectations.
6. **Audit trail** — all delegated approvals logged with delegation context.

## Sources

- Nielsen Norman Group — Workflow UX (nngroup.com)
