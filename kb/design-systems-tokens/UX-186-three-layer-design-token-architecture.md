---
id: UX-186
title: Three-Layer Design Token Architecture
category: Design Systems & Tokens
subcategory: Token Architecture
tags: [design-tokens, design-systems]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Design tokens are the atomic layer of any design system — they enforce consistency at scale"
---

# UX-186 — Three-Layer Design Token Architecture

**Category:** Design Systems & Tokens · Token Architecture
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
LAYER 1: PRIMITIVE          LAYER 2: SEMANTIC           LAYER 3: COMPONENT
┌──────────────────┐        ┌──────────────────┐        ┌────────────────────┐
│ blue-500=#1a73e8 │──────▶ │ color.primary    │──────▶ │ button.bg.default  │
│ blue-700=#1558b0 │──────▶ │ color.primary    │        │                    │
│ gray-100=#f5f5f5 │──────▶ │ color.surface    │──────▶ │ card.background    │
│ gray-900=#1a1a1a │──────▶ │ color.on-surface │──────▶ │ card.text          │
│ space-4=16px     │──────▶ │ space.component  │──────▶ │ button.padding.x   │
│ radius-2=8px     │──────▶ │ radius.control   │──────▶ │ button.border-     │
│                  │        │                  │        │   radius           │
└──────────────────┘        └──────────────────┘        └────────────────────┘
     raw values              intent-named roles           component decisions
```

---

## Context
Design systems at scale — more than one product, team, or theme. The architecture becomes critical when you need to support multiple brands, dark mode, or accessibility themes without rewriting component code.

## What & Why
The three-layer token architecture is the most robust model for design tokens at scale, codified by the W3C Design Tokens Community Group and implemented in systems at Salesforce, Google, Atlassian, Adobe Spectrum, and GitHub Primer.

**Layer 1 — Primitive tokens**: Raw values only. `blue-500 = #1a73e8`. No intent. No component specificity. The complete palette of everything the system could ever use. These are never referenced directly in components.

**Layer 2 — Semantic tokens**: Intent-named mappings to primitives. `color.action.primary → blue-500 (light) / blue-300 (dark)`. This layer is theme-aware: the same semantic name resolves to different primitives depending on the active theme. Components reference only this layer for color, spacing, and shape.

**Layer 3 — Component tokens**: Specific decisions for specific components. `button.background.default → color.action.primary`. This layer is optional but becomes necessary when components need to deviate from the semantic default without breaking the semantic layer's purity.

Why three layers instead of two? Because two layers conflate intent and component specificity. If you reference `color.action.primary` directly in a button, what happens when you need the button's default state to be slightly different from the global primary? You need a component-level token to express that without creating a new semantic concept.

This architecture was formalized in Jina Anne's "Designing with Design Tokens" and implemented in Salesforce Lightning's `slds-` token namespace, where all three layers are explicit.

## How to Implement
1. **Primitive layer**: Define your full palette as named primitives in a token file (JSON, CSS custom properties, or Figma Variables). Include all colors, spacing steps, radii, typography sizes, shadows.
2. **Semantic layer**: Define theme-aware mappings: a JSON or CSS file that maps semantic names to primitives — one mapping per theme (light, dark, high-contrast, brand variants)
3. **Component layer**: For each design system component, define specific token overrides only where the semantic default is insufficient
4. Implement in your toolchain: Style Dictionary, Theo, or native Figma Variables all support this hierarchy
5. Document which layer each token lives in — naming conventions help: primitives use raw names (`blue-500`), semantics use role names (`color.primary`), component tokens use component names (`button.bg`)
6. Enforce in code review: no primitive token references in component files; only semantic or component layer tokens

## Sources
- W3C Design Tokens Community Group — tr.designtokens.org
- Salesforce Lightning Design System: Design Tokens — lightningdesignsystem.com/design-tokens
- Atlassian Design System: Token layers — atlassian.design/foundations/design-tokens
- Google Material Design 3: Token system — m3.material.io/foundations/design-tokens
