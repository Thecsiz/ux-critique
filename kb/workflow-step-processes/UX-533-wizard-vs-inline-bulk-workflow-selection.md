---
id: UX-533
title: Wizard vs. Inline Bulk Workflow Selection
category: Workflow & Step Processes
subcategory: Workflow Design
tags: [multi-step-form, progressive-disclosure, bulk-actions, prioritization]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Workflow technique relevant for complex multi-stage processes with branching or conditional steps"
---

# UX-533 — Wizard vs. Inline Bulk Workflow Selection

**Category:** Workflow & Step Processes · Workflow Design
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
┌─────────────────────────────────────────────────────────┐
│ Wizard approach (many options, guidance needed):        │
│   Step 1: Select operation                              │
│   Step 2: Configure options                             │
│   Step 3: Preview impact                                │
│   Step 4: Confirm                                       │
│                                                         │
│ Inline approach (simple, few options):                  │
│   [selected rows]  Action: [Update status ▾]  [Apply]   │
│   → Status: [Active ▾]                        [Apply]   │
│   → ✓ Updated 12 records                                │
└─────────────────────────────────────────────────────────┘
```

---

## Context

For bulk operations, there are two UX patterns: a wizard (multi-step guided flow) or an inline action bar (immediate, contextual). The choice depends on the complexity of the operation and whether users need guidance to configure it correctly.

## What & Why

**Use a wizard when**:
- The operation requires configuration across multiple dimensions
- Preview/confirmation of impact is important before execution
- The operation is high-stakes or infrequent
- Users may not know the implications without guidance

**Use inline when**:
- The operation is simple (single attribute change)
- Users perform it frequently
- The result is immediately visible and reversible
- Configuration options are minimal (1–2 fields)

Getting this wrong:
- Wizard for simple operations = friction and annoyance
- Inline for complex operations = user errors and unintended consequences

## How to Implement

1. **Decision criteria** — how many configuration options? How high-stakes? How frequently performed?. Apply this consistently across all instances in the interface to build user expectations.
2. **Inline implementation** — bulk action bar with contextual field(s) → apply. Test labels with 5 representative users — if any misinterpret the meaning, revise.
3. **Wizard implementation** — modal or full-page step flow with preview.
4. **Hybrid** — inline selection → "Advanced options" link opens wizard for complex configuration. Show clear step indicators so users know where they are in the process and how many steps remain.
5. **Always confirm** — for bulk operations above a threshold (e.g., >50 records). Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Wizard Design (nngroup.com)
- Nielsen Norman Group — Bulk Actions (nngroup.com)
