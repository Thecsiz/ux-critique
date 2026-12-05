---
id: UX-520
title: Conditional Branching in Workflows
category: Workflow & Step Processes
subcategory: Workflow Design
tags: [forms, workflow]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Workflow technique relevant for complex multi-stage processes with branching or conditional steps"
---

# UX-520 — Conditional Branching in Workflows

**Category:** Workflow & Step Processes · Workflow Design
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
┌──────────────────────────────────────────────────────────┐
│ Form with conditional branching:                         │
│   Step 1: Expense Type                                   │
│   [Travel ●]  [Equipment ○]  [Other ○]                   │
│                                                          │
│   → If Travel selected:                                  │
│   Step 2a: Trip Details (destination, dates, purpose)    │
│   Step 3a: Travel Policy Acknowledgment                  │
│                                                          │
│   → If Equipment selected:                               │
│   Step 2b: Equipment Category + Asset Tag                │
│   Step 3b: IT Approval Required                          │
│                                                          │
│ Shows only the path relevant to the current selection.   │
│ Never shows all branches simultaneously.                 │
└──────────────────────────────────────────────────────────┘
```

---

## Context

Complex workflows have paths that diverge based on user choices. Showing all possible branches simultaneously overwhelms users. Conditional branching reveals only the path relevant to the user's current choices — dynamically adapting the workflow to the user's situation.

## What & Why

Conditional branching applies to:
- Multi-type forms (different fields for different expense types)
- Setup wizards (different configurations based on plan/role)
- Approval workflows (different chains based on amount/category)
- Onboarding flows (different paths for different user roles)

The UX principle: **never show the user steps or fields that don't apply to their situation**. Conditional branching is a form of progressive disclosure applied to workflow structure.

## How to Implement

1. **Define the condition**: what attribute determines which path is taken? (type, amount, role)
2. **Design each path**: what steps and fields does each path require?
3. **Show only relevant path**: hide branches that don't apply; don't grey them out.
4. **Step counter adapts**: if path A has 3 steps and path B has 5, the step counter shows the correct total.
5. **Allow path changes**: if the user changes their selection, update the path (with appropriate warning if earlier inputs would be lost).
6. **Visual branch map** (for admins): show all branches in configuration; hide complexity from end users.

## Sources

- Nielsen Norman Group — Dynamic Form Design (nngroup.com)
- Baymard Institute — Checkout Form Design (baymard.com)
