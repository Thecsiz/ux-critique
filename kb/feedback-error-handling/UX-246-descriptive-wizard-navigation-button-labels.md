---
id: UX-246
title: Descriptive Wizard Navigation Button Labels
category: Feedback & Error Handling
subcategory: State Communication
tags: [multi-step-form, affordance, navigation, simplicity]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Communicating system state clearly applies to any product with loading, saving, or processing states"
related:
  - id: UX-376
    type: complements
---

# UX-246 — Descriptive Wizard Navigation Button Labels

**Category:** Feedback & Error Handling · Navigation Feedback
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
POOR (generic labels):
┌──────────────────────────────────────┐
│  Step 2 of 4: Payment Details        │
│                                      │
│  Card Number: [________________]     │
│  Expiry:      [______]               │
│                                      │
│  [← Back]              [Next →]      │
└──────────────────────────────────────┘

BETTER (descriptive labels):
┌──────────────────────────────────────┐
│  Step 2 of 4: Payment Details        │
│                                      │
│  Card Number: [________________]     │
│  Expiry:      [______]               │
│                                      │
│  [← Shipping Info]  [Review Order →] │
└──────────────────────────────────────┘

FINAL STEP (clarity on consequence):
┌──────────────────────────────────────┐
│  Step 4 of 4: Review & Confirm       │
│                                      │
│  [← Edit Payment]  [Place Order →]   │
│                         ↑            │
│              Not "Submit" or "Next"  │
└──────────────────────────────────────┘
```

---

## Context

Multi-step wizards guide users through complex processes — checkout, onboarding, configuration, account setup. Generic navigation labels like "Back" and "Next" leave users uncertain about where they've been and what comes next. Descriptive labels act as both navigation controls and progress confirmations.

## What & Why

"Next" tells users nothing. "Review Order" tells them what they're moving toward. "Back" is ambiguous — "Back to Shipping Info" is precise and reduces anxiety about losing progress. Descriptive labels reduce cognitive load by eliminating the need to remember step order from memory alone.

This matters most:
- On the final step, where the confirm action has real consequences
- On steps where "Back" might imply data loss
- In long wizards where step names aren't always visible

## How to Implement

1. **Forward button = destination** — Label with the name of the next step or the action it triggers: "Continue to Payment," "Review Order," "Place Order."
2. **Back button = origin** — Label with where the user came from: "Back to Account Info," "Edit Shipping."
3. **Final step confirm = action** — Never use "Next" on the last step. Use the actual action: "Submit Application," "Place Order," "Create Account."
4. **Keep labels short** — One to three words. "Continue to Review" is fine; "Go to the next step which is the review page" is not.
5. **Maintain consistency** — If step names are shown in a progress indicator, match the back/forward label language to those step names.
6. **Mobile consideration** — If space is tight, use icon + short label ("← Shipping") rather than stripping to generic terms.

## Sources

- Nielsen Norman Group — "Wizard Design Pattern" (nngroup.com)
- Nielsen Norman Group — "Microcopy: Tiny Words With a Huge UX Impact" (nngroup.com)
