---
id: UX-290
title: Progress Visualization with the Zeigarnik Effect
category: Gamification
subcategory: Progression Systems
tags: [progress-indicator, zeigarnik-effect, motivation]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Progression systems drive retention in any product where long-term engagement is a goal"
related:
  - id: UX-080
    type: complements
  - id: UX-535
    type: complements
  - id: UX-119
    type: implements
---

# UX-290 — Progress Visualization with the Zeigarnik Effect

**Category:** Gamification · Progression Systems
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
PROFILE COMPLETION PROGRESS BAR:
┌──────────────────────────────────────────┐
│  Complete your profile                   │
│  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░  70%           │
│                                          │
│  Add a profile photo to reach 85%  →    │
└──────────────────────────────────────────┘

ONBOARDING CHECKLIST (Zeigarnik: unfinished tasks persist):
  ✓ Create account
  ✓ Set up profile
  ✓ Upload first file
  ○ Invite a teammate      ← unfinished, stays visible in UI
  ○ Connect integration

NEAR-COMPLETION EFFECT:
  ░░░░░░░░░░░░░░░░░░░░░  5%    (low motivation to continue)
  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░  75%   (high motivation — almost done!)
  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░  95%   (very high motivation to finish)
```

---

## Context

The Zeigarnik Effect, documented by psychologist Bluma Zeigarnik in 1927, states that people remember incomplete tasks better than completed ones and feel a psychological tension to complete them. Progress visualization exploits this effect: a partially completed progress bar creates cognitive tension that motivates completion. The closer to 100%, the stronger the pull.

## What & Why

Progress bars are one of the most effective engagement mechanics in product design because they combine two effects:
1. **Zeigarnik Effect** — Incomplete tasks create persistent cognitive tension
2. **Goal gradient effect** — Motivation increases as the goal approaches

A profile completion bar at 70% is more motivating than one at 10%, because the user can see the finish line. LinkedIn's "profile strength" meter drove millions of profile completions using exactly this mechanic.

Applications:
- Profile completeness indicators
- Onboarding checklists
- Feature adoption trackers
- Learning/course progress
- Achievement progress toward the next badge or level

## How to Implement

1. **Make progress visible** — Progress bars should appear in prominent, regularly-seen locations (dashboard, profile, navigation).
2. **Show what's needed for next step** — "Add a bio to reach 80%" — specific next action + specific reward.
3. **Start users above 0%** — Pre-completing one or two steps (e.g., "Account created: ✓") triggers the near-completion effect earlier.
4. **Avoid hollow progress** — Progress should reflect genuine value completion, not fabricated steps.
5. **Celebrate completion** — When 100% is reached, acknowledge it. Don't let it go unnoticed.
6. **Persistent incomplete states** — Show incomplete items in the UI (checklists, onboarding panels) until completed. Dismissing them too easily removes the Zeigarnik tension.
7. **Don't create infinite progress** — A bar that can never reach 100% (always more things to do) undermines the completion drive.

## Sources

- Bluma Zeigarnik — Zeigarnik Effect (1927)
- Yu-kai Chou — *Actionable Gamification*
- Nielsen Norman Group — "Progress Indicators Make Users Feel Less Bored" (nngroup.com)

---

## See Also

- [[UX-080-zeigarnik-effect-unfinished-tasks-drive-return-engagement|UX-080 — Zeigarnik Effect: Unfinished Tasks Drive Return Engagement (Behavioral Psychology)]]
- [[UX-535-zeigarnik-effect-persist-incomplete-tasks-and-draft-states|UX-535 — Zeigarnik Effect: Persist Incomplete Tasks and Draft States (Workflow)]]
