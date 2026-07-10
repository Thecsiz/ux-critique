---
id: UX-338
title: "Law of Prägnanz: Design for the Simplest Interpretation"
category: Gestalt Principles
subcategory: Closure & Symmetry
tags: [pragnanz, simplicity, cognitive-load, visual-hierarchy]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: felt
practicality_reason: "Perceptual law that governs how every user groups and interprets visual elements on screen"
related:
  - id: UX-121
    type: complements
---

# UX-338 — Law of Prägnanz: Design for the Simplest Interpretation

**Category:** Gestalt Principles · Prägnanz
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
PRÄGNANZ AS DESIGN PRINCIPLE — before and after

COMPLEX (violates Prägnanz):
  ┌────────────────────────────────────────┐
  │ [●] User Profile  [?] Help  [⚙] Prefs │  ← Competing elements
  │  Welcome back, Jane! Today is Monday.  │    Unnecessary context
  │  You have 3 messages, 2 notifications  │    Redundant info
  │  and 1 pending approval awaiting you.  │    Verbose copy
  └────────────────────────────────────────┘

PRÄGNANZ (simplest correct interpretation):
  ┌────────────────────────────────────────┐
  │  Hello, Jane                           │  ← One greeting
  │  ────────────────────────────────────  │
  │  3 messages · 2 alerts · 1 approval   │  ← Compact status
  │                                        │
  │  [→ View all notifications]            │  ← One CTA
  └────────────────────────────────────────┘
  
  Same information. 60% less visual weight.
  Brain reaches correct interpretation faster.
```

---

## Context

The Law of Prägnanz (the fundamental Gestalt principle from which all others derive) states that the perceptual system prefers the simplest, most stable, most regular interpretation of sensory data. Applied to UI design, it means: every element should be reduced to the minimum required for the user to reach the correct understanding. Anything beyond that minimum is cognitive load.

This is the perceptual foundation of minimalist design, progressive disclosure, and information hierarchy.

---

## What & Why

Prägnanz is not about aesthetics — it's about cognitive efficiency. The brain automatically seeks the simplest interpretation of what it perceives. When a UI provides a simpler interpretation path, users understand it faster and with less effort. When a UI provides a complex, competing-signals environment, the brain works harder and makes more mistakes.

Prägnanz violations manifest as:
- Too many elements of similar visual weight competing for attention
- Verbose copy that conveys information that was already implied
- Decorative elements that add visual complexity without adding information
- Multiple CTAs of equal prominence where one is clearly primary

---

## How to Implement

1. **Apply the subtraction test** — For every element on a screen, ask: "What breaks if I remove this?" If the answer is "nothing," remove it.

2. **One primary action per screen** — Multiple equally prominent actions violate Prägnanz by presenting multiple "simplest interpretations" simultaneously.

3. **Reduce copy to its simplest form** — "Your account has been successfully created and is now ready to use" → "Account created." Same information, maximum Prägnanz.

4. **Use progressive disclosure** — Show the simplest interpretation first. Let users request complexity. This is Prägnanz applied temporally.

5. **Audit with a fresh eye** — After designing, wait 24 hours and look at the screen for 5 seconds. What's the first thing you understand? What's still unclear? The gap between these is a Prägnanz problem.

---

## Sources

- Max Wertheimer — Law of Prägnanz (Gestalt, 1923)
- Wolfgang Köhler — Gestalt Psychology (1929)
- Don Norman — The Design of Everyday Things (simplicity and affordance)
- Edward Tufte — The Visual Display of Quantitative Information (data-ink ratio)
