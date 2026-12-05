---
id: UX-387
title: Progressive Disclosure for Complex Feature Sets
category: Information Architecture
subcategory: Disclosure Patterns
tags: [progressive-disclosure, cognitive-load, information-architecture, discoverability]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Navigation and findability affect every product with more than a single screen"
related:
  - id: UX-104
    type: complements
  - id: UX-417
    type: complements
---

# UX-387 — Progressive Disclosure for Complex Feature Sets

**Category:** Information Architecture · Disclosure Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ All at once (overwhelming):
  ┌────────────────────────────────────────┐
  │ Name: __ Role: __ Dept: __ Manager: __│
  │ Cost: __ GL: __ Tax: __ Budget: __    │
  │ Start: __ End: __ Notice: __ FTE: __  │
  └────────────────────────────────────────┘

✓ Progressive (core first):
  ┌────────────────────────────────────────┐
  │ Name: __________  Role: __________    │
  │ Department: ______                    │
  │                   [+ Advanced options]│
  └────────────────────────────────────────┘
```

---

## Context

Feature-rich applications contain options and fields that only a subset of users need in a given session. Showing every option at once overwhelms new users and slows experienced ones. Progressive disclosure shows the most frequently needed features first, deferring specialized options.

## What & Why

Progressive disclosure reduces **complexity without reducing capability**. The full feature set remains accessible, but the default view is tuned to the most common 80% use case (see UX-469, Pareto Principle).

Benefits:
- Reduces time-to-completion for common tasks
- Lowers cognitive load for new and occasional users
- Expert users can still access everything
- Makes interfaces feel "simple" without sacrificing power

## How to Implement

1. **Identify the 80% use case** — what do most users do most of the time?. Apply this consistently across all instances in the interface to build user expectations.
2. **Show only those fields/options by default** — . Document the rationale for the default so future designers understand the decision.
3. **"Advanced options" or "Show more"** — expand the full set inline. Apply this consistently across all instances in the interface to build user expectations.
4. **Remember the expansion state** — per user/session for power users. Apply this consistently across all instances in the interface to build user expectations.
5. **Don't hide required fields** — only optional/advanced ones. Violations of this rule should be flagged in design reviews as high-priority issues.
6. **Use contextual relevance** — only show fields that are relevant given earlier choices. Test labels with 5 representative users — if any misinterpret the meaning, revise.
7. **Apply at multiple scales** — whole features hidden until unlocked, sections collapsed, advanced tabs secondary. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Progressive Disclosure (nngroup.com)
- Nielsen Norman Group — Designing for Complexity (nngroup.com)

---

## See Also

- [[UX-104-progressive-disclosure-reveal-complexity-on-demand|UX-104 — Progressive Disclosure: Reveal Complexity on Demand (Cognitive Load)]]
- [[UX-492-progressive-disclosure-show-complexity-gradually|UX-492 — Progressive Disclosure: Show Complexity Gradually (Reading Psychology)]]
- [[UX-417-progressive-disclosure-show-core-features-first-defer|UX-417 — Progressive Disclosure: Show Core Features First (Interaction Patterns)]]
- [[UX-347-pragnanz-in-progressive-disclosure|UX-347 — Prägnanz in Progressive Disclosure (Gestalt Principles)]]
