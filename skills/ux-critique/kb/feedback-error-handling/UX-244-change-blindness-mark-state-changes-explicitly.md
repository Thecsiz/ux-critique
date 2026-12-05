---
id: UX-244
title: Change Blindness — Mark State Changes Explicitly
category: Feedback & Error Handling
subcategory: State Communication
tags: [banner-blindness, feedback, animation, attention]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Communicating system state clearly applies to any product with loading, saving, or processing states"
related:
  - id: UX-085
    type: complements
---

# UX-244 — Change Blindness — Mark State Changes Explicitly

**Category:** Feedback & Error Handling · State Communication
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
BEFORE (poor — silent state change):
┌─────────────────────────────────┐
│  [Save]  →  [Save]              │
│  (nothing visible changed)      │
└─────────────────────────────────┘

AFTER (good — explicit state change):
┌─────────────────────────────────┐
│  [Save]  →  [✓ Saved]           │
│             ↑ color shift +     │
│               icon transition   │
│               (300ms animation) │
└─────────────────────────────────┘

STATUS INDICATOR ANATOMY:
┌───────────────────────────────────────┐
│  ● Draft    ○ Saving…   ✓ Saved       │
│  (red)      (spinner)   (green, 2s)   │
└───────────────────────────────────────┘
```

---

## Context

Change blindness is a well-documented perceptual phenomenon where users fail to notice changes on screen — even significant ones — if those changes happen without motion or visual salience cues. This occurs because the human visual system is tuned to detect motion and contrast changes rather than static differences. In UI contexts, users glancing away, scrolling, or switching focus can completely miss a state transition.

## What & Why

When an interface silently transitions states — a record saves, a filter applies, a background process completes — users have no feedback loop to close. This creates uncertainty: "Did it work? Did I click that?" Without explicit state marking, users repeat actions, lose trust in the system, or miss critical status signals.

Explicit state change marking solves this by:
- Triggering motion (animation) that catches peripheral vision
- Using color and iconography shifts to differentiate states
- Providing temporal persistence so users who looked away can catch up

## How to Implement

1. **Animate state transitions** — Use short (150–400ms) transitions for color, icon, or label changes. Avoid instant cuts for state feedback.
2. **Differentiate states clearly** — Idle, loading, success, and error states must be visually distinct. Don't rely on color alone; pair with icon and/or label change.
3. **Persist success states briefly** — Show a "Saved" or "Done" indicator for 1.5–3 seconds before reverting. Don't revert instantaneously.
4. **Use motion strategically** — A subtle pulse, checkmark draw, or slide-in draws the eye without distracting.
5. **Avoid relying on position alone** — A spinner that appears in the same spot as idle content may not register as a change.
6. **Test with distracted users** — Change blindness testing should include tasks where users are mildly distracted, not laser-focused on the element.

## Sources

- Nielsen Norman Group — "Change Blindness in UX" (nngroup.com)
- Nielsen Norman Group — "Animation for Attention and Comprehension" (nngroup.com)
