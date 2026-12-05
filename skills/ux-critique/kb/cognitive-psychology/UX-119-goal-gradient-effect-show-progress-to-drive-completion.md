---
id: UX-119
title: Goal-Gradient Effect — Show Progress to Drive Completion
category: Cognitive Psychology
subcategory: Motivation & Behavior
tags: [progress-indicator, motivation, onboarding]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Core cognitive principle — shapes how every user perceives, remembers, and processes UI content"
related:
  - id: UX-061
    type: complements
---

# UX-119 — Goal-Gradient Effect — Show Progress to Drive Completion

**Category:** Cognitive Psychology · Motivation & Behavior
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Profile Setup — Step 2 of 4                           50% complete
┌──────────────────────────────────────────────────────────────┐
│  ●────────●────────○────────○                               │[1]
│  Done     Done    Active   Pending                          │
│                                                              │
│  ████████████████████░░░░░░░░░░░░░░░  50%                  │[2]
│                                                              │
│  ✓ Account created                                          │[3]
│  ✓ Email verified                                           │
│  ○ Add profile photo                   ← You are here       │
│  ○ Connect team                                              │
└──────────────────────────────────────────────────────────────┘
[1] Step indicator — shows position in sequence
[2] Progress bar — quantifies completion
[3] Checklist — makes progress tangible and scannable
```

---

## Context
Apply to onboarding flows, multi-step forms, profile completion, feature setup wizards, learning modules, and any extended task where completion is the goal. Most impactful in contexts where users commonly abandon before finishing.

## What & Why
The **Goal-Gradient Effect**, first demonstrated in rats by behaviorist Clark Hull (1932) and later extended to human behavior, describes the phenomenon where motivation to complete a task increases as we approach the goal. Animals (and humans) run faster toward the end of a maze than the beginning.

Ran Kivetz, Oleg Urminsky, and Yuhuang Zheng (2006) demonstrated this in human loyalty programs: coffee shop customers with a "buy 10, get 1 free" card visited more frequently as they approached the free coffee. Crucially, they also showed that **artificially pre-filling progress** (giving 2 "head start" stamps on a 12-stamp card vs. a 10-stamp card) significantly increased completion rates.

The UI design implication: **visible progress creates momentum.** When users can see how far they've come and how close they are to the goal, they accelerate. When progress is invisible, motivation decays and abandonment rises.

This is why onboarding checklists (Slack, Notion, Linear) show percentage-complete prominently. It's why multi-step forms show "Step 2 of 5" rather than just "Step 2." The proximity cue is doing motivational work.

The **endowed progress effect** (Nunes & Drèze, 2006) is a companion finding: users who receive artificial "head start" progress (e.g., "You've already completed Step 1 by creating your account") show higher completion rates than users who start at 0%.

## How to Implement
1. **Show step position explicitly.** "Step 2 of 4" or a stepper component on every screen of a multi-step flow. Never leave users wondering how much is left.
2. **Add a progress bar to long flows.** Any flow with 3+ steps benefits from a persistent progress indicator. Show percentage or step ratio.
3. **Use completion checklists for onboarding.** List all setup tasks with checkmarks. Show % complete in the header. This makes progress tangible and re-entry easy.
4. **Apply the endowed progress effect.** Phrase step 1 as already completed: "Account created ✓" before starting the profile setup. Pre-fill what you can from signup data.
5. **Surface near-completion states.** When users are one action away from a milestone, make it prominent: "You're almost there — one step to go."
6. **Persist partial progress.** Allow users to save and return. Losing progress on abandonment creates avoidance; preserved progress creates re-engagement.

## Sources
- Hull, C.L. — "The Goal-Gradient Hypothesis and Maze Learning," *Psychological Review* 39(1), 1932
- Kivetz, R., Urminsky, O. & Zheng, Y. — "The Goal-Gradient Hypothesis Resurrected," *Journal of Marketing Research* 43(1), 2006
- Nunes, J. & Drèze, X. — "The Endowed Progress Effect," *Journal of Consumer Research* 32(4), 2006
- Laws of UX — "Goal Gradient Effect" (lawsofux.com)
- Nielsen Norman Group — "Progress Trackers in UX" (nngroup.com)
