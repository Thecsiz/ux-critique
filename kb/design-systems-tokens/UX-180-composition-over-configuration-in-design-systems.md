---
id: UX-180
title: Composition Over Configuration in Design Systems
category: Design Systems & Tokens
subcategory: Component Architecture
tags: [design-systems, customization]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Design system practice that most teams with shared component libraries should adopt"
---

# UX-180 — Composition Over Configuration in Design Systems

**Category:** Design Systems & Tokens · Component Architecture
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
✗ MONOLITHIC (over-configured)       ✓ COMPOSED (flexible)
┌──────────────────────────┐         ┌─────────┐ ┌──────────┐ ┌────────┐
│ DataCard                 │         │  Card   │+│  Avatar  │+│ Badge  │
│  showAvatar: true        │   →     └─────────┘ └──────────┘ └────────┘
│  showBadge: true         │              │             │           │
│  showActions: true       │         ┌───▼─────────────▼───────────▼────┐
│  titleSize: "lg"         │         │  ProfileCard (composed by team)  │
│  ...28 more props        │         └──────────────────────────────────┘
└──────────────────────────┘          [1] primitives → compose → product
```

---

## Context
Design systems serving multiple product surfaces with different structural needs — dashboards, forms, lists, modals. Teams that hit the "prop explosion" problem: components with 20+ configuration options that still can't accommodate edge cases.

## What & Why
The classic mistake in design system evolution is responding to every product need by adding another prop to an existing component. The result is a component that tries to be everything to everyone: a Card with `showAvatar`, `showActions`, `collapsible`, `variant`, `headerSlot`, `footerSlot`, and 30 more parameters. It becomes unmaintainable, inconsistently used, and nearly impossible to document.

Composition-first design systems — pioneered by systems like Radix UI, Headless UI, and echoed in Atlassian's latest Forge system — separate *primitive behavior* (spacing, interaction, accessibility) from *product assembly*. The system provides small, focused primitives: `<Card>`, `<CardHeader>`, `<CardBody>`, `<CardFooter>`. Product teams compose these into the specific configurations they need.

This mirrors how senior engineers think about software architecture (SOLID principles, small functions). The design system owns the primitives and their rules; product teams own the composition. Neither overreaches into the other's domain.

The payoff is twofold: the system stays lean and maintainable; product teams gain the flexibility to meet real product requirements without filing tickets to the design system team for every new configuration.

## How to Implement
1. **Identify over-configured components** — any component with more than 10 props is a candidate for decomposition. Common offenders: Card, Modal, DataTable, ListItem. Count the props in your top 10 most-used components; if the average exceeds 12, composition refactoring will yield significant maintainability gains.
2. **Extract structural slots into sub-components** — break out Header, Body, Footer, Actions, and Media as standalone sub-components. Each should render independently and accept only its own props. For example, `<CardHeader>` owns title and subtitle; `<CardActions>` owns the button group. This eliminates cross-cutting props like `showActions` on the parent.
3. **Define composition rules in documentation** — specify which sub-components are required vs. optional, their allowed order, and nesting constraints. Example: "CardHeader is optional; if present, it must be the first child. CardBody is required. CardFooter is optional and must be last."
4. **Create 3-5 reference compositions per component** — show the most common assemblies so teams have copy-paste starting points rather than composing from scratch every time. Label them by use case: "Profile Card," "Metric Card," "Action Card."
5. **Remove structural props from the parent** — props like `showAvatar`, `showFooter`, `headerSize` should disappear. If a team wants a footer, they include `<CardFooter>`. The parent component manages only shared behavioral state: `isLoading`, `isSelected`, `isCollapsed`.
6. **Keep behavior and state props on the parent** — anything that affects the entire component's interaction (loading spinners, selection highlighting, disabled state) stays on the root. Structural layout is handled by which sub-components are present; behavioral state is handled by parent props. This separation keeps the API clean and predictable.

## Sources
- Atlassian Design System: Composition model — atlassian.design
- Radix UI Primitives: Component composition pattern — radix-ui.com
- Nielsen Norman Group: Design Systems 101 — nngroup.com/articles/design-systems-101
