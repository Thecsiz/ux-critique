---
id: UX-304
title: "Buried CTA Anti-Pattern: Proximity Violation"
category: Gestalt Principles
subcategory: Proximity
tags: [emphasis, proximity, anti-pattern, engagement, layout]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Proximity is the strongest grouping cue — every layout with related elements relies on spacing"
related:
  - id: UX-345
    type: contradicts
---

# UX-304 — Buried CTA Anti-Pattern: Proximity Violation

**Category:** Gestalt Principles · Proximity
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
❌ WRONG — CTA buried by proximity violation
┌──────────────────────────────────┐
│  Product Name                    │
│  $49.99                          │
│                                  │
│  ┌──────────────────────────┐    │
│  │ Related Products         │    │  ← Inserted between
│  │ [item] [item] [item]     │    │    description and CTA
│  └──────────────────────────┘    │
│                                  │
│  Description paragraph here...   │
│  More description continues...   │
│                                  │
│  [Add to Cart]  ←── CTA feels    │
│                      disconnected│
└──────────────────────────────────┘

✅ CORRECT — CTA grouped with triggering content
┌──────────────────────────────────┐
│  Product Name                    │
│  $49.99                          │
│  Description paragraph here...   │
│                                  │
│  [Add to Cart]  ←── Proximate    │
│                      to price+desc│
│  ─────────────────────────────   │
│  Related Products                │
│  [item] [item] [item]            │
└──────────────────────────────────┘
```

---

## Context

Proximity is the most fundamental Gestalt principle: elements placed near each other are perceived as belonging together. When a primary call-to-action is spatially separated from the content that motivates it (price, key benefit, scarcity signal), users must mentally bridge that gap — reducing conversion confidence.

This anti-pattern appears frequently in e-commerce, SaaS pricing pages, and form submissions where peripheral content (ads, recommendations, disclaimers) is inserted between the decision trigger and the action button.

---

## What & Why

The Buried CTA anti-pattern breaks the Gestalt proximity chain between motivation and action. Users read top-to-bottom. When unrelated content interrupts the path from "why I want this" to "how I get it," cognitive load increases and action confidence drops.

In eye-tracking studies (Nielsen Norman Group), users who encounter this pattern frequently skip the CTA entirely or scroll back up to re-read the context before clicking. Each scroll adds friction and dropout risk.

The fix is simple: **place the CTA immediately after its motivating content, with no interrupting elements between them.**

---

## How to Implement

1. **Audit proximity chains** — For every CTA in your UI, trace what content *motivates* that action. Measure the spatial gap between motivation and action.

2. **Apply the 1-unit rule** — The CTA should be visually closer to its motivating content than to anything else on the page. Use whitespace deliberately.

3. **Move interrupting content** — Recommendations, related items, disclaimers, and ads belong *after* the primary CTA, not between content and CTA.

4. **Mobile audit** — On small screens, proximity violations are amplified. Verify the CTA appears on-screen with its context without scrolling.

5. **A/B test threshold** — Track scroll depth and click-through rate. CTAs proximate to motivation consistently outperform displaced ones by 15–30% in conversion tests.

---

## Sources

- Nielsen Norman Group — "Eyetracking Web Usability" (Nielson, Pernice)
- Don Norman — The Design of Everyday Things (proximity and affordance)
- Max Wertheimer — Gestalt laws of perceptual organization
