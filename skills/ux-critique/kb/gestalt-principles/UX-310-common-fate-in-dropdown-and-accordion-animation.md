---
id: UX-310
title: "Common Fate in Dropdown and Accordion Animation"
category: Gestalt Principles
subcategory: Common Fate
tags: [common-fate, modal, progressive-disclosure, animation, navigation]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Perceptual law that governs how every user groups and interprets visual elements on screen"
related:
  - id: UX-311
    type: deepens
---

# UX-310 — Common Fate in Dropdown and Accordion Animation

**Category:** Gestalt Principles · Common Fate
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
ACCORDION — Common Fate between chevron + content

Collapsed:
  ┌─────────────────────────────┐
  │  Section A             [∨]  │  ← Chevron down
  ├─────────────────────────────┤
  │  Section B             [∨]  │
  └─────────────────────────────┘

Expanding (animated simultaneously):
  ┌─────────────────────────────┐
  │  Section A             [∧]  │  ← Chevron rotates 180° 
  │  ─────────────────────────  │    at the SAME TIME as
  │  Content reveals here...    │    content slides down
  │  More content...            │  ← Common Fate = one action
  ├─────────────────────────────┤
  │  Section B             [∨]  │
  └─────────────────────────────┘

❌ WRONG — chevron animates after content
  The chevron appearing to "catch up" breaks the
  perceived single-action bond
```

---

## Context

Accordions and dropdowns use motion to reveal hidden content. Common Fate dictates that the trigger element (chevron, arrow, button) and the revealed content must animate in perfect synchrony. When they do, users perceive a single action. When they're desynchronized, users perceive two separate events — which creates confusion about what caused what.

This is among the most common micro-interaction failures in component libraries.

---

## What & Why

The chevron or arrow icon is a visual indicator of the disclosure state. It must rotate/transform at the exact same time as content expands. This synchronized motion:

1. **Confirms causation** — user perceives their tap/click as triggering a single unified response
2. **Signals completion** — the icon's resting state (fully rotated) confirms the action is complete
3. **Groups the interactive system** — trigger + content are perceived as one object, not two

The same principle applies to dropdown menus: the trigger button's active state should hold for exactly as long as the menu is animating into view, then resolve simultaneously with the menu becoming interactive.

---

## How to Implement

1. **Single animation event, multiple targets:**
```css
/* Both the chevron and content share the same transition duration */
.accordion-icon {
  transition: transform 200ms ease;
}
.accordion-content {
  transition: max-height 200ms ease, opacity 200ms ease;
}
/* Both triggered by the same class toggle */
.accordion.open .accordion-icon { transform: rotate(180deg); }
.accordion.open .accordion-content { max-height: 400px; opacity: 1; }
```

2. **Avoid JavaScript-based sequential animation** — Don't animate icon in `onTransitionEnd` of content. Use CSS transitions on a shared parent class.

3. **Match easing curves** — Icon rotation and content expansion should use the same easing. Mismatched easing makes them feel like separate events.

4. **Dropdown triggers** — Keep the trigger in its "active/pressed" state until the menu has fully animated in. Release simultaneously.

5. **Test at 0.25x speed** — Slow the animation down to verify true synchrony. Frame-by-frame desync is often invisible at real speed but present in code.

---

## Sources

- Max Wertheimer — Common Fate perceptual grouping (1912)
- Nielsen Norman Group — "Animation in UX" (nngroup.com)
- Material Design Motion Guidelines — m3.material.io
