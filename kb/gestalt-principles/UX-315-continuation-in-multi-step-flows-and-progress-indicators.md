---
id: UX-315
title: "Continuation in Multi-Step Flows and Progress Indicators"
category: Gestalt Principles
subcategory: Continuation
tags: [continuity, progress-indicator, multi-step-form, onboarding, forms]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Perceptual law that governs how every user groups and interprets visual elements on screen"
---

# UX-315 — Continuation in Multi-Step Flows and Progress Indicators

**Category:** Gestalt Principles · Continuation
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
PROGRESS STEPPER — Continuation as forward momentum signal

  ●────────●────────○────────○
  1        2        3        4
 Done    Done    Current   Ahead

  ↑ Filled line between steps 1→2 = path traversed
  ↑ Line continues rightward = clear direction of travel
  ↑ Empty circles ahead = completion implied by the line's trajectory

BREADCRUMB — Continuation via chevron direction
  Home  ›  Products  ›  Electronics  ›  Laptops
         ↑ chevrons point right = path continues in one direction

PARTIAL PROGRESS BAR — Continuation creates completion pull
  [████████░░░░░░░░░░░░]  40%
        ↑ filled portion creates directional force
          eye travels toward the empty right side
          implies: "keep going to fill this"
```

---

## Context

Continuation describes the eye's tendency to follow established paths and lines in their implied direction. In multi-step flows, progress indicators use horizontal lines, chevrons, or partial fills to create a directional path the user is on — making the flow feel linear, predictable, and completable.

This principle is foundational to onboarding flows, checkout processes, setup wizards, and any experience with defined sequential steps.

---

## What & Why

Without continuation signals, a multi-step form feels like a series of disconnected screens. With continuation (a stepper, progress bar, or breadcrumb), users understand:
1. Where they've been
2. Where they are now
3. Where they're going

This spatial model reduces anxiety and dropout rates. Users who can see the end of a process are more likely to complete it — often called the "goal gradient effect."

Continuation cues must be directionally consistent: they should always point in the same direction (typically left-to-right in LTR interfaces) and the visual weight of the "completed" portion should feel heavier than the "upcoming" portion.

---

## How to Implement

1. **Choose the right indicator type:**
   - **Progress bar** — best for continuous processes (file upload, loading)
   - **Step indicator** — best for discrete named steps (checkout: Cart → Address → Payment → Review)
   - **Breadcrumb** — best for hierarchical navigation (not linear flows)

2. **Direction consistency** — Progress always moves left-to-right (LTR) or top-to-bottom. Never right-to-left. The directionality of the Continuation must match the reading direction.

3. **Completion feedback** — When a step is completed, the connecting line to the next step should fill (become visually heavier). This marks the traversed path.

4. **Show step count** — "Step 2 of 4" reinforces the continuation signal with explicit scope. Users who don't know how many steps remain show higher dropout.

5. **Mobile** — On narrow screens, text-heavy steppers become cramped. Simplify to a progress bar + "Step 2 of 4" text. The continuation signal is still present.

---

## Sources

- Nielsen Norman Group — "Progress Indicators Make Users Feel Less Bored" (nngroup.com)
- Don Norman — The Design of Everyday Things (mental models and flow)
- Max Wertheimer — Gestalt continuation principle
