---
id: UX-433
title: Sticky Primary CTAs on Long Pages
category: Layout & Visual Hierarchy
subcategory: Page Composition
tags: [layout, emphasis, engagement, accessibility]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Page composition principles apply to most content pages, landing pages, and feature screens"
---

# UX-433 — Sticky Primary CTAs on Long Pages

**Category:** Layout & Visual Hierarchy · CTA Placement
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Long form / checkout:
  ┌──────────────────────────────────────────┐
  │  Section 1: Shipping                     │
  │  ...fields...                            │
  │  Section 2: Payment                      │
  │  ...fields...                            │
  │  Section 3: Review                       │
  │  ...long content...                      │
  ├──────────────────────────────────────────┤
  │  [Cancel]          [Place Order →]       │ ← sticky footer
  └──────────────────────────────────────────┘
                   ↑ always visible while scrolling
```

---

## Context

On long forms, product pages, and checkout flows, the primary action button (Submit, Buy, Save) is typically at the bottom. On long pages, this means users must scroll all the way down to find it — even after they've decided to proceed. Sticky footers or sticky buttons keep the primary action accessible throughout.

## What & Why

Sticky CTAs reduce:
- Scroll-to-find friction for users ready to act
- Abandonment from users who can't find the action after reading
- Confusion about whether the form has a submit button

Common patterns:
- **Sticky bottom bar**: contains primary + secondary action; always visible
- **Sticky "Buy Now" column** on product pages (right column scrolls with page)
- **"Back to top" + primary action** for very long pages

## How to Implement

1. **Bottom sticky bar** — position fixed at bottom of viewport; contains the primary CTA + optional cancel/back. Test across at least 3 viewport widths: 375px (mobile), 768px (tablet), and 1440px (desktop).
2. **Elevation** — slight shadow above the bar to separate from content. Apply this consistently across all instances in the interface to build user expectations.
3. **Mobile** — sticky bottom bar is essential on mobile for all forms and checkout. Test across at least 3 viewport widths: 375px (mobile), 768px (tablet), and 1440px (desktop).
4. **Avoid covering important content**: sticky bars should be small (52–64px) and the user can always see content above them.
5. **Don't sticky everything**: reserve for pages where the primary action is a significant user goal (checkout, submit, save large forms).
6. **Two-button sticky** — primary action (high emphasis) + secondary/escape action (low emphasis). Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).

## Sources

- Baymard Institute — Checkout UX (baymard.com)
- Nielsen Norman Group — Mobile UX (nngroup.com)
