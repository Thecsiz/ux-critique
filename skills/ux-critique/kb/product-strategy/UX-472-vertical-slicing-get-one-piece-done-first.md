---
id: UX-472
title: Vertical Slicing — Get One Piece Done First
category: Product Strategy
subcategory: Scoping & Delivery
tags: [iteration]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Scoping practices apply to any team balancing design ambition with delivery constraints"
---

# UX-472 — Vertical Slicing — Get One Piece Done First

**Category:** Product Strategy · Delivery Strategy
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌───────────────────────────────────────────────────────┐
│ ✗ Horizontal slicing (no vertical value delivered):   │
│   Sprint 1: All UI wireframes                         │
│   Sprint 2: All API endpoints                         │
│   Sprint 3: All integrations                          │
│   → User sees nothing working until Sprint 3          │
│                                                       │
│ ✓ Vertical slicing (value at each iteration):         │
│   Sprint 1: One complete user workflow, end-to-end    │
│   Sprint 2: Second workflow                           │
│   Sprint 3: Third workflow                            │
│   → User sees working software each sprint            │
└───────────────────────────────────────────────────────┘
```

---

## Context

Vertical slicing is the practice of delivering a thin, complete slice through all system layers (UI → logic → data) rather than building complete horizontal layers (all UI, then all API, then all DB). Each slice is independently valuable and deployable.

## What & Why

The principle from Basecamp's Shape Up and agile methodology: **get one thing working all the way through before moving to the next thing**.

Benefits:
- Early feedback on real working software (not wireframes)
- Risk front-loading: integration problems discovered early
- Shippable increments at each step
- Team morale from completing real features vs. assembling parts

The instinct to do all UI design first is a horizontal slice trap — it delays any working software and delays real feedback.

## How to Implement

1. **Identify the minimal valuable slice** — one complete user journey, end-to-end. Apply this consistently across all instances in the interface to build user expectations.
2. **Design → Implement → Test that slice** — before moving to the next.
3. **What "done" means** — the feature works in production, not "UI is done" or "backend is done.". Apply this consistently across all instances in the interface to build user expectations.
4. **Sequence slices by risk** — tackle the riskiest/most uncertain slices first. Apply this consistently across all instances in the interface to build user expectations.
5. **Apply to design as well**: don't design all screens before any implementation; design one flow, build it, learn, continue.
6. **Celebrate each slice** — each working slice is demonstrable, deployable, and a real accomplishment. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Basecamp — Shape Up (basecamp.com/shapeup)
- Jeff Patton — User Story Mapping
