---
id: UX-529
title: Prioritized Work Queue with Status Visibility
category: Workflow & Step Processes
subcategory: Task Continuity
tags: [workflow, content-priority, feedback, discoverability]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Task continuity patterns apply whenever users need to resume interrupted workflows"
---

# UX-529 — Prioritized Work Queue with Status Visibility

**Category:** Workflow & Step Processes · Work Management
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Approver's work queue:
  ┌──────────────────────────────────────────────────┐
  │  My Approvals  (8 pending)          [Sort: Urgent]│
  ├──────────────────────────────────────────────────┤
  │  🔴 Expense #ER-047  Sarah C.  $8,500  3 days old │
  │  🔴 PO #PO-201       Mark W.   $12,000 2 days old │
  │  🟡 Expense #ER-051  James T.  $450    1 day old  │
  │  🟡 Expense #ER-052  Lisa K.   $320    1 day old  │
  │  ○  Expense #ER-053  John S.   $75     Today      │
  └──────────────────────────────────────────────────┘
  🔴 = urgent (SLA approaching)  🟡 = pending  ○ = new
```

---

## Context

Users with approval or review responsibilities need to manage a queue of work items with different priorities and ages. Without visibility into priority, urgency, and status, important items get missed and SLAs are violated.

## What & Why

A prioritized work queue:
- Shows all pending work in a single view (not scattered across emails)
- Surfaces the most urgent items at the top
- Makes aging/SLA status visible without manual checking
- Supports both scan (overview) and act (take action on specific items)

Priority signals:
- Time since submission (how long has this been waiting?)
- SLA threshold proximity (will it breach a deadline soon?)
- Monetary value (high-value items may warrant faster turnaround)
- Explicit priority flagging (submitter marked as urgent)

## How to Implement

1. **Single queue view** — all pending items for the current user in one list. Apply this consistently across all instances in the interface to build user expectations.
2. **Priority sorting default** — most urgent at top based on age and SLA. Document the rationale for the default so future designers understand the decision.
3. **Age/urgency indicators** — color coding or icons for items approaching or past SLA. Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.
4. **Quick action from queue** — "Approve" / "Reject" / "View details" without leaving the queue. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
5. **Batch actions** — approve/reject multiple queue items at once. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
6. **SLA configuration** — admins set expected turnaround times per workflow type. Apply this consistently across all instances in the interface to build user expectations.
7. **Escalation alerts** — notification to manager when items breach SLA. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Work Queue Design (nngroup.com)
- Nielsen Norman Group — Dashboard Design for Task Management (nngroup.com)
