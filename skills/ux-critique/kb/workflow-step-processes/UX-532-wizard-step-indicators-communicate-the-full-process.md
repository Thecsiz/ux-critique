---
id: UX-532
title: Wizard Step Indicators — Communicate the Full Process
category: Workflow & Step Processes
subcategory: Wizard Design
tags: [multi-step-form, progress-indicator, navigation]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Wizard patterns are expected in any multi-step task — clear progress prevents abandonment"
---

# UX-532 — Wizard Step Indicators — Communicate the Full Process

**Category:** Workflow & Step Processes · Wizard Design
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌─────────────────────────────────────────────────────────────┐
│ Horizontal step indicator:                                  │
│   ✓ Account  ✓ Address  ◉ Payment  ○ Review  ○ Done         │
│       1          2           3         4        5           │
│                                                             │
│ States:                                                     │
│   ✓ = completed (checkmark, accessible/clickable to edit)   │
│   ◉ = current (filled circle, highlighted label)            │
│   ○ = future (empty circle, muted label)                    │
│                                                             │
│ Compact (mobile/long flows):                                │
│   Step 3 of 5 — Payment                                     │
│   ████████░░░░░░░░░░░░  60%                                 │
└─────────────────────────────────────────────────────────────┘
```

---

## Context

Step indicators in multi-step wizards communicate the full process structure at a glance: how many steps total, which step the user is on, and what's ahead. Without this, users don't know how long the process will take or where they are within it.

## What & Why

Step indicators serve orientation in multi-step flows:
- **Scope**: "5 steps total — this won't take long"
- **Position**: "I'm on step 3 of 5"
- **History**: "Steps 1 and 2 are complete"
- **Preview**: "Steps 4 and 5 are coming up"

Without step indicators, users:
- Don't know how long the process will take (abandonment anxiety)
- Don't know if they're almost done or halfway through
- Can't easily navigate back to a prior step

## How to Implement

1. **Show all steps** (not just current ± 1): users need the full scope.
2. **State differentiation**: completed, current, and future should be visually distinct.
3. **Step labels**: 1–3 words describing what each step is about ("Account", "Payment", "Review").
4. **Clickable for completed steps**: allow navigation back to fix earlier entries.
5. **Lock future steps**: future steps should not be clickable until previous steps are complete (unless the workflow is non-linear).
6. **Mobile**: compress to "Step 3 of 5" with a progress bar when horizontal layout doesn't fit.
7. **Don't change step count mid-flow**: users who see "5 steps" at the start shouldn't discover a 6th step at the end.

## Sources

- Nielsen Norman Group — Wizard Design Guidelines (nngroup.com)
- Baymard Institute — Checkout Progress Indicators (baymard.com)
