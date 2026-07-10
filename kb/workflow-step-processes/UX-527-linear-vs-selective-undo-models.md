---
id: UX-527
title: Linear vs. Selective Undo Models
category: Workflow & Step Processes
subcategory: Undo Patterns
tags: [undo, error-recovery]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Workflow technique relevant for complex multi-stage processes with branching or conditional steps"
---

# UX-527 — Linear vs. Selective Undo Models

**Category:** Workflow & Step Processes · Undo Patterns
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
Linear undo (Ctrl+Z stack):
  Action 1: Changed status
  Action 2: Renamed record
  Action 3: Added tag
  
  Ctrl+Z undoes Action 3 first, then 2, then 1.
  Cannot undo Action 2 without also undoing Action 3.

Selective undo (history panel):
  ┌─────────────────────────────────────────┐
  │ History           ↩ = undo this action  │
  │  • Changed status to Active      ↩      │
  │  • Renamed to "Acme Redesign"    ↩      │
  │  • Added tag: #Q3               ↩       │
  └─────────────────────────────────────────┘
  User can undo any specific action independently.
```

---

## Context

The standard Ctrl+Z linear undo model (last-in, first-out) works well for text editing but can be frustrating in multi-faceted editing environments where users want to undo a specific earlier action without reversing subsequent changes.

## What & Why

**Linear undo** (standard):
- Simple mental model: Ctrl+Z always reverses the last action
- Works well for text, sequential operations
- Frustrating when you want to undo action N without undoing N+1 through N+5

**Selective undo** (history panel):
- User sees a list of recent actions
- Can undo any specific action independently
- More powerful but more complex
- Potential for conflicts (undoing action 2 when action 3 depended on it)

For most products, linear undo is correct. Selective undo is appropriate only for complex builders (visual editors, configuration tools, design tools) where the action history is long and independent.

## How to Implement

1. **Default to linear undo** — for standard application interactions. Document the rationale for the default so future designers understand the decision.
2. **Consider selective undo** — only for: visual/configuration builders, design tools, content editors with complex histories. Always pair icons with text labels for accessibility and clarity.
3. **If implementing selective undo** — show the history panel; handle conflicts (dependent actions) gracefully. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
4. **Conflict handling for selective undo**: if undoing action N would break action N+1, warn the user and offer to undo both.
5. **Session-scoped** — history typically resets on session end; version history (UX-423) for persistence. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Undo (nngroup.com)
- Nielsen Norman Group — User Control and Freedom (nngroup.com)
