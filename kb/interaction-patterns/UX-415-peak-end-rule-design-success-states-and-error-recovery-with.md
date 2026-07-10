---
id: UX-415
title: Peak-End Rule — Design Success States and Error Recovery With Care
category: Interaction Patterns
subcategory: Motion & Emotion
tags: [peak-end-rule, emotional-design, feedback, error-recovery, chunking]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: felt
practicality_reason: "Common interaction pattern that most products with direct manipulation or real-time UI should implement"
related:
  - id: UX-067
    type: complements
  - id: UX-364
    type: complements
---

# UX-415 — Peak-End Rule — Design Success States and Error Recovery With Care

**Category:** Interaction Patterns · Emotional Design
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Task completion flow:
  ──────────────────────────────────────────────
  [effort]  [effort]  [effort]  ★ SUCCESS STATE ★
                                ↑
                             Peak moment + End
  ╔══════════════════════════════════════════╗
  ║  🎉 Report submitted!                   ║
  ║  It's in Sarah's queue for review.      ║
  ║  You'll be notified when it's approved. ║
  ║  [Back to Reports]  [Submit Another]    ║
  ╚══════════════════════════════════════════╝
```

---

## Context

Kahneman's peak-end rule shows that people judge experiences primarily by how they felt at the most intense moment (peak) and at the end. For software, the success state and error recovery moments are high-leverage design opportunities that shape overall perception of the product.

## What & Why

**Peak moments** in software:
- Completing a significant task
- Encountering an error
- An unexpected delight

**End moment**: how the session concludes or how a task flow ends.

Implications:
- A beautiful success state after a complex workflow leaves users with a positive final impression
- A clear, friendly error recovery turns a frustrating failure into a neutral or even positive experience
- Neutral middles don't matter as much as these bookend moments

## How to Implement

1. **Acknowledge the completion clearly** — and warmly. Apply this pattern consistently across all similar interfaces to build predictable user expectations.
2. **Confirm what happened and** — what happens next ("It's in Sarah's queue"). Apply this pattern consistently across all similar interfaces to build predictable user expectations.
3. **Offer a clear next** — action (don't strand the user on a dead-end success screen). Apply this pattern consistently across all similar interfaces to build predictable user expectations.
4. **Optional: celebratory micro-animation (confetti,** — checkmark animation) for significant completions. **Error recovery:**. Apply this pattern consistently across all similar interfaces to build predictable user expectations.
1. **Be specific about what** — went wrong. Apply this pattern consistently across all similar interfaces to build predictable user expectations.
2. **Don't blame the user.** — Don't blame the user. Apply this pattern consistently across all similar interfaces to build predictable user expectations.
3. **Provide a clear, easy** — recovery path. Apply this pattern consistently across all similar interfaces to build predictable user expectations.
4. **Preserve user input so** — they don't re-enter data. Apply this pattern consistently across all similar interfaces to build predictable user expectations.

## Sources

- Laws of UX — Peak-End Rule (lawsofux.com)
- Nielsen Norman Group — Error Message Guidelines (nngroup.com)
