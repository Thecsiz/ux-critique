---
id: UX-391
title: Three-Level Navigation — Global / Contextual / Local
category: Information Architecture
subcategory: Navigation Patterns
tags: [navigation, information-architecture, visual-hierarchy]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Navigation is the skeleton of every multi-screen product — users must always know where they are"
---

# UX-391 — Three-Level Navigation: Global / Contextual / Local

**Category:** Information Architecture · Navigation Architecture
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌──────────────────────────────────────────────────┐
│ [Logo] Home  Projects  Reports  Settings  [User] │ ← L1: Global
├──────────┬───────────────────────────────────────┤
│ Acme     │ Overview │ Timeline │ ▶ Files │ People│ ← L2: Contextual
│ Beta     ├───────────────────────────────────────┤
│ Gamma    │  Documents  Photos  Contracts          │ ← L3: Local
└──────────┴───────────────────────────────────────┘

L1 = "Which section of the app?"
L2 = "Which area of this entity?"
L3 = "Which sub-area within this area?"
```

---

## Context

Complex applications need multiple navigation layers that operate simultaneously without conflicting. The three-level model provides a clear mental framework: global, contextual, and local navigation each answer a different question.

## What & Why

**Level 1 — Global Navigation**: The app-wide destinations. Present on every page. Typically top nav bar or left sidebar. Answers: "What section of the app am I in?"

**Level 2 — Contextual Navigation**: Section-level or entity-level destinations. Typically horizontal tabs within a section or entity detail. Answers: "Which area of this project/record am I viewing?"

**Level 3 — Local Navigation**: Sub-section navigation within a contextual area. Typically a tertiary tab, sub-nav, or in-page nav. Answers: "Which part of this area?"

Key principles:
- **Each level is visually distinct**: different positioning, weight, and scale.
- **Never more than 3 levels**: deeper nesting becomes impossible to navigate.
- **Each level is independent**: changing L3 doesn't reset L1 or L2.

## How to Implement

1. **Audit your IA** — before building: map every destination to L1/L2/L3.
2. **L1** — persistent top bar or left sidebar; max 7 items. Validate this threshold with real usage data and adjust based on observed behavior.
3. **L2** — horizontal tabs below the page header; max 7 items. Validate this threshold with real usage data and adjust based on observed behavior.
4. **L3** — secondary tabs, sub-nav, or in-page navigation. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
5. **Breadcrumb trail** — synthesizes all three levels into a readable path. Apply this consistently across all instances in the interface to build user expectations.
6. **URL structure** — should reflect the three levels: `/projects/acme/files/contracts`. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Three-Layer Navigation Model (nngroup.com)
- Nielsen Norman Group — Navigation Patterns (nngroup.com)
