---
id: UX-342
title: "Past Experience / Familiarity Principle in Convention-Based Design"
category: Gestalt Principles
subcategory: Secondary Principles
tags: [familiarity, consistency, mental-model, jakobs-law]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Perceptual law that governs how every user groups and interprets visual elements on screen"
related:
  - id: UX-120
    type: complements
---

# UX-342 — Past Experience / Familiarity Principle in Convention-Based Design

**Category:** Gestalt Principles · Past Experience
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
CONVENTION MAPPING — Past Experience dictates interpretation

Standard conventions users recognize instantly:

  ☰  =  Navigation menu (hamburger, established ~2013)
  🔍  =  Search
  🛒  =  Shopping cart
  ← →  =  Back/Forward
  ┌─ Logo (top-left) = Home
  
  These work not because they're inherently intuitive,
  but because billions of users have learned them through
  Past Experience across many products.

INNOVATION vs. CONVENTION:

  Innovative but unfamiliar:
  [◈] Custom icon for "Settings"  ← Users must learn this
  
  Conventional but instantly parsed:
  [⚙] Standard gear icon          ← No learning required
  
  Jakob's Law: Users spend most of their time on OTHER sites.
  They expect your site to work like all the others.
```

---

## Context

Past Experience (also called "Familiarity") is the Gestalt principle that prior learning influences perception — we perceive stimuli according to what we've seen before. In UI design, this manifests as the value of conventions: interaction patterns, visual metaphors, and layout structures that users have learned across multiple products become zero-cost affordances on new products.

Jakob Nielsen formalized this as "Jakob's Law": users prefer your site to work the same way as all the other sites they already know.

---

## What & Why

Convention-based design exploits Past Experience to eliminate learning cost. When a user sees a search icon (magnifying glass), they don't evaluate whether it's interactive — they already know. This is perceptual recognition rather than recall or evaluation.

Breaking conventions:
1. Forces users to learn new patterns (learning cost)
2. Requires more cognitive engagement (higher load)
3. Risks error (user applies old mental model to new pattern)

When to break conventions:
- When the innovation provides a significantly better experience
- When the conventional pattern doesn't serve the specific use case
- When you can invest in onboarding to teach the new pattern
- When the new pattern will itself become a convention (network effect)

---

## How to Implement

1. **Audit against platform conventions** — iOS, Android, and web each have established conventions. Review platform HIG (Human Interface Guidelines) before designing novel patterns.

2. **Don't reinvent navigation** — Top navigation (desktop), bottom tab bar (mobile), hamburger for secondary nav — these are load-bearing conventions. Deviating requires strong evidence of benefit.

3. **Apply conventions to component roles:**
   - Primary action: rightmost in form dialogs
   - Destructive action: red or outlined, never the default
   - Cancel: leftmost, less prominent
   - Link: underlined in body text, colored

4. **Conduct convention-testing** — In usability tests, ask users to complete tasks involving your non-standard patterns. Confusion, hesitation, or backtracking indicates the convention is not established.

5. **Document intentional breaks** — When breaking a convention is justified, document why in your design system. Future designers should understand the rationale, not assume it's ignorance.

---

## Sources

- Nielsen Norman Group — Jakob's Law of Internet User Experience (nngroup.com)
- Don Norman — The Design of Everyday Things (mental models and convention)
- Wolfgang Köhler — Past experience in Gestalt perception
- Steve Krug — Don't Make Me Think (2000)
