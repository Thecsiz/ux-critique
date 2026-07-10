---
id: UX-062
title: Hick's Law and Decision Fatigue Reduction
category: Behavioral Psychology
subcategory: Cognitive Bias
tags: [hicks-law, decision-fatigue, choice-architecture, navigation, cognitive-load]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Cognitive biases operate unconsciously in every user decision — ignoring them leads to dark patterns or missed clarity"
related:
  - id: UX-098
    type: complements
---

# UX-062 — Hick's Law and Decision Fatigue Reduction

**Category:** Behavioral Psychology · Cognitive Bias
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT — Too many choices         ✓ CORRECT — Curated options
┌──────────────────────────────┐       ┌──────────────────────────────┐
│ Choose your plan:            │       │ Choose your plan:            │
│ ○ Free                       │       │                              │
│ ○ Basic                      │       │ ╭────────────╮  ╭──────────╮ │
│ ○ Basic Plus                 │       │ │   Starter  │  │   Pro    │ │
│ ○ Standard                   │       │ │   $9/mo    │  │  $29/mo  │ │
│ ○ Standard Plus              │       │ ╰────────────╯  ╰──────────╯ │
│ ○ Professional               │       │                              │
│ ○ Professional Plus          │       │ Need more? See Enterprise →  │
│ ○ Enterprise Basic           │       └──────────────────────────────┘
│ ○ Enterprise Pro             │
│ ○ Enterprise Plus            │
└──────────────────────────────┘
   Decision time: ~45 seconds          Decision time: ~8 seconds
```

---

## Context
Apply at every decision point in a product: navigation menus, plan selection, settings categories, feature discovery, form field groupings, and search result presentation. Hick's Law is one of the most universally applicable principles in UX — more choices always costs time, often costs conversion.

## What & Why
**Hick's Law** (W.E. Hick, 1952; R. Hyman, 1953): The time to make a decision increases logarithmically with the number of choices available. Formally: `T = b × log₂(n + 1)` where T is reaction time, n is the number of choices, and b is a constant.

The logarithmic relationship means diminishing returns: going from 2 to 4 options doubles decision time, but going from 10 to 20 options increases it by a much smaller proportion. However, in real-world UX, decision time is not the only cost:

**Decision fatigue** — coined by Roy Baumeister — describes how the quality of decisions deteriorates after making many choices. A user who has made 15 decisions navigating your product is more likely to choose poorly (or not at all) on decision 16.

**Choice overload** (Barry Schwartz, Paradox of Choice, 2004): Too many options not only slows decision-making but can cause abandonment. The classic jam study (Iyengar & Lepper, 2000) showed that 6 jam options converted significantly better than 24 — users at the 24-jar display were less likely to buy anything.

**Application to common UI patterns:**
- Navigation menus: 5–7 top-level items optimal; more requires categorization
- Plan selection: 3 options (with one highlighted) is the ideal pricing page structure
- Dropdowns: More than 8–10 options benefits from type-ahead search
- Onboarding questions: Maximum 4 answer options per question; add progressive disclosure if more are needed

## How to Implement
1. **Audit every menu and navigation structure.** Count top-level items. If >7, consider grouping into categories.
2. **Pricing: 3 plans, 1 highlighted.** Research consistently shows 3-plan pricing with a "Most Popular" or "Recommended" callout performs best. The highlighted option becomes the anchor and default.
3. **Progressive disclosure.** Don't show all options at once. Surface the most common options; provide a "more options" or "advanced" path for edge cases.
4. **Remove options, don't add.** For every new option you add to a menu or form, ask: does 90% of users need this? If not, it belongs in advanced settings.
5. **Decision sequencing.** When a complex decision must be made, break it into sequential binary or small-choice steps. "Do you want X?" → "Which version of X?" → "When should X start?" is more manageable than one screen with all parameters.
6. **Default selections.** When possible, pre-select the recommended option. Users who accept defaults are not failing to decide — they're choosing efficiently.
7. **Front-load the most important decisions.** Decision quality degrades over time. Put high-stakes choices early in flows, simple/reversible ones at the end.
8. **Context-appropriate reduction.** B2B enterprise products legitimately need more options than consumer apps. "Reduce options" doesn't mean "remove configuration" — it means "intelligently structure" via progressive disclosure, search, and smart defaults.

## Sources
- Hick, W.E. — On the Rate of Gain of Information (1952)
- Barry Schwartz — The Paradox of Choice (2004)
- Iyengar, S. & Lepper, M. — When Choice is Demotivating (2000)
- Laws of UX — Hick's Law (lawsofux.com)
- Nielsen Norman Group — Decision Making and UX (nngroup.com)

---

## See Also

- [[UX-098-hicks-law-minimize-choices-at-decision-points|UX-098 — Hick's Law: Minimize Choices at Decision Points (Cognitive Load)]]
- [[UX-066-paradox-of-choice-curated-paths-and-reduced-option-sets|UX-066 — Paradox of Choice: Curated Paths and Reduced Option Sets (Behavioral Psychology)]]
- [[UX-113-choice-overload-limit-visible-options|UX-113 — Choice Overload: Limit Visible Options (Cognitive Psychology)]]
