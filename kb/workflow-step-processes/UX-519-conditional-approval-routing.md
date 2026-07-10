---
id: UX-519
title: Conditional Approval Routing
category: Workflow & Step Processes
subcategory: Approval Workflows
tags: [forms, workflow, configuration, ai-assistance]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Workflow technique relevant for complex multi-stage processes with branching or conditional steps"
---

# UX-519 — Conditional Approval Routing

**Category:** Workflow & Step Processes · Approval Workflows
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
Approval routing rules:
  ┌──────────────────────────────────────────────────────┐
  │  If Amount < $1,000   → Manager only                │
  │  If Amount $1K–$10K   → Manager + Finance Director  │
  │  If Amount > $10,000  → CFO required                │
  │  If Category = Travel → Manager + Travel Ops        │
  └──────────────────────────────────────────────────────┘

Submitter view (automatic routing):
  "This expense ($8,500) requires approval from:
   1. Your manager (Sarah Chen)
   2. Finance Director (Mark Wilson)"
```

---

## Context

Organizations apply different approval requirements based on request attributes (amount, category, department, requestor level). Hard-coded approval chains don't serve this need — conditional routing applies business rules to determine the appropriate chain automatically.

## What & Why

Conditional approval routing:
- Removes the need for submitters to know routing rules
- Ensures compliance with organizational policy automatically
- Adapts to organizational complexity without per-case manual routing
- Reduces bottlenecks (small requests don't need executive approval)

The UX challenge: routing logic can be complex, but the submitter experience should be simple — they submit, the system routes correctly, and they see clearly who will approve.

## How to Implement

1. **Rules engine** — configurable if/then rules based on request attributes. Apply this consistently across all instances in the interface to build user expectations.
2. **Preview routing before submit** — show the submitter who will review before they finalize.
3. **Routing transparency** — explain which rule triggered which approver. Apply this consistently across all instances in the interface to build user expectations.
4. **Admin configuration UI** — visual rule builder for non-technical administrators. Always pair icons with text labels for accessibility and clarity.
5. **Override mechanism** — allow exception routing for edge cases (with audit log).
6. **Test routing rules** — before activation with sample scenarios.

## Sources

- Nielsen Norman Group — Complex Workflow UX (nngroup.com)
