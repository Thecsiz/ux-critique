---
id: UX-531
title: Staged Disclosure for Linear Multi-Step Processes
category: Workflow & Step Processes
subcategory: Wizard Design
tags: [progressive-disclosure, multi-step-form, workflow]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Workflow pattern applicable to most products with sequential tasks, wizards, or guided flows"
---

# UX-531 — Staged Disclosure for Linear Multi-Step Processes

**Category:** Workflow & Step Processes · Wizard Design
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Accordion-style staged disclosure:
  ┌──────────────────────────────────────────────────┐
  │  ✓ 1. Account Details    [Edit]                  │ ← completed, collapsed
  │  ▼ 2. Billing Address    [Active step]           │ ← current, expanded
  │     [Address form fields...]                     │
  │     [Continue →]                                 │
  │  ○ 3. Payment            [Locked until step 2]   │ ← future, not available
  │  ○ 4. Review & Confirm                           │
  └──────────────────────────────────────────────────┘
```

---

## Context

For linear processes where each step builds on the previous, staged disclosure reveals steps progressively as prior steps are completed. This keeps the form manageable by showing only the current step's fields, while making the overall structure visible.

## What & Why

Staged disclosure combines two benefits:
1. **Focus**: only the current step is expanded — reduces cognitive load
2. **Overview**: all steps are visible in the progress list — maintains orientation

This pattern works well for:
- Checkout flows
- Account setup wizards
- Multi-section registration forms
- Configuration wizards

vs. full multi-page wizard: staged disclosure is single-page (no full page loads between steps); better for quick sequential flows.

## How to Implement

1. **Accordion layout** — all steps visible in the list; only the current step is expanded. Show clear step indicators so users know where they are in the process and how many steps remain.
2. **Completed steps** — collapsed with a summary of what was entered + "Edit" link. Show clear step indicators so users know where they are in the process and how many steps remain.
3. **Current step** — expanded with form fields; "Continue" advances. Show clear step indicators so users know where they are in the process and how many steps remain.
4. **Future steps** — collapsed, locked (not interactive) until previous step is complete. Show clear step indicators so users know where they are in the process and how many steps remain.
5. **Accessible** — keyboard focus moves to the next step's form on "Continue.". Show clear step indicators so users know where they are in the process and how many steps remain.
6. **Editing previous steps** — clicking "Edit" re-expands that step; later steps may need recalculation or re-validation. Show clear step indicators so users know where they are in the process and how many steps remain.

## Sources

- Nielsen Norman Group — Wizard Design (nngroup.com)
- Baymard Institute — Single-Page vs. Multi-Step Checkout (baymard.com)
