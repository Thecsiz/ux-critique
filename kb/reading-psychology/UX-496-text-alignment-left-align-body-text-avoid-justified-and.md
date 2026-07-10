---
id: UX-496
title: "Text Alignment: Left-Align Body Text, Avoid Justified and Centered for Long Copy"
category: Reading Psychology
subcategory: Typography
tags: [grid, readability]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Typography is the primary UI material — font size, weight, and spacing affect every text-bearing screen"
related:
  - id: UX-435
    type: complements
---

# UX-496 — Text Alignment: Left-Align Body Text, Avoid Justified and Centered for Long Copy

**Category:** Reading Psychology · Typography
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌────────────────────────────────────────────┐
│ ✓ Left-aligned (best for body):            │
│   This is the standard reading direction   │
│   for left-to-right languages. The left    │
│   edge is consistent, making line-start    │
│   easy to find.                            │
│                                            │
│ ✗ Justified (rivers of space):             │
│   This  text  has  variable  spacing       │
│   between words  that  can  create  odd    │
│   visual  gaps  called "rivers."           │
│                                            │
│ ✗ Centered (ragged both sides):            │
│   This text has no consistent              │
│   left edge to return to,                  │
│   making scanning difficult                │
│   for anything longer than a few lines.    │
└────────────────────────────────────────────┘
```

---

## Context

Text alignment is a fundamental typography decision that directly affects reading speed and fatigue. Left alignment is the standard for body text in LTR languages — other alignments are appropriate only for short, display contexts.

## What & Why

**Left-aligned**: consistent left edge gives the eye a predictable anchor for beginning each new line. Standard for all body text.

**Justified**: spaces between words vary to create straight right edges. Creates "rivers" of whitespace, slows reading in long-form text. Acceptable in print with hyphenation; problematic on screens without CSS hyphenation.

**Centered**: ragged edges on both sides. No consistent return point for the eye. Appropriate for headlines, short callouts, and UI labels — never for multi-line body text.

**Right-aligned**: appropriate only for specific contexts (numbers in table columns, RTL languages).

## How to Implement

1. **Body text** — always left-aligned. Test labels with 5 representative users — if any misinterpret the meaning, revise.
2. **Headlines and short UI labels** — centered acceptable. Test labels with 5 representative users — if any misinterpret the meaning, revise.
3. **Numbers in tables** — right-aligned for easier comparison. Apply this consistently across all instances in the interface to build user expectations.
4. **Multi-line helper text** — left-aligned only. Test labels with 5 representative users — if any misinterpret the meaning, revise.
5. **Mobile** — avoid centered text for anything longer than one line. Violations of this rule should be flagged in design reviews as high-priority issues.
6. **Don't use `text-align: justify`** — without also using `hyphens: auto` and testing across viewports.

## Sources

- Matthew Butterick — Practical Typography (practicaltypography.com)
- Nielsen Norman Group — Text Alignment (nngroup.com)
