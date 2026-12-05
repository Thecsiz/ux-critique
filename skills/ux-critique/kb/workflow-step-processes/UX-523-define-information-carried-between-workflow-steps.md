---
id: UX-523
title: Define Information Carried Between Workflow Steps
category: Workflow & Step Processes
subcategory: Wizard Design
tags: [workflow, multi-step-form]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Workflow pattern applicable to most products with sequential tasks, wizards, or guided flows"
---

# UX-523 — Define Information Carried Between Workflow Steps

**Category:** Workflow & Step Processes · Wizard Design
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Multi-step flow with state carried:
  Step 1: Select Project
  [Acme Corp Redesign ●]

  Step 2: (Project context carried)
  ┌──────────────────────────────────────────┐
  │  Add Task to: Acme Corp Redesign         │ ← [1] Context visible
  │  Task name: [______________]             │
  └──────────────────────────────────────────┘

  Step 3: Confirm
  ┌──────────────────────────────────────────┐
  │  Adding to Acme Corp Redesign            │ ← context still visible
  │  Task: "Finalize wireframes"             │
  │  [Back]              [Create Task]       │
  └──────────────────────────────────────────┘
[1] Project selection from Step 1 visible in Step 2 and 3
```

---

## Context

Multi-step workflows require information from earlier steps to inform later steps. Failing to display this context means users lose their frame of reference, must remember earlier choices without visual support, and may not realize when they've made an error in a previous step.

## What & Why

Information that should be carried between steps:
- **Primary entity context**: what record/project/person this workflow is about
- **Key decisions made**: choices from earlier steps that affect later options
- **Progress summary**: what's been decided so far

When context is not carried:
- Users forget what they selected in earlier steps
- Step 3 fields may conflict with Step 1 choices (visible only on review)
- Users submit then realize the context was wrong

## How to Implement

1. **Identify key decisions per step** — and which later steps depend on them. Show clear step indicators so users know where they are in the process and how many steps remain.
2. **Display context at top of each step** — "Adding to: [Project]" in a subtle, non-editable summary. Test labels with 5 representative users — if any misinterpret the meaning, revise.
3. **Review/confirm step** — always show a complete summary of all inputs before the final action.
4. **Allow back-navigation** — to change earlier choices; update dependent fields when context changes. Test labels with 5 representative users — if any misinterpret the meaning, revise.
5. **Auto-propagate from context** — if starting a workflow from an entity page, pre-populate the entity in Step 1. Test labels with 5 representative users — if any misinterpret the meaning, revise.
6. **Persistent step summary panel** — for complex workflows (shows decisions from all previous steps). Show clear step indicators so users know where they are in the process and how many steps remain.

## Sources

- Nielsen Norman Group — Wizard Design Guidelines (nngroup.com)
- Baymard Institute — Multi-Step Checkout (baymard.com)
