---
id: UX-348
title: "Similarity Anti-Pattern: Inconsistent Button Styling Breaking Affordance"
category: Gestalt Principles
subcategory: Similarity
tags: [similarity, anti-pattern, affordance, design-systems]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Visual similarity signals category membership in every list, grid, or repeated-element layout"
related:
  - id: UX-351
    type: contradicts
---

# UX-348 — Similarity Anti-Pattern: Inconsistent Button Styling Breaking Affordance

**Category:** Gestalt Principles · Similarity
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌───────────────────────────────────────────────────────────────────────────────────┐
│ ❌ ANTI-PATTERN — Inconsistent button styling                                      │
│                                                                                   │
│   Page A:                                                                         │
│   [■ Solid Blue "Submit"]  [□ Outlined "Cancel"]                                  │
│                                                                                   │
│   Page B:                                                                         │
│   [■ Solid Green "Save"]   [■ Solid Gray "Back"]                                  │
│                                                                                   │
│   Page C:                                                                         │
│   [■ Dark "Confirm"]       [Link-style "Cancel"]                                  │
│                                                                                   │
│   ← Each page uses different visual language.                                     │
│     User cannot build a mental model of "what does a primary action look like?"   │
│     Every screen requires fresh evaluation.                                       │
│                                                                                   │
│ ✅ CORRECT — Consistent button hierarchy across all pages                          │
│                                                                                   │
│   Page A/B/C:                                                                     │
│   [■ Solid Blue "Submit/Save/Confirm"]   ← Primary: always blue filled            │
│   [□ Outlined Gray "Cancel/Back"]        ← Secondary: always outlined             │
│   [Link-style "Less important action"]   ← Tertiary: always link                  │
│                                                                                   │
│   ← Similarity creates a consistent affordance language.                          │
│     User recognizes roles without reading labels.                                 │
└───────────────────────────────────────────────────────────────────────────────────┘
```

---

## Context

The Gestalt principle of Similarity teaches that elements that look the same are perceived as the same type of thing. Applied to button design, this means: all primary actions should look identical, all secondary actions should look identical, and these two groups should look distinctly different from each other.

Inconsistent button styling is among the most common symptoms of design systems debt or absent design systems.

---

## What & Why

When button styles vary across pages or features, users lose the Similarity-based affordance signal. They can no longer recognize "primary action" by its appearance — they must read the label and evaluate context every time. This is not just annoying; it creates decision errors, especially in high-stakes flows (checkout, data deletion, account changes).

Common causes:
1. Multiple designers each creating buttons independently
2. Feature flags and A/B tests introducing style variants
3. Third-party components not aligned to the design system
4. Design system existing but not being enforced

---

## How to Implement

1. **Define the button hierarchy:**
   - **Primary**: Filled background, brand color, high contrast text. One per view.
   - **Secondary**: Outlined, neutral, lower prominence. Multiple per view allowed.
   - **Tertiary**: Text link appearance. For low-priority or destructive (with red) actions.
   - **Destructive**: Red fill or red outline. For delete, remove, irreversible actions.

2. **Token-based implementation:**
```css
/* Design tokens enforce similarity */
.btn-primary {
  background: var(--color-action-primary);
  color: var(--color-action-primary-text);
  border: none;
  border-radius: var(--radius-button);
  padding: var(--space-button-y) var(--space-button-x);
}
/* All secondary buttons use same token — not individually styled */
.btn-secondary {
  background: transparent;
  border: 1px solid var(--color-action-secondary-border);
}
```

3. **Lint/audit for button consistency** — Add a Figma lint rule or Storybook story that shows all button variants. Review this at every design review.

4. **Freeze the API** — In your component library, the button component should not accept arbitrary `style` overrides. Only approved prop variants.

5. **Consolidate before feature work** — Before building new features, audit and consolidate button styles. Technical debt here is compounding.

---

## Sources

- Max Wertheimer — Gestalt similarity
- Don Norman — The Design of Everyday Things (affordance consistency)
- Nielsen Norman Group — "Design Systems" (nngroup.com)
