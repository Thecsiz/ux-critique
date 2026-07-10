---
id: UX-349
title: "Similarity-Based Design Token Consistency"
category: Gestalt Principles
subcategory: Similarity
tags: [similarity, design-tokens, design-systems, consistency]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Visual similarity signals category membership in every list, grid, or repeated-element layout"
---

# UX-349 — Similarity-Based Design Token Consistency

**Category:** Gestalt Principles · Similarity
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌──────────────────────────────────────────────────────────────────────────┐
│ DESIGN TOKENS — Similarity enforced at the system level                  │
│                                                                          │
│ Without tokens (each component styled independently):                    │
│   Component A: border-radius: 6px                                        │
│   Component B: border-radius: 8px                                        │
│   Component C: border-radius: 4px                                        │
│   → User perceives three different "types" of elements. No cohesion.     │
│                                                                          │
│ With tokens (Similarity enforced):                                       │
│   --radius-sm: 4px   → tags, badges                                      │
│   --radius-md: 8px   → buttons, inputs                                   │
│   --radius-lg: 12px  → cards, modals                                     │
│   --radius-full: 9999px → pills, avatars                                 │
│                                                                          │
│   Component A: border-radius: var(--radius-md)  → 8px                    │
│   Component B: border-radius: var(--radius-md)  → 8px                    │
│   Component C: border-radius: var(--radius-md)  → 8px                    │
│   → All three look like the same type of component. Cohesion achieved.   │
│                                                                          │
│ TOKEN CATEGORIES for Similarity consistency:                             │
│   Colors      → --color-{role}-{variant}                                 │
│   Spacing     → --space-{size}                                           │
│   Typography  → --text-{scale}                                           │
│   Radius      → --radius-{size}                                          │
│   Shadow      → --shadow-{elevation}                                     │
│   Duration    → --duration-{speed}                                       │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## Context

Design tokens are the mechanism by which the Gestalt principle of Similarity is enforced at scale in digital products. A token is a named, reusable design value that, when applied consistently, ensures that elements of the same functional type look identical — creating the Similarity grouping that communicates "these things are the same kind of thing."

Without tokens, Similarity degrades as individual designers and developers make local style decisions that drift from each other over time.

---

## What & Why

Similarity depends on actual visual equivalence — elements must not just *intend* to look the same, they must *actually* look the same. Hard-coded values drift. Tokens don't. When all buttons reference `--color-action-primary`, changing one token changes every primary button simultaneously, maintaining perfect Similarity across the entire product.

Tokens also enable:
1. **Theming** — Dark mode, brand variants, white-label products
2. **Systematic updates** — Change one token, update everywhere
3. **Cross-platform consistency** — Same tokens referenced in iOS, Android, Web
4. **Auditable similarity** — Token usage can be linted and audited automatically

---

## How to Implement

1. **Define token tiers:**
   - **Primitive tokens**: raw values (`--blue-500: #0066cc`, `--space-4: 4px`)
   - **Semantic tokens**: role-mapped values (`--color-action: var(--blue-500)`, `--space-sm: var(--space-4)`)
   - **Component tokens**: component-specific aliases (optional) (`--btn-bg: var(--color-action)`)

2. **Enforce in code:** Use CSS custom properties, Style Dictionary, or Tokens Studio (Figma) to keep design and code in sync.

3. **Document similarity intent** — Each token should document what things should use it. `--radius-md: 8px (use for: buttons, inputs, select dropdowns)`.

4. **Lint for rogue values** — Use Stylelint or a custom ESLint rule to flag hard-coded values that should be tokens. A stale token is still better than scattered hard-codes.

5. **Audit for token sprawl** — If you have 40 color tokens, similarity breaks because users can't perceive the distinctions. Keep the semantic token set small and meaningful.

---

## Sources

- Max Wertheimer — Gestalt similarity
- Nielsen Norman Group — "Design Systems" (nngroup.com)
- Style Dictionary documentation (amzn.github.io/style-dictionary)
- Tokens Studio / Figma Tokens documentation
