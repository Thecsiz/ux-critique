---
id: UX-478
title: "Contrast Sensitivity: Meet WCAG Standards for All Text"
category: Reading Psychology
subcategory: Accessibility
tags: [contrast, wcag, accessibility, readability, color]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Accessibility is a core HCD principle — designing for diverse abilities benefits all users"
---

# UX-478 — Contrast Sensitivity: Meet WCAG Standards for All Text

**Category:** Reading Psychology · Accessibility
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌─────────────────────────────────────────────────────────────────┐
│ Contrast ratios (WCAG 2.1):                                     │
│   Normal text:  4.5:1 minimum (AA) | 7:1 enhanced (AAA)         │
│   Large text:   3:1 minimum (AA)   | 4.5:1 (AAA)                │
│   UI components: 3:1 minimum (AA)                               │
│                                                                 │
│ ✗ Fails:  #767676 gray text on white = 4.48:1 (just below AA)   │
│ ✓ Passes: #757575 gray text on white = 4.6:1 (AA)               │
│ ✓ Strong: #424242 gray text on white = 9.7:1                    │
│                                                                 │
│ Check: webaim.org/resources/contrastchecker                     │
└─────────────────────────────────────────────────────────────────┘
```

---

## Context

Contrast sensitivity declines with age, varies with screen quality, and is affected by ambient lighting. WCAG contrast standards exist to ensure readable text for users with low vision and typical reading conditions.

## What & Why

The WCAG contrast standards are not just for accessibility compliance — they reflect genuine readability research. Low-contrast text:
- Is harder to read for everyone, not just users with visual impairments
- Causes faster eye fatigue during extended reading
- Performs worse on glare-prone screens (phone outdoors, older monitors)
- Creates reader anxiety (subconscious sense that something is "off")

The most common violation: light gray body text or placeholder text. Designers choose light gray for aesthetic reasons without checking the contrast ratio.

## How to Implement

1. **Check contrast ratios** — during design with browser dev tools or contrast checker tools. Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.
2. **Body text** — minimum 4.5:1 against background. Test labels with 5 representative users — if any misinterpret the meaning, revise.
3. **Placeholder text** — still needs 4.5:1 (many tools get this wrong). Test labels with 5 representative users — if any misinterpret the meaning, revise.
4. **Disabled text** — allowed to be below 4.5:1 only if explicitly non-interactive. Test labels with 5 representative users — if any misinterpret the meaning, revise.
5. **Large text (18px+ or 14px bold)** — minimum 3:1. Test labels with 5 representative users — if any misinterpret the meaning, revise.
6. **UI components** — (input borders, chart lines): minimum 3:1. Default to the sort order that serves the most common use case and allow user override.
7. **Automate in CI** — include contrast ratio checks in design system linting. Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.

## Sources

- WCAG 2.1 Success Criterion 1.4.3 (w3.org)
- Nielsen Norman Group — Color and Contrast (nngroup.com)
