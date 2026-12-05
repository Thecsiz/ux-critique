---
id: UX-534
title: Wizards — Use for Novice Users and Infrequent Complex Processes
category: Workflow & Step Processes
subcategory: Wizard Design
tags: [multi-step-form, onboarding, workflow]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Workflow pattern applicable to most products with sequential tasks, wizards, or guided flows"
---

# UX-534 — Wizards — Use for Novice Users and Infrequent Complex Processes

**Category:** Workflow & Step Processes · Wizard Design
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌──────────────────────────────────────────────────────────┐
│ When to use a wizard:                                    │
│   ✓ Setting up a new integration (infrequent, complex)   │
│   ✓ Creating an account for the first time               │
│   ✓ Onboarding a new employee through HR steps           │
│   ✓ Configuring a complex report for the first time      │
│                                                          │
│ When NOT to use a wizard:                                │
│   ✗ Creating a simple invoice (frequent, simple)         │
│   ✗ Editing a contact record (ad hoc, not linear)        │
│   ✗ Any task done >5× per week by the user               │
└──────────────────────────────────────────────────────────┘
```

---

## Context

Wizards are appropriate for guiding users through complex, multi-step processes that are performed infrequently or by users who are new to the process. Used incorrectly (for frequent simple tasks), wizards add friction and slow down experienced users.

## What & Why

The wizard pattern is appropriate when:
1. **The task is genuinely multi-step** with sequential dependencies
2. **Performed infrequently**: user doesn't remember the process (setup, annual tasks)
3. **Users are new**: first-run experience, onboarding
4. **Errors are costly**: guiding through each step reduces mistakes

The wizard pattern is inappropriate when:
1. **Frequent tasks**: experienced users find linear steps patronizing
2. **Simple tasks**: 1–3 fields don't need a guided multi-step flow
3. **Ad hoc editing**: non-linear work doesn't fit sequential steps

NNGroup: "Wizards are for novice users doing complex tasks. For experts doing frequent tasks, wizards are more hindrance than help."

## How to Implement

1. **Evaluate frequency** — daily tasks → direct UI; weekly+ → consider wizard. Show clear step indicators so users know where they are in the process and how many steps remain.
2. **Evaluate complexity** — 1–4 fields → direct UI; 5+ steps with dependencies → wizard. Show clear step indicators so users know where they are in the process and how many steps remain.
3. **Implement with proper step indicators** — (UX-532). Show clear step indicators so users know where they are in the process and how many steps remain.
4. **Carry context between steps** — (UX-523). Test labels with 5 representative users — if any misinterpret the meaning, revise.
5. **Allow step navigation** — back to previous steps. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
6. **Save progress** — allow resuming an incomplete wizard later. Show clear step indicators so users know where they are in the process and how many steps remain.
7. **Expert path**: for frequent users of a process, consider an "advanced" direct form as an alternative to the wizard.

## Sources

- Nielsen Norman Group — Wizard Design (nngroup.com)
- Nielsen Norman Group — Wizards for Complex Tasks (nngroup.com)
