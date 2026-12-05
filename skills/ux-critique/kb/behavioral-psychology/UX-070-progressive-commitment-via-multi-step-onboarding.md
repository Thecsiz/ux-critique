---
id: UX-070
title: Progressive Commitment via Multi-Step Onboarding
category: Behavioral Psychology
subcategory: Persuasion
tags: [commitment, consistency, onboarding, activation]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Fundamental human bias — affects user decision-making in virtually every interface with choices"
related:
  - id: UX-071
    type: complements
---

# UX-070 — Progressive Commitment via Multi-Step Onboarding

**Category:** Behavioral Psychology · Persuasion
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Progressive commitment ladder:

Step 1 (lowest friction)      Step 2               Step 3 (highest friction)
┌───────────────────────┐    ┌──────────────────┐  ┌──────────────────────┐
│ What do you want to   │    │ What's your role?│  │ Invite your team     │
│ accomplish?           │    │                  │  │                      │
│                       │    │ ○ Designer       │  │ Enter emails...      │
│ ○ Build websites      │    │ ○ Developer      │  │                      │
│ ○ Run campaigns       │    │ ○ Manager        │  │ [Skip for now]       │
│ ○ Manage projects     │    │ ○ Other          │  │ [Send invites]       │
│                       │    │                  │  │                      │
│ [Get started →]       │    │ [Continue →]     │  └──────────────────────┘
└───────────────────────┘    └──────────────────┘
      1 click                   1 click                 Optional

Commitment grows with each step — sunk cost creates forward momentum
```

---

## Context
Apply to onboarding flows, multi-step checkout processes, account setup wizards, and any multi-stage conversion funnel. Progressive commitment is particularly powerful for high-value conversions (enterprise sales, credit card sign-ups, trial-to-paid) where asking for full commitment upfront creates abandonment.

## What & Why
**Progressive commitment** exploits two psychological mechanisms:

**1. Foot-in-the-door technique (Freedman & Fraser, 1966):** People who agree to a small initial request are significantly more likely to comply with a subsequent larger request. Once someone has said "yes" to something small, they've established an identity as a "yes person" for this context and seek consistency with that identity.

**2. Commitment and Consistency (Cialdini, 1984):** Once people make a choice or take a position, they encounter personal and interpersonal pressure to behave consistently with that commitment. Sunk effort (time, information given, choices made) raises psychological commitment to completing.

**In onboarding design:**
- Step 1: 1–2 questions, very low effort → first yes
- Step 2: Role/context questions → deeper personalization investment
- Step 3: Feature preference or goal setting → product-specific commitment
- Step 4: Team invitation, data import, or integration setup → high-value, high-effort step, now taken by a committed user

The key insight: **users who complete the first step are significantly more likely to complete subsequent steps than users who encounter all steps simultaneously.** The first yes creates forward momentum.

**Email capture timing:** Collect email at step 1 (or before showing the flow). Users who abandon after step 1 can be re-engaged via email; users who abandon a single-page form cannot.

**The "save progress" mechanic:** For longer sequences, allowing users to save and return converts abandonment events into paused processes. "You're 60% done — finish setup" emails are highly effective re-engagement tools.

## How to Implement
1. **Sequence steps from lowest to highest friction.** The first step should be trivially easy — a single choice or question. The effort ramps up only after commitment is established.
2. **Capture email before deep setup.** Step 1 in the sequence should capture email (if not already captured at signup) so abandoners can be re-engaged.
3. **Make mid-sequence steps feel like personalization, not interrogation.** "Help us personalize your experience" framing makes information-gathering feel like a service. "We need your data" framing feels extractive.
4. **Allow "skip" on optional steps.** The goal is forward progress, not complete data capture. Optional steps should be clearly skippable; their value should be communicated ("We'll customize your feed if you answer").
5. **Show progress throughout.** Progress indicators reduce anxiety about total length and activate the goal gradient effect (UX-061).
6. **Gate high-effort steps behind earlier commitment.** Don't ask users to import 10,000 contacts until they've demonstrated enough commitment (completed 3+ onboarding steps) to make the effort worthwhile for them.
7. **Re-engagement for abandoners.** Email users who abandoned mid-flow: "You were this close to finishing setup. Here's what's waiting for you." Personalize with step they stopped at.
8. **Measure step-by-step conversion.** Funnel analytics on each step identify where commitment breaks. High drop-off at a specific step → that step has too much friction or insufficient motivation.

## Sources
- Freedman, J. & Fraser, S. — Compliance Without Pressure (1966)
- Robert Cialdini — Influence: The Psychology of Persuasion (1984)
- Nielsen Norman Group — Onboarding UX (nngroup.com)
- BJ Fogg — Behavior Model (behaviormodel.org)
