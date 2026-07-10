---
id: UX-401
title: Eliminate Excise — Remove Non-Goal-Serving Work
category: Interaction Patterns
subcategory: Selection & Input
tags: [friction, simplicity, progress-indicator]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard interaction convention — users expect this behavior in all interactive interfaces"
---

# UX-401 — Eliminate Excise — Remove Non-Goal-Serving Work

**Category:** Interaction Patterns · Efficiency
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌─────────────────────────────────────────────────────────┐
│ ✗ With excise:                                          │
│   Want to: Create an invoice                            │
│   Must do: Navigate to Billing → Invoices → New →       │
│            Fill client (already knew context) →         │
│            Fill date (today, obviously) →               │
│            Choose template (always the same) →          │
│            Save → Confirm → Done                        │
│                                                         │
│ ✓ Without excise:                                       │
│   On client page → [+ New Invoice] →                    │
│   Client pre-filled, date = today, default template →   │
│   Fill line items → [Create Invoice]                    │
└─────────────────────────────────────────────────────────┘
```

---

## Context

Alan Cooper coined "excise" to describe work that serves the system's requirements rather than the user's goal. Excise is not the actual task; it's the overhead the system imposes before, around, and between task steps.

## What & Why

Every UI interaction has a mix of:
- **Goal work**: directly advances what the user is trying to accomplish
- **Excise**: navigation, repeated data entry, confirmation dialogs for obvious choices, filling fields the system already knows

Excise is the primary source of frustration in enterprise software. Users aren't bothered by their actual tasks — they're bothered by the system overhead around those tasks.

Common excise patterns:
- Navigating to a page to create something that could be created contextually
- Re-entering data the system already has (client name on an invoice when coming from the client page)
- Confirming obvious/reversible actions
- Multi-step flows with no value at each step

## How to Implement

1. **Audit high-frequency workflows** — map every step and label each as "goal work" or "excise.".
2. **Pre-fill fields** — from context (date = today, client = current entity, creator = logged-in user). Test labels with 5 representative users — if any misinterpret the meaning, revise.
3. **Contextual creation** — add "New Invoice" to the client page, not just the Invoice list. Test labels with 5 representative users — if any misinterpret the meaning, revise.
4. **Remove intermediate confirmations** — for low-stakes, reversible actions. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
5. **Remember user preferences** — default template, common settings. Document the rationale for the default so future designers understand the decision.
6. **Count clicks and keystrokes for your top 5 user tasks** — reduce each by 20–40%. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Alan Cooper — About Face: The Essentials of Interaction Design
- Nielsen Norman Group — Interaction Cost (nngroup.com)
