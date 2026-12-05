---
id: UX-055
title: "BJ Fogg's Behavior Model: Motivation, Ability, and Prompts"
category: Behavioral Psychology
subcategory: Habit Formation
tags: [fogg-behavior-model, motivation, nudge]
practicality: 5
wireframe: false
implementation_type: prose
verifiability: mixed
practicality_reason: "Fundamental human bias — affects user decision-making in virtually every interface with choices"
---

# UX-055 — BJ Fogg's Behavior Model: Motivation, Ability, and Prompts

**Category:** Behavioral Psychology · Habit Formation
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Context
Apply when designing for behavior change, habit formation, or first-time feature adoption. The Fogg Behavior Model is a diagnostic framework first — use it to identify *why* a desired behavior isn't happening, then apply the correct lever. Used by product teams at virtually every major consumer tech company.

## What & Why
BJ Fogg's Behavior Model (B=MAP) proposes that a behavior (B) occurs when three elements converge simultaneously:
- **M** — Motivation (does the person want to do it?)
- **A** — Ability (can the person do it easily?)
- **P** — Prompt (is there a trigger to do it now?)

**All three must align.** If any element is absent, the behavior does not occur:
- High motivation + low ability = frustrated non-action (e.g., user wants to complete onboarding but it's too complex)
- High ability + low motivation = ignored prompts (e.g., user knows how to upgrade but doesn't see value)
- High motivation + high ability + no prompt = missed behavior (e.g., user would use a feature if reminded, but never encounters the prompt)

**Motivation levers:**
- Sensation: pleasure/pain (instant gratification or avoidance of discomfort)
- Anticipation: hope/fear (future positive or negative outcomes)
- Belonging: social acceptance/rejection (what do peers think?)
Motivation fluctuates. Designing for peak motivation moments (post-success, referral moments) maximizes conversions.

**Ability levers:** Fogg identifies 6 ability factors:
1. Time required
2. Money required
3. Physical effort required
4. Cognitive effort required
5. Social deviation (does it require bucking social norms?)
6. Non-routine (is it unfamiliar?)
**The solution to low ability is always simplification** — never motivation increase. Trying to motivate users to do hard things is far less effective than making the thing easier.

**Prompt types:**
- **Spark** (facilitator prompt): Used when motivation is low. Provides motivation alongside the prompt. Example: "You're 1 step away from unlocking your free month."
- **Facilitator** (ability prompt): Used when ability is low. Provides help alongside the prompt. Example: "We'll set this up for you in 30 seconds."
- **Signal** (neutral reminder): Used when motivation and ability are already high. Just a reminder. Example: "Your weekly report is ready."

**The Fogg Behavior Model as diagnostic tool:**
When a desired behavior isn't happening, ask:
1. Is motivation too low? → Need spark/incentive/value communication
2. Is ability too low? → Need simplification, automation, guided flows
3. Is the prompt absent/wrong? → Need better timing, better channel, better cue

## How to Implement
1. **Map target behaviors to M-A-P.** For each desired behavior (sign up, complete onboarding, share, upgrade), assess current motivation, ability, and prompt quality.
2. **Fix ability first.** Simplification has higher ROI than motivation campaigns. Remove steps, pre-fill data, reduce required fields, automate what users shouldn't have to do manually.
3. **Design prompts for context.** A prompt is only effective if it arrives when the user is likely to be motivated and able. Email nudges work best when action is 1 click away. In-app prompts work best at moments of peak engagement.
4. **Match prompt type to the situation.** Low-motivation users need sparks (value emphasis, social proof, scarcity). Low-ability users need facilitator prompts (guided help, pre-configuration). High-MAB users need minimal signals.
5. **Tiny habits.** Fogg's follow-on work (Tiny Habits, 2019) shows that starting with very small behaviors (so small they require almost no motivation or ability) and anchoring them to existing habits creates reliable behavior change.
6. **Onboarding application:** First action should require minimum motivation and minimum ability (one click, instant gratification). Each step raises commitment gradually.

## Sources
- BJ Fogg — Tiny Habits (2019)
- BJ Fogg — Persuasive Technology (2002)
- BJ Fogg — Behavior Model (behaviormodel.org)
- Nielsen Norman Group — Designing for Behavior Change (nngroup.com)
