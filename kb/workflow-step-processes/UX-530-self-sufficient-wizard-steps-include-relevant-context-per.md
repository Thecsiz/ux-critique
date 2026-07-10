---
id: UX-530
title: Self-Sufficient Wizard Steps — Include Relevant Context Per Step
category: Workflow & Step Processes
subcategory: Wizard Design
tags: [multi-step-form, workflow, progressive-disclosure, forms]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Workflow pattern applicable to most products with sequential tasks, wizards, or guided flows"
---

# UX-530 — Self-Sufficient Wizard Steps — Include Relevant Context Per Step

**Category:** Workflow & Step Processes · Wizard Design
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
✗ Decontextualized step:
  Step 3 of 4: Payment
  Credit card: [______________]  (which plan did I pick?)

✓ Self-sufficient step:
  Step 3 of 4: Payment
  ┌────────────────────────────────────────────────┐
  │ Paying for: Professional Plan — $29/month      │ ← context
  │ Billed to: sarah@acme.com                      │ ← context
  │ ─────────────────────────────────────────────  │
  │ Credit card: [______________]                  │
  │ Expiry: [__] CVV: [___]                        │
  └────────────────────────────────────────────────┘
```

---

## Context

In multi-step wizards, users may not remember what they selected in earlier steps by the time they reach step 3 or 4. Self-sufficient steps include the relevant context from prior steps so users can confirm they're in the right flow without going back.

## What & Why

Wizard steps that show no context from prior steps:
- Force users to remember earlier selections without visual support
- Lead to errors when users forget what they chose
- Create anxiety ("I'm not sure I selected the right thing")

Self-sufficient steps show a brief summary of the most relevant prior decisions — just enough to confirm the user is in the right context, without cluttering the current step's form.

This is especially important on:
- Payment steps (confirm what they're paying for)
- Confirmation steps (show all choices before submitting)
- Configuration steps (confirm who/what they're configuring)

## How to Implement

1. **Identify which prior decisions are relevant** — to the current step. Show clear step indicators so users know where they are in the process and how many steps remain.
2. **Show them as non-editable context** — above the current step's form (small, muted, but visible). Test labels with 5 representative users — if any misinterpret the meaning, revise.
3. **Make them linkable** — clicking should take the user back to that step to edit. Show clear step indicators so users know where they are in the process and how many steps remain.
4. **Keep it brief** — 1–3 key context items; don't reproduce the full form. Violations of this rule should be flagged in design reviews as high-priority issues.
5. **Confirmation step** — show a full summary of all prior inputs. Show clear step indicators so users know where they are in the process and how many steps remain.
6. **Format consistently** — same visual treatment across all steps for the context summary. Test labels with 5 representative users — if any misinterpret the meaning, revise.

## Sources

- Nielsen Norman Group — Wizard Design Guidelines (nngroup.com)
- Baymard Institute — Multi-Step Checkout (baymard.com)
