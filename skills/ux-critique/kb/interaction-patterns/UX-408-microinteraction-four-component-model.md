---
id: UX-408
title: Microinteraction Four-Component Model
category: Interaction Patterns
subcategory: State & Feedback
tags: [animation, feedback, affordance, configuration]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Common interaction pattern that most products with direct manipulation or real-time UI should implement"
---

# UX-408 — Microinteraction Four-Component Model

**Category:** Interaction Patterns · Microinteractions
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌───────────────────────────────────────────────────────────────────┐
│ Like button microinteraction:                                     │
│   1. Trigger:  User clicks ♡ button                               │
│   2. Rules:    If not liked → like; if liked → unlike             │
│   3. Feedback: ♡ → ♥ (color fill) + bounce animation + count +1   │
│   4. Loops:    Stays filled until clicked again; count persists   │
│                                                                   │
│ Toggle switch:                                                    │
│   Trigger → click                                                 │
│   Rules → flip state                                              │
│   Feedback → slide animation + color change + label updates       │
│   Loops → persists across sessions                                │
└───────────────────────────────────────────────────────────────────┘
```

---

## Context

Microinteractions are contained, single-purpose interactions: liking a post, toggling a setting, pulling to refresh, setting an alarm. Dan Saffer's framework of four components provides a design checklist for every microinteraction in a product.

## What & Why

The four components:
1. **Trigger**: what initiates the microinteraction (user action or system event)
2. **Rules**: what happens when triggered (the logic)
3. **Feedback**: how the system communicates what happened (visual, auditory, haptic)
4. **Loops & Modes**: what happens over time (does it repeat? what's the meta-behavior?)

Well-designed microinteractions:
- Confirm that an action registered
- Communicate system state changes
- Make products feel alive and responsive
- Build brand personality through motion and sound

Poorly designed: silent, unresponsive, or over-animated to the point of distraction.

## How to Implement

1. **Trigger** — be intentional about user-triggered vs. system-triggered. Avoid unexpected system triggers. Violations of this rule should be flagged in design reviews as high-priority issues.
2. **Rules** — keep simple. A microinteraction should do one thing. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
3. **Feedback**: choose the lightest effective medium: color change > animation > sound. Duration: 150–300ms (see UX-420).
4. **Loops**: consider idle state (what if nothing happens?), error loop (what if it fails?), meta-loop (long-term behavior change after many uses).
5. **Don't over-microinteract** — not every click needs animation. Reserve for meaningful state changes. Violations of this rule should be flagged in design reviews as high-priority issues.

## Sources

- Dan Saffer — Microinteractions: Designing with Details
- Nielsen Norman Group — Microinteractions (nngroup.com)
