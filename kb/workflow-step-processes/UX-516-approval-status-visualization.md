---
id: UX-516
title: Approval Status Visualization
category: Workflow & Step Processes
subcategory: Approval Workflows
tags: [workflow, feedback, data-visualization, progress-indicator]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Approval workflows appear in most B2B products handling procurement, publishing, or compliance"
---

# UX-516 — Approval Status Visualization

**Category:** Workflow & Step Processes · Approval Workflows
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Approval chain visualization:
  ┌──────────────────────────────────────────────────────────┐
  │  Expense Report #ER-2024-047                             │
  │                                                          │
  │  ✓ Submitted     ✓ Manager     ◌ Finance     ○ Approved  │
  │    Mar 1           Mar 2         Pending       —         │
  │                                                          │
  │  Current: Awaiting Finance Director approval             │
  │  Submitted to: finance-approvals@company.com            │
  └──────────────────────────────────────────────────────────┘
  ✓ = completed  ◌ = current/pending  ○ = future
```

---

## Context

Multi-step approval workflows require submitters to know exactly where their request is in the process. Without visibility, users submit again thinking it was lost, or escalate prematurely because they can't see it's in review.

## What & Why

Approval status visualization serves both the submitter and the approver:
- **Submitters** see progress and expected next steps without emailing for updates
- **Approvers** see what's in their queue and the full context of what they're approving
- **Managers** see pipeline state and identify bottlenecks

Key information to show:
- All steps in the approval chain (even future ones)
- Which step is current
- Timestamps for completed steps
- Who is responsible at the current step
- Estimated or required completion date

## How to Implement

1. **Visual step indicator** — completed, current, and pending steps clearly differentiated. Always pair icons with text labels for accessibility and clarity.
2. **Timestamp** — each completed step. Show clear step indicators so users know where they are in the process and how many steps remain.
3. **Named approvers** — show who approved, not just "Manager.". Apply this consistently across all instances in the interface to build user expectations.
4. **Current actor visibility** — "Waiting for: Jennifer Walsh, Finance Director.". Apply this consistently across all instances in the interface to build user expectations.
5. **History log** — below the visual indicator, a timestamped activity log of all actions taken. Always pair icons with text labels for accessibility and clarity.
6. **Notification integration** — approver receives notification; submitter notified on status changes. Apply this consistently across all instances in the interface to build user expectations.
7. **Escalation timer** — show how long the current step has been pending. Show clear step indicators so users know where they are in the process and how many steps remain.

## Sources

- Nielsen Norman Group — Status-Feedback Mechanisms (nngroup.com)
- Nielsen Norman Group — Workflow UX (nngroup.com)
