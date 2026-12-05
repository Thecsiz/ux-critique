---
id: UX-179
title: Component Variants via Properties (Not Separate Components)
category: Design Systems & Tokens
subcategory: Component Architecture
tags: [design-systems]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Component architecture decisions affect reusability and consistency across every UI surface"
---

# UX-179 — Component Variants via Properties (Not Separate Components)

**Category:** Design Systems & Tokens · Component Architecture
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ SEPARATE COMPONENTS (bad)          ✓ SINGLE COMPONENT + PROPERTIES (good)
┌─────────────────────────────┐      ┌─────────────────────────────────────┐
│ Button/Primary/Default      │      │ Button                              │
│ Button/Primary/Hover        │  →   │  ├─ variant: primary│secondary│ghost│
│ Button/Primary/Disabled     │      │  ├─ state: default│hover│disabled   │
│ Button/Secondary/Default    │      │  ├─ size: sm│md│lg                  │
│ Button/Secondary/Hover      │      │  └─ icon: none│left│right           │
│ Button/Ghost/Default ...    │      └─────────────────────────────────────┘
└─────────────────────────────┘        [1] 4 props = all combinations covered
```

---

## Context
Design systems that scale beyond a handful of components. Any team using Figma (or similar tools) to maintain a shared component library that multiple product teams consume.

## What & Why
When components are duplicated per state or variant, the library balloons: a button with 3 variants × 4 states × 3 sizes = 36 separate components. Every update requires touching 36 nodes. Inconsistencies creep in. Designers spend time hunting for the right version.

Figma's Component Properties (released 2022) and equivalent systems in Storybook/code allow a single canonical component to expose structured properties — booleans, enums, instance-swaps — that control all variation from one source of truth. This mirrors how developers write code: one Button component accepts `variant`, `size`, and `disabled` props.

Research from the Figma Config 2022 conference and Atlassian's design system team shows this approach reduces library component count by 60–80% while increasing designer velocity. The cognitive overhead of choosing from a flat list of 36 components is replaced by 4 structured decisions.

This also enforces constraint by design: only valid combinations are exposed. A "ghost disabled large" button is either intentionally supported or intentionally absent — not accidentally invented by a designer who grabbed the wrong base.

## How to Implement
1. **Audit existing components for duplication** — group all variants of the same element (buttons, inputs, badges, cards). Count the total: if a component family exceeds 10 separate instances, it is a strong candidate for consolidation. Target a 60-80% reduction in component count.
2. **Map all dimensions of variation** — identify every axis: visual style (variant), interaction state, size, content slots (icon position, label presence). A typical button has 4 dimensions: variant (primary/secondary/ghost), state (default/hover/active/disabled), size (sm/md/lg), and icon (none/left/right). Document the matrix before building.
3. **Build one master component with structured properties** — in Figma, use Component Properties (enums, booleans, instance-swaps). In code, use typed props or Storybook `argTypes`. Each dimension becomes one property. Avoid free-text overrides; constrain to explicit enum values so only valid combinations are possible.
4. **Replace all separate variant components** — swap every existing instance in design files to point at the new master. Verify nothing breaks by checking all consumer pages. In code, deprecate the old component exports and alias them to the new prop-driven component.
5. **Update documentation to show the property matrix** — replace screenshot galleries with a table showing each property, its values, and when to use each. Include a decision tree: "If the action is destructive, use variant=danger."
6. **Gate additions through the property model** — new visual variants require a property value addition, not a new component fork. If a proposed variant cannot fit the existing property axes, that is a signal to reconsider whether it belongs in this component at all.

## Sources
- Figma Component Properties — config.figma.com (2022)
- Atlassian Design System: Component API patterns — atlassian.design
- Google Material Design: Component states — m3.material.io/foundations/interaction/states
