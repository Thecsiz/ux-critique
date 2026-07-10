---
id: UX-471
title: Tesler's Law — Absorb Complexity Into the System
category: Product Strategy
subcategory: Systems Thinking
tags: [teslers-law, cognitive-load, simplicity, design-thinking, friction]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Strategic framework applicable to every product team making scope, priority, or roadmap decisions"
---

# UX-471 — Tesler's Law — Absorb Complexity Into the System

**Category:** Product Strategy · Complexity Management
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌──────────────────────────────────────────────────────────────────┐
│ Complexity exists — it must go somewhere:                        │
│                                                                  │
│   ✗ Complexity pushed to user:                                   │
│     "Select a 4-digit account code from the Chart of Accounts"   │
│     (user must look up and enter GL code manually)               │
│                                                                  │
│   ✓ Complexity absorbed by system:                               │
│     "Expense Category: [Meals ▾]"                                │
│     (system maps to correct GL code automatically)               │
│                                                                  │
│ Total complexity is conserved — the question is                  │
│ who bears it: user or system.                                    │
└──────────────────────────────────────────────────────────────────┘
```

---

## Context

Larry Tesler's Law of Conservation of Complexity: "Every application has an inherent amount of complexity that cannot be reduced. The question is who has to deal with it — the user or the developer/designer."

## What & Why

Complexity doesn't disappear when you simplify a UI — it moves. Either the user does cognitive work (making decisions, remembering codes, following procedures) or the system does computational work (inferring intent, applying defaults, automating steps).

Good product design absorbs as much complexity as possible into the system:
- Automatic categorization instead of manual coding
- Smart defaults instead of blank fields
- Background calculations instead of user formulas
- Suggested options instead of free-form entry

The only complexity that should reach the user is complexity that genuinely requires their judgment.

## How to Implement

1. **Identify every decision in your UX**: for each, ask "Does the user need to make this, or can the system handle it?"
2. **Automate deterministic decisions** — if the system can reliably infer the right answer, don't ask the user. Violations of this rule should be flagged in design reviews as high-priority issues.
3. **Smart defaults** — pre-fill with the most likely answer; let users override. Document the rationale for the default so future designers understand the decision.
4. **Progressive disclosure** — hide complexity that only some users need; absorb the common case. Show clear step indicators so users know where they are in the process and how many steps remain.
5. **Backend complexity is invisible to users** — compute, infer, and calculate server-side when possible. Apply this consistently across all instances in the interface to build user expectations.
6. **Remaining complexity must be necessary** — any decision you push to users must genuinely require their unique knowledge. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Laws of UX — Tesler's Law (lawsofux.com)
- Nielsen Norman Group — Complexity in UX (nngroup.com)
