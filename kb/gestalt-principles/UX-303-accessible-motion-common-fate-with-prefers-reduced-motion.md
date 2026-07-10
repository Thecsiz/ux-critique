---
id: UX-303
title: "Accessible Motion: Common Fate with prefers-reduced-motion"
category: Gestalt Principles
subcategory: Common Fate
tags: [animation, accessibility, wcag]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: mixed
practicality_reason: "Perceptual law that governs how every user groups and interprets visual elements on screen"
---

# UX-303 — Accessible Motion: Common Fate with prefers-reduced-motion

**Category:** Gestalt Principles · Common Fate
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
STANDARD (motion enabled)
┌─────────────────────────────────┐
│  Filter: [Active ▼]             │
│                                 │
│  ┌───────┐ ┌───────┐ ┌───────┐  │
│  │ Card  │ │ Card  │ │ Card  │  │
│  │   ↓   │ │   ↓   │ │   ↓   │  │  ← All animate together
│  └───────┘ └───────┘ └───────┘  │     = Common Fate grouping
└─────────────────────────────────┘

REDUCED MOTION (@media prefers-reduced-motion: reduce)
┌─────────────────────────────────┐
│  Filter: [Active ▼]             │
│                                 │
│  ┌───────┐ ┌───────┐ ┌───────┐  │
│  │ Card  │ │ Card  │ │ Card  │  │  ← Instant swap, no movement
│  └───────┘ └───────┘ └───────┘  │     Grouping conveyed by
└─────────────────────────────────┘     opacity fade instead
```

---

## Context

The Gestalt principle of Common Fate states that elements moving in the same direction at the same time are perceived as a group. In digital UI, animation is one of the most powerful ways to apply this principle — sliding panels, cascading card reveals, and synchronized transitions all exploit it.

However, ~35% of users have vestibular disorders, motion sensitivity, or cognitive conditions where animation is harmful. WCAG 2.1 Success Criterion 2.3.3 (Level AAA) addresses this, and 2.1 SC 2.3.1 covers flashing. The `prefers-reduced-motion` CSS media query gives developers a standards-based way to honor OS-level settings.

---

## What & Why

When Common Fate grouping depends entirely on movement, removing motion breaks the semantic grouping signal. The fix is not to remove grouping — it's to **substitute the motion signal with a static or low-motion equivalent** that preserves perceptual grouping without vestibular triggering.

Acceptable substitutes:
- Opacity transitions instead of translate
- Cross-fades instead of slides
- Instant state swaps with highlight
- Spatial layout that makes grouping structurally obvious (proximity, enclosure)

The goal: the perceptual message ("these items belong together and changed together") must survive the motion budget being reduced to zero.

---

## How to Implement

1. **Default motion layer** — Implement Common Fate animation normally using CSS transitions or GSAP for the motion-enabled experience.

2. **Override with `prefers-reduced-motion`:**
```css
@media (prefers-reduced-motion: reduce) {
  .card-group .card {
    transition: opacity 0.15s ease;
    /* Remove: transform, translate, slide */
  }
}
```

3. **React / JS pattern:**
```js
const prefersReduced = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

const variants = prefersReduced
  ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
  : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
```

4. **Preserve grouping signal without motion** — ensure Common Fate grouping is also encoded in spatial proximity or Common Region so it reads without any animation.

5. **Test at the OS level** — macOS: System Preferences → Accessibility → Display → Reduce Motion. iOS: Settings → Accessibility → Motion → Reduce Motion.

---

## Sources

- WCAG 2.1 SC 2.3.3 — Animation from Interactions (w3.org/WAI)
- Nielsen Norman Group — "Designing for Vestibular Disorders" (nngroup.com)
- MDN Web Docs — `prefers-reduced-motion` media query
- Max Wertheimer — Original Gestalt motion grouping experiments (1912)
