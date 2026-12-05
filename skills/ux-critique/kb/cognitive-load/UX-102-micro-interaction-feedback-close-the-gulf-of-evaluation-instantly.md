---
id: UX-102
title: "Micro-interaction Feedback: Close the Gulf of Evaluation Instantly"
category: Cognitive Load
subcategory: Perceptual Processing
tags: [animation, feedback, doherty-threshold]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Perceptual processing constraints affect every user scanning any visual interface"
related:
  - id: UX-257
    type: complements
---

# UX-102 — Micro-interaction Feedback: Close the Gulf of Evaluation Instantly

**Category:** Cognitive Load · Perception
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Action → feedback timing:

< 100ms   Feels instantaneous (no perceived delay)
100-300ms Feels responsive (no additional feedback needed for simple actions)
300-1000ms Noticeable delay — loading indicator appropriate
1-10s     Slow — progress indicator with estimated time required
> 10s     Very slow — background processing with notification on completion

Toggle interaction anatomy:
┌─────────────────────────────────────────────────┐
│ Before:  [○────────]  Notifications OFF   [1]  │
│                                                 │
│ On click (immediate visual response):            │
│          [────────●]  Notifications ON    [2]  │
│           ↑ animation (200ms)                   │
│                                                 │
│ Loading state (if server call needed):           │
│          [⟳───────]  Saving...                 │
│                                                 │
│ Confirmed:                                       │
│          [────────●]  Notifications ON    [3]  │
└─────────────────────────────────────────────────┘

[1] Initial state — clearly off
[2] Immediate visual response — before server confirms
[3] Server-confirmed state (if different, revert with explanation)
```

---

## Context
Apply to every interactive element in every product: buttons, toggles, form inputs, drag handles, expandable sections, and any UI element that responds to user actions. Micro-interaction feedback is the foundational layer of interface responsiveness — its absence makes interfaces feel broken.

## What & Why
Don Norman's **Gulf of Evaluation** (The Design of Everyday Things, 1988): The gap between the actual state of the system and a user's perception of that state. When users act on a system, they need feedback to understand whether the action had the intended effect. Without feedback, users can't evaluate whether to continue, repeat, or correct.

**Micro-interactions** (Dan Saffer, Micro-interactions, 2013) are the small, contained product moments built around a single use case — a like button animation, a toggle switching, a form field validating. They provide the immediate feedback that closes the Gulf of Evaluation.

**Response time research (Nielsen, 1993):**
- 0.1 seconds: User feels the system is reacting instantaneously
- 1 second: User notices the delay but stays on task
- 10 seconds: User's attention drifts; needs progress feedback

**Optimistic UI pattern:** For actions that trigger server calls (e.g., a toggle that saves a preference), show the final state immediately (optimistically) and reconcile with the server asynchronously. If the server call fails, revert with an error message. This pattern makes modern web apps feel fast despite network latency.

**The cognitive load connection:** Immediate feedback removes uncertainty. Without it, users must hold the question "Did that work?" in working memory while waiting for evidence. This suspense occupies cognitive resources unnecessarily.

**What good micro-interaction feedback communicates:**
- Confirmation: "Yes, your action was received"
- State: "Here's the new state after your action"
- Progress: "Your action is in process, here's how far along"
- Error: "Your action failed for this reason, here's how to correct it"

## How to Implement
1. **Every button click needs a response within 100ms.** At minimum: visual state change (active/pressed state). If processing takes longer, add a loading state immediately after the click.
2. **Implement toggle micro-animations.** Toggles, checkboxes, and state switches should animate between states (150–200ms). The motion communicates change more effectively than a static swap.
3. **Optimistic UI for toggle preferences.** For non-critical preferences (notification settings, theme, layout), apply the change immediately and sync to the server asynchronously. Only revert if the sync fails.
4. **Loading states for all server-dependent actions.** Any action that triggers a server call (form submit, save, delete, API calls) needs a loading state: button spins/dims, skeleton loader appears, progress bar activates. Never zero feedback during a server wait.
5. **Error micro-interactions.** Form validation errors: a brief red-tint animation on the field + error message appearance. Shake animation on invalid submit attempts (used by many login forms to indicate wrong credentials).
6. **Success micro-interactions.** Check animations, confetti for milestone moments, subtle color flashes, and positive confirmation text. These close the positive loop and reinforce completion.
7. **Respect prefers-reduced-motion.** CSS: `@media (prefers-reduced-motion: reduce)` — animations should be disabled or substantially reduced for users who have requested this (vestibular disorders, motion sensitivity).
8. **Test at slower speeds.** Micro-interactions designed on a fast machine may be too fast on low-end devices. Test on throttled connections and older hardware.

## Sources
- Don Norman — The Design of Everyday Things (2013)
- Dan Saffer — Micro-interactions (2013)
- Nielsen, J. — Response Time Limits (nngroup.com)
- Google Material Design — Motion (m3.material.io)
