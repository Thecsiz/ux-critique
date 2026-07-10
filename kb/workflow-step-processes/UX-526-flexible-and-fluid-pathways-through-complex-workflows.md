---
id: UX-526
title: Flexible and Fluid Pathways Through Complex Workflows
category: Workflow & Step Processes
subcategory: Workflow Design
tags: [workflow]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Workflow technique relevant for complex multi-stage processes with branching or conditional steps"
---

# UX-526 — Flexible and Fluid Pathways Through Complex Workflows

**Category:** Workflow & Step Processes · Workflow Design
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
✗ Rigid linear workflow (must complete in order):
  Step 1 → Step 2 → Step 3 → Step 4

✓ Flexible workflow (complete steps in any order):
  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐
  │Step 1│  │Step 2│  │Step 3│  │Step 4│
  │Done ✓│  │ 60%  │  │ Skip │  │ Todo │
  └──────┘  └──────┘  └──────┘  └──────┘
  "Complete required sections in any order.
   Required: Steps 1, 2, 4 · Optional: Step 3"
```

---

## Context

Complex real-world workflows often can't be completed linearly in one session — the user may need to gather information, involve others, or work on sections in non-sequential order. Rigid step-by-step wizards create frustration when users need to skip ahead, return to previous steps, or complete sections asynchronously.

## What & Why

Flexible workflows acknowledge that:
- Real work is non-linear
- Users may have different information available at different times
- Some sections can be delegated or completed later
- Forcing a linear path often requires users to enter placeholder data just to advance

Flexible pathway design:
- Shows all sections as navigable, not locked
- Marks required vs. optional sections
- Allows completion in any order
- Aggregates progress across all sections
- Enables partial save at any point

## How to Implement

1. **Section-based layout** — show all sections as cards or tabs, not a linear step wizard. Show clear step indicators so users know where they are in the process and how many steps remain.
2. **Progress per section** — show completion status on each section independently. Show clear step indicators so users know where they are in the process and how many steps remain.
3. **Required/optional labeling** — clear visual distinction between required sections and optional. Test labels with 5 representative users — if any misinterpret the meaning, revise.
4. **Overall readiness indicator** — "3 of 5 required sections complete — ready to submit when all done.". Apply this consistently across all instances in the interface to build user expectations.
5. **Auto-save** — all changes saved automatically so users can stop and resume. Apply this consistently across all instances in the interface to build user expectations.
6. **Submit gating**: the final submit is only enabled when all required sections are complete; optional sections show as available but not blocking.

## Sources

- Nielsen Norman Group — Complex Form Design (nngroup.com)
- Nielsen Norman Group — Wizard Design (nngroup.com)
