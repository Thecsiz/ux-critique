---
id: UX-420
title: Transitions and Animations — 150-300ms for State Changes
category: Interaction Patterns
subcategory: Motion & Emotion
tags: [animation]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard interaction convention — users expect this behavior in all interactive interfaces"
---

# UX-420 — Transitions and Animations — 150-300ms for State Changes

**Category:** Interaction Patterns · Motion Design
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ Timing guide:                                                                │
│   <100ms  → Too fast, feels instantaneous (good for hover states)            │
│   150ms   → Snappy, state change feels responsive [✓ hover, toggles]         │
│   200ms   → Default for most micro-transitions  [✓ most animations]          │
│   300ms   → Moderate, visible motion            [✓ panels, modals]           │
│   400ms+  → Slow, cinematic, use sparingly      [onboarding, empty states]   │
│   >500ms  → Too slow for functional UI                                       │
│                                                                              │
│ Easing:                                                                      │
│   ease-out   → elements entering the screen (natural deceleration)           │
│   ease-in    → elements leaving the screen (natural acceleration)            │
│   ease-in-out → elements moving between positions                            │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## Context

Animation timing directly affects perceived quality and responsiveness. Too fast = janky, unnoticed. Too slow = the UI feels sluggish and the animation draws attention to itself. The 150–300ms range is grounded in human perception research.

## What & Why

The human visual system perceives:
- <100ms: instantaneous (no animation perceived)
- 100–300ms: quick, responsive action
- 300–1000ms: animated, deliberate motion
- >1000ms: slow, potentially frustrating

For UI transitions, the goal is to communicate change without making users wait. Animation should **serve communication**, not showcase technical capability.

Appropriate animations:
- State changes (hover, press, toggle): 100–200ms
- Component entrance (modal, panel, dropdown): 200–300ms
- Page transitions: 200–400ms
- Onboarding/celebration: 400–600ms

## How to Implement

1. **Default to 200ms** — for most microinteractions. Document the rationale for the default so future designers understand the decision.
2. **Use CSS transitions** — for simple property changes; CSS keyframes for complex sequences. Keep animations under 300ms and respect the prefers-reduced-motion media query.
3. **Easing curves** — `ease-out` for entrances, `ease-in` for exits, `ease-in-out` for position changes. Apply this consistently across all instances in the interface to build user expectations.
4. **Respect `prefers-reduced-motion`** — disable or reduce animations for users with vestibular sensitivities. Keep animations under 300ms and respect the prefers-reduced-motion media query.
5. **Don't animate size changes of text containers** — can cause layout reflow. Violations of this rule should be flagged in design reviews as high-priority issues.
6. **Consistency** — the same type of animation should use the same duration/easing across the app. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Animation for Attention and Comprehension (nngroup.com)
- Google Material Design — Motion (m3.material.io)
- Apple HIG — Animation (developer.apple.com/design)
