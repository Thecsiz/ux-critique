---
id: UX-484
title: "Information Scent: Make Links and Labels Predictive of Destination"
category: Reading Psychology
subcategory: UX Writing
tags: [scanning, navigation, forms, consistency]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: felt
practicality_reason: "Microcopy and UX writing guide every user interaction — unclear text causes errors and abandonment"
related:
  - id: UX-136
    type: complements
  - id: UX-382
    type: complements
---

# UX-484 — Information Scent: Make Links and Labels Predictive of Destination

**Category:** Reading Psychology · Navigation & Labels
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌───────────────────────────────────────────────────────────┐
│ ✗ Weak information scent:                                 │
│   "Click here" → user doesn't know where they're going    │
│   "Learn more" → what will I learn more about?            │
│   "Manage"     → manage what?                             │
│                                                           │
│ ✓ Strong information scent:                               │
│   "Download the Q3 Revenue Report (PDF)"                  │
│   "Learn more about expense approval workflows"           │
│   "Manage team notification settings"                     │
│                                                           │
│ Scent = destination predictability from link text alone   │
└───────────────────────────────────────────────────────────┘
```

---

## Context

Information scent (coined by Peter Pirolli, based on animal foraging behavior) describes how much a navigation element — link, label, button — predicts the content or destination it leads to. Strong scent = confident clicks; weak scent = uncertain navigation.

## What & Why

Users decide whether to follow a link based on the "scent" it provides — how well it predicts that the destination will satisfy their information need.

Weak scent causes:
- Users don't click links they should click (low confidence)
- Users click and immediately leave when the destination doesn't match expectations
- Navigation frustration and higher abandonment

Strong scent requires:
- **Specific labels**: "Q3 Revenue Report" not "Report"
- **Destination-descriptive text**: what will the user find?
- **Format hints**: "(PDF)", "(external link)", "(5 min video)"
- **Contextual relevance**: the link label should use the user's language, not internal terminology

## How to Implement

1. **Rewrite "click here" and "learn more"** — with specific destination descriptions. Apply this consistently across all instances in the interface to build user expectations.
2. **Include format hints** — for non-HTML destinations: [PDF], [XLS], [Video]. Apply this consistently across all instances in the interface to build user expectations.
3. **Use user vocabulary in labels** — conduct user research or card sorting to identify how users describe things. Recruit 5-8 representative users for sufficient coverage of common patterns.
4. **Match link text to destination page title** — the title at the destination should match what the link promised. Test labels with 5 representative users — if any misinterpret the meaning, revise.
5. **Test with click tests** — given a task, do users click the right links with confidence?.

## Sources

- Nielsen Norman Group — Information Scent (nngroup.com)
- Nielsen Norman Group — Drilling Down vs. Pogo-Sticking (nngroup.com)
