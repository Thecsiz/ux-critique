---
id: UX-436
title: Von Restorff Effect — Visual Isolation for Primary Actions
category: Layout & Visual Hierarchy
subcategory: Visual Hierarchy
tags: [von-restorff-effect, emphasis, attention]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Visual hierarchy controls attention flow — every screen with multiple elements needs clear priority"
---

# UX-436 — Von Restorff Effect — Visual Isolation for Primary Actions

**Category:** Layout & Visual Hierarchy · Attention & Salience
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ ✗ No isolation — all buttons equal:                                          │
│   [Save Draft] [Preview] [Publish] [Archive] [Delete]                        │
│                                                                              │
│ ✓ Von Restorff — primary isolated:                                           │
│   [Save Draft]  [Preview]                [Publish]                           │
│    secondary    secondary            ↑ primary (filled, colored, isolated)   │
│                                                                              │
│ The "Publish" button stands out because it differs                           │
│ from the surrounding elements.                                               │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## Context

The Von Restorff Effect (isolation effect) states that an item that differs from its neighbors is more memorable and attention-capturing. In UI design, making the primary action visually distinct from secondary actions directs users toward the intended path without requiring them to read all options.

## What & Why

When all buttons look the same, users must read and evaluate each one to find the primary action. When the primary action is visually isolated through color, fill, size, or position, it captures attention pre-attentively — before deliberate reading.

Design applications:
- **Primary button**: filled + accent color vs. outlined/ghost secondary buttons
- **Recommended plan**: elevated card vs. flat cards (UX-404)
- **Critical alert**: red vs. gray text
- **Featured item**: larger card or colored background vs. uniform grid

The effect is only strong when **most surrounding elements are similar** — if everything is colorful, nothing stands out.

## How to Implement

1. **Limit primary actions to one per context** — two "primary" buttons cancel each other out. Validate this threshold with real usage data and adjust based on observed behavior.
2. **High visual differentiation** — filled background + accent color vs. outlined or text-only secondary. Test labels with 5 representative users — if any misinterpret the meaning, revise.
3. **Position** — primary action at the bottom-right of forms/dialogs (where eyes finish scanning). Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
4. **Size** — slightly larger than secondary actions (not dramatically — 10–20% taller). Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
5. **Isolation through spacing** — more whitespace around the primary button separates it from secondary options. Use a consistent spacing scale (4px, 8px, 16px, 24px, 32px) to maintain visual rhythm.
6. **Don't over-apply** — reserve the strongest visual treatment for the genuinely most important action. Violations of this rule should be flagged in design reviews as high-priority issues.

## Sources

- Laws of UX — Von Restorff Effect (lawsofux.com)
- Nielsen Norman Group — Call to Action Buttons (nngroup.com)
