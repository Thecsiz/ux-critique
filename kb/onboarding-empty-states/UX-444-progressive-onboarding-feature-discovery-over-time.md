---
id: UX-444
title: Progressive Onboarding (Feature Discovery Over Time)
category: Onboarding & Empty States
subcategory: Onboarding Strategy
tags: [onboarding, discoverability, engagement, animation]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Onboarding strategy applies to any product where activation rate is a key growth metric"
---

# UX-444 — Progressive Onboarding (Feature Discovery Over Time)

**Category:** Onboarding & Empty States · Onboarding Strategy
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Week 1: Core feature tips
  ╭────────────────────────────────────╮
  │ 💡 Tip: You can star any report   │ [Got it] [×]
  │ to add it to your dashboard.      │
  ╰────────────────────────────────────╯

Week 2: Advanced feature (triggered by usage):
  ╭────────────────────────────────────╮
  │ 💡 You've created 5 reports!      │ [×]
  │ Now try scheduling them to send   │
  │ automatically.  [See how]         │
  ╰────────────────────────────────────╯
```

---

## Context

Showing all product features in a first-run tour overwhelms users. Most features aren't relevant until the user reaches a certain level of engagement with the product. Progressive onboarding surfaces feature education at the moment of relevance — triggered by usage patterns or elapsed time.

## What & Why

The optimal onboarding strategy for complex products:
1. **Day 1**: guide to core value (the minimum to get value from the product)
2. **Day 7**: introduce adjacent features the user hasn't tried yet
3. **Triggered milestones**: when user completes X, introduce related feature Y
4. **Passive discovery**: tooltips and hints that appear near features the user is approaching

This prevents the "information dump" problem of first-run tours that users skip entirely, while ensuring features are discovered before they go permanently unnoticed.

## How to Implement

1. **Map the feature discovery path as a dependency graph** — identify which features build on each other. Users must understand basic record creation before they can learn bulk operations; they must use filters before they can learn saved views. Document these dependencies explicitly: Feature A is a prerequisite for Feature B. This graph determines the order tips appear.
2. **Define trigger events for each feature introduction** — specify exactly when each feature becomes relevant: "After creating 5+ records, introduce bulk actions." "After 3 logins, introduce keyboard shortcuts." "After using filters 3 times, introduce saved views." Time-based triggers (day 3, day 7) are weaker than behavior-based triggers because they don't account for usage intensity.
3. **Implement contextual tips as tooltip-style callouts near the feature** — anchor the tip visually to the relevant UI element with an arrow or highlight. The tip should be 1-2 sentences: "Tip: Select multiple rows and use Bulk Actions to update them all at once." Include a small "Try it" CTA where possible. Tips should not block the feature they describe.
4. **Show only one tip at a time** — if multiple features become eligible simultaneously, prioritize by value impact and queue the rest. Showing 3 tips competing for attention on the same screen overwhelms the user and reduces the effectiveness of all of them. Implement a tip queue with a minimum 24-hour gap between consecutive tips.
5. **Respect dismissal permanently** — if a user closes a tip, store that dismissal in their profile and never resurface the same tip. Optionally offer a "Show all tips" option in settings for users who want to revisit dismissed guidance. Aggressive re-surfacing of dismissed tips trains users to ignore all future tips.
6. **Track feature adoption rates to identify onboarding gaps** — measure what percentage of users adopt each feature within their first 30 days. Features with adoption below 30% despite being valuable are candidates for improved progressive onboarding. A/B test different tip timing and copy to optimize discovery rates.

## Sources

- Nielsen Norman Group — Progressive Onboarding (nngroup.com)
- Nielsen Norman Group — Product Tours (nngroup.com)
