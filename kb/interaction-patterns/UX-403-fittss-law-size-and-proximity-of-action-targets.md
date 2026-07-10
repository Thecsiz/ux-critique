---
id: UX-403
title: Fitts's Law — Size and Proximity of Action Targets
category: Interaction Patterns
subcategory: Selection & Input
tags: [fitts-law, touch-targets, accessibility]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard interaction convention — users expect this behavior in all interactive interfaces"
related:
  - id: UX-345
    type: complements
---

# UX-403 — Fitts's Law — Size and Proximity of Action Targets

**Category:** Interaction Patterns · Motor Interaction
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Small, distant targets:
  ┌──────────────────────────────────────────┐
  │  [tiny x]                  [save] [cancel]│
  │  (12px, far from content)                │
  └──────────────────────────────────────────┘

✓ Large, proximate targets:
  ┌──────────────────────────────────────────┐
  │  [         Save Changes        ]         │
  │  [         Cancel              ]         │
  │  (44px height, full/wide, near content)  │
  └──────────────────────────────────────────┘
```

---

## Context

Fitts's Law (1954) mathematically models pointing time as a function of target size and distance. In UI, this means: **larger targets that are closer to the user's current attention/cursor are faster to click and less error-prone**.

## What & Why

The law predicts: `Time = a + b × log₂(2D/W)`
Where D = distance to target, W = width of target.

Implications:
- **Bigger is faster to click**
- **Closer is faster to click**
- **Screen edges and corners are "infinite size"** (cursor can't overshoot)

For UI design:
- Primary actions should be the largest and most central elements
- Destructive actions should be small and distant from primary actions
- Touch targets on mobile must be at least 44×44px (Apple HIG) or 48×48dp (Material)
- Menus pinned to screen edges have an advantage

## How to Implement

1. **Minimum touch target** — 44×44px on mobile (Apple), 48×48dp (Google). Test across at least 3 viewport widths: 375px (mobile), 768px (tablet), and 1440px (desktop).
2. **Primary CTA** — large, prominent, near where the user's attention is focused. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
3. **Destructive actions** — smaller or further from primary to reduce accidental clicks. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
4. **Tooltips and menus** — position close to the triggering element. Apply this consistently across all instances in the interface to build user expectations.
5. **Don't separate confirmation actions** — far from what they're confirming. Violations of this rule should be flagged in design reviews as high-priority issues.
6. **Expandable click areas** — small icons can have larger invisible hit areas (padding). Always pair icons with text labels for accessibility and clarity.

## Sources

- Laws of UX — Fitts's Law (lawsofux.com)
- Apple HIG — Human Interface Guidelines / Layout (developer.apple.com/design)
- Google Material Design — Accessibility (m3.material.io)

---

## See Also

- [[UX-482-fittss-law-make-interactive-text-targets-large-and|UX-482 — Fitts's Law: Make Interactive Text Targets Large and Accessible (Reading Psychology)]]
- [[UX-389-reducing-distance-between-intent-and-action|UX-389 — Reducing Distance Between Intent and Action (Information Architecture)]]
