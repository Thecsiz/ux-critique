---
id: UX-473
title: "Attention Distraction: Minimize Competing Stimuli During Reading Tasks"
category: Reading Psychology
subcategory: Attention & Memory
tags: [attention, focus-management, scanning, cognitive-load]
practicality: 5
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Attention and memory constraints affect every user in every interface — they are not optional considerations"
related:
  - id: UX-082
    type: complements
---

# UX-473 — Attention Distraction: Minimize Competing Stimuli During Reading Tasks

**Category:** Reading Psychology · Attention
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Context

Human attention is a limited resource. During reading-intensive tasks — reviewing contracts, reading reports, analyzing data — competing stimuli (animations, notifications, sidebar activity, blinking indicators) interrupt focus and degrade comprehension.

## What & Why

Attention research shows that any moving, blinking, or color-changing element in peripheral vision draws attention away from the focal task. This is involuntary — users can't simply "ignore" movement.

For reading-intensive contexts:
- Animations and transitions in sidebars or background elements are highly disruptive
- Notification badges that update frequently pull attention
- Auto-updating feeds or live data that changes while the user is reading

## How to Implement

1. **Pause background animations** — when the user enters a reading-intensive view. Apply this consistently across all instances in the interface to build user expectations.
2. **Defer notifications** — during active reading sessions; batch and show after. Apply this consistently across all instances in the interface to build user expectations.
3. **Remove auto-refresh** — from components adjacent to reading-focused content. Apply this consistently across all instances in the interface to build user expectations.
4. **Use `prefers-reduced-motion`** — media query to respect system-level preferences. Keep animations under 300ms and respect the prefers-reduced-motion media query.
5. **Design reading modes** — consider a "focus" or "reader" view that strips chrome. Apply this consistently across all instances in the interface to build user expectations.
6. **Static sidebars during reading** — live activity feeds should not update while user is reviewing a document.

## Sources

- Nielsen Norman Group — Attention and Distraction (nngroup.com)
- Laws of UX — Attention (lawsofux.com)
