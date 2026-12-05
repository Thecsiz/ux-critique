---
id: UX-100
title: "Intrinsic Load Management: Scaffold High-Complexity Tasks Sequentially"
category: Cognitive Load
subcategory: Processing Load
tags: [cognitive-load, progressive-disclosure, workflow, multi-step-form]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Applies to most interfaces where users process information or make decisions under time pressure"
---

# UX-100 — Intrinsic Load Management: Scaffold High-Complexity Tasks Sequentially

**Category:** Cognitive Load · Processing
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
High-intrinsic-load task: Setting up email automation

✗ All at once — maximum intrinsic load   ✓ Scaffolded — sequential exposure
┌────────────────────────────────────┐   ┌────────────────────────────────────┐
│ Create automation rule             │   │ Step 1: Choose your trigger        │
│                                    │   │ ─────────────────────────────      │
│ Trigger: [dropdown]                │   │ When should this email send?       │
│ Condition logic: [AND/OR/NOT       │   │                                    │
│  complex nested builder]           │   │ ○ When someone subscribes          │
│ Action type: [dropdown]            │   │ ○ After a purchase                 │
│ Template: [picker]                 │   │ ○ On a specific date               │
│ Send delay: [time picker]          │   │                                    │
│ Personalization tokens: [list]     │   │ [Next: Set conditions →]           │
│ A/B test: [toggle + config]        │   │                                    │
│ Analytics tracking: [config]       │   │ (Conditions, actions, templates    │
│                                    │   │  introduced in subsequent steps    │
│ (All complexity visible at once —  │   │  only after trigger is chosen)     │
│  overwhelming even for experts)    │   └────────────────────────────────────┘
└────────────────────────────────────┘
```

---

## Context
Apply when building complex creation or configuration flows: automation builders, report configurators, campaign builders, complex financial calculators, legal/compliance forms, and any workflow where the total configuration complexity exceeds what can be held in working memory at once.

## What & Why
**Intrinsic cognitive load** (Sweller, 1988): The inherent complexity of the content or task itself — the number of interacting elements that must be understood simultaneously. Unlike extraneous load (which can be designed away), intrinsic load cannot be eliminated because it reflects real task complexity.

However, intrinsic load **can be managed** through sequencing, scaffolding, and staged exposure to complexity.

**The working memory constraint:** Working memory can actively process approximately 4 elements simultaneously (Cowan, 2001). A complex task with 12 interacting parameters has intrinsic load that exceeds working memory capacity if all 12 parameters are presented simultaneously. Scaffolding sequences the same 12 parameters into stages where each stage involves only 3–4 active elements.

**Scaffolding principles:**

**1. Prerequisite sequencing.** Present information in the order dependencies require: select trigger → choose conditions relevant to that trigger → select action → configure action parameters. Each step's information is only meaningful after prior steps.

**2. Gradual complexity.** Start with simplified parameters; introduce advanced options as later steps. The user builds a complete mental model of the basic case before complexity is added.

**3. "You don't need to see this yet."** Information irrelevant to the current step should be hidden. An A/B test configuration is irrelevant until after the basic automation is configured. Hiding it reduces intrinsic load at the critical early steps.

**4. Reversible steps.** Scaffolded complexity requires back-navigation. Users should be able to return to earlier steps and change foundational choices. This allows correction without losing all subsequent work.

**Scaffolding vs. dumbing down:** Scaffolding doesn't reduce the complexity of the final product — it sequences the complexity of the construction. The result is exactly as powerful; the creation path is more manageable.

## How to Implement
1. **Map the dependency graph.** Before designing a complex creation flow, map what parameters depend on what other parameters. This graph defines the scaffolding sequence — parent parameters must be set before child parameters are shown.
2. **Implement a wizard for high-intrinsic-load creation tasks.** Multi-step wizards aren't overhead — they're intrinsic load managers for genuinely complex creation tasks.
3. **Show only the current step's relevant controls.** Use progressive disclosure to show parameters only when they're relevant: conditional field display based on prior selections.
4. **Provide a summary of prior decisions.** In later wizard steps, show a collapsible summary of what was configured in prior steps. This is cognitive offloading support — the interface holds the prior context.
5. **Allow step navigation.** Users should be able to review and modify prior steps without restarting. Wizard step indicators that are clickable (not just a progress bar) enable non-linear review.
6. **Expert shortcuts.** For expert users, provide a "Configure directly" mode that shows the full complexity simultaneously. This respects the expertise reversal effect (UX-094) — scaffolding for novices, direct access for experts.
7. **Validate at step transitions.** Validate each step before proceeding to the next. This provides early error detection and keeps the error correction context local to the step where the problem occurred.

## Sources
- Sweller, J. — Cognitive Load During Problem Solving (1988)
- Cowan, N. — The Magical Number 4 (2001)
- Van Merriënboer, J. & Sweller, J. — Cognitive Load Theory and Complex Learning (2005)
- Nielsen Norman Group — Wizards (nngroup.com)
