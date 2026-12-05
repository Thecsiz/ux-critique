---
id: UX-187
title: Typographic Scale Principles
category: Design Systems & Tokens
subcategory: Typography
tags: [typography, design-systems, design-tokens, visual-hierarchy, readability]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Typography is the primary UI material — font size, weight, and spacing affect every text-bearing screen"
related:
  - id: UX-435
    type: complements
---

# UX-187 — Typographic Scale Principles

**Category:** Design Systems & Tokens · Typography
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
TYPOGRAPHIC SCALE (Major Third — 1.25×)
┌──────────────────────────────────────────────────────┐
│ Display   48px / 52px lh / -0.5px ls  ██████████████ │
│ H1        38px / 44px lh / -0.3px ls  ██████████     │
│ H2        30px / 36px lh / -0.2px ls  ████████       │
│ H3        24px / 32px lh /  0px ls    ███████         │
│ H4        20px / 28px lh / +0.1px ls  █████           │
│ Body Lg   18px / 28px lh / +0.1px ls  ████            │
│ Body      16px / 24px lh / +0.15px ls ███             │
│ Body Sm   14px / 20px lh / +0.1px ls  ██              │
│ Caption   12px / 16px lh / +0.4px ls  █               │
└──────────────────────────────────────────────────────┘
  size / line-height / letter-spacing
```

---

## Context
Any design system defining typography for a product UI. This applies at the system-design level (not content/editorial) — specifically for interface type: labels, headings, body copy in components.

## What & Why
A typographic scale is a curated set of type sizes with intentional ratios between them. Without a scale, individual designers pick arbitrary sizes (17px, 21px, 13px) that fail to create clear hierarchy. With a scale, every size has a reason and a relationship.

**Ratio systems**: Common ratios include Major Second (1.125×), Major Third (1.25×), and Perfect Fourth (1.333×). Smaller ratios give tighter, more compressed scales (appropriate for dense UI); larger ratios give more dramatic hierarchy (appropriate for marketing, editorial). Most UI systems use 1.2–1.25×.

**Line height**: Critical and often neglected. Body text requires ~1.5× line height for readability. Headings can use tighter line height (1.1–1.2×) because large type already has natural leading. Fixed pixel line heights break at different sizes; use multipliers.

**Letter spacing**: Large display type often benefits from negative letter spacing (tighter) for optical density. Small UI labels (11–12px) benefit from positive letter spacing (+0.3–0.5px) for legibility. This counter-intuitive pattern is confirmed by Tobias Frere-Jones' optical sizing research and implemented in Apple HIG's SF font's optical sizes.

**Token naming**: Names should be semantic (`text.heading.large`) not metric (`text-38`). The size can change; the role should not.

Material Design 3's type scale, Apple HIG's Typography section, and Atlassian's typography foundation all use named, role-based scales with explicit line-height and letter-spacing per step.

## How to Implement
1. Choose a type ratio (1.2 for dense UI, 1.25 for standard, 1.333 for expressive)
2. Anchor on 16px body as the base — calculate steps up and down from there
3. Round to whole pixels or 0.5px increments — sub-pixel type rendering is inconsistent across platforms
4. Assign line heights per step: body = 1.5×, large headings = 1.1–1.2×
5. Assign letter spacing per step: large display = -0.5 to -1px, captions = +0.3 to +0.5px
6. Define as tokens: `typography.body.font-size = 16px`, `typography.body.line-height = 24px`, `typography.body.letter-spacing = 0.15px`
7. Restrict usage: document which steps are for which roles (don't use Display in a table cell)
8. Audit components against the scale — eliminate off-scale sizes through migration

## Sources
- Google Material Design 3: Type scale — m3.material.io/styles/typography/type-scale-tokens
- Apple Human Interface Guidelines: Typography — developer.apple.com/design/human-interface-guidelines/typography
- Atlassian Design System: Typography — atlassian.design/foundations/typography
- Nielsen Norman Group: Legibility, Readability, and Comprehension — nngroup.com/articles/legibility-readability-comprehension
