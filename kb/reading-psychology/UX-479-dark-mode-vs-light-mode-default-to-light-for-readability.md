---
id: UX-479
title: "Dark Mode vs. Light Mode: Default to Light for Readability"
category: Reading Psychology
subcategory: Visual Layout
tags: [color, readability, accessibility, typography]
practicality: 4
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Layout fundamentals apply to every screen — grid, alignment, and proportion guide comprehension"
related:
  - id: UX-040
    type: complements
---

# UX-479 — Dark Mode vs. Light Mode: Default to Light for Readability

**Category:** Reading Psychology · Display Modes
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Context

Dark mode has become a popular design feature, but research on its readability impact shows a more nuanced picture. Light mode maintains readability advantages in typical lighting conditions; dark mode has specific advantages in low-light environments.

## What & Why

**Light mode advantages**:
- Better long-form reading comprehension in normal lighting (research-backed)
- Better for users with astigmatism (dark text on light background causes less halation)
- More consistent with print conventions (black text on white paper)

**Dark mode advantages**:
- Reduced eye strain in dark environments
- Preferred by many developers and power users
- Better for OLED battery efficiency
- Reduces blue light exposure (minor effect)

**Research finding (NNGroup)**: light mode produces better performance on reading tasks in most study participants. Dark mode is preferred aesthetically by many users but does not outperform light mode for comprehension in normal conditions.

## How to Implement

1. **Default to light mode** — for content-heavy, data-heavy, or reading-focused applications. Document the rationale for the default so future designers understand the decision.
2. **Offer dark mode toggle** — to respect user preference. Apply this consistently across all instances in the interface to build user expectations.
3. **Respect system preference** — via `prefers-color-scheme` media query. Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.
4. **Persist user choice** — in localStorage or user profile. Apply this consistently across all instances in the interface to build user expectations.
5. **Design both modes** in the design system — don't just invert colors (many colors need different values in dark mode to maintain appropriate contrast and hierarchy).
6. **Code-focused products** — dark mode is conventional and widely preferred (VS Code, etc.). Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Dark Mode vs. Light Mode (nngroup.com)
- Apple HIG — Dark Mode (developer.apple.com/design)
