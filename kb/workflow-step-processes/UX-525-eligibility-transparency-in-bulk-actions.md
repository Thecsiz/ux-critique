---
id: UX-525
title: Eligibility Transparency in Bulk Actions
category: Workflow & Step Processes
subcategory: Bulk Operations
tags: [bulk-actions, workflow, transparency, graceful-degradation, feedback]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Bulk operations are expected in any B2B product where users manage collections of records"
---

# UX-525 — Eligibility Transparency in Bulk Actions

**Category:** Workflow & Step Processes · Bulk Operations
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Bulk action with ineligible items:

Selected: 12 invoices
Action: "Mark as Paid"

Before confirmation:
  ╭───────────────────────────────────────────────╮
  │  Mark as Paid                                 │
  │  ─────────────────────────────────────────    │
  │  ✓  9 invoices will be marked as paid        │
  │  ✗  3 invoices cannot be changed:            │
  │     • 2 are already paid                     │
  │     • 1 is in pending approval               │
  │                                               │
  │  [Cancel]    [Mark 9 as Paid — skip 3]       │
  ╰───────────────────────────────────────────────╯
```

---

## Context

When users apply a bulk action to a selection, some items may be ineligible (already in the target state, lacking permissions, or in a state that prevents the action). Without transparency, users are surprised when the action fails on some items or silently skips them.

## What & Why

Eligibility transparency:
- Shows users how many items will be affected vs. skipped before confirming
- Explains why ineligible items can't be affected
- Allows users to make an informed decision to proceed or reconsider

Two approaches:
1. **Pre-action preview**: before committing, show the eligibility breakdown (preferred for high-stakes operations)
2. **Post-action summary**: after completing, show what succeeded and what was skipped (acceptable for low-stakes)

The pre-action preview is more trustworthy — users are informed before the irreversible action, not after.

## How to Implement

1. **Calculate eligibility server-side** — before presenting the confirmation. Show feedback within 400ms of the user action to maintain the perception of direct manipulation.
2. **Show eligible count vs. ineligible count** — in the confirmation dialog. Show feedback within 400ms of the user action to maintain the perception of direct manipulation.
3. **Explain each reason for ineligibility** — (brief, grouped by reason). Aim for 3-5 items per group — this aligns with working memory capacity limits.
4. **Two-action confirmation** — "Proceed with N eligible" (proceed despite skips) or "Cancel" (review selection).
5. **Post-action results** — show summary of what was done and what was skipped with reasons. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
6. **Download skipped items report** — for large bulk operations. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Bulk Operations (nngroup.com)
- Baymard Institute — Bulk Action UX (baymard.com)
