---
id: UX-465
title: Kano Model for Feature Prioritization
category: Product Strategy
subcategory: Prioritization
tags: [prioritization, emotional-design]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Prioritization frameworks apply to every team making trade-off decisions about what to build"
---

# UX-465 — Kano Model for Feature Prioritization

**Category:** Product Strategy · Prioritization
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Kano categories:
  Must-be (threshold): expected; absent = dissatisfied; present = neutral
  Performance: more = better; less = worse (linear)
  Delighters: unexpected; present = satisfied; absent = neutral
  Indifferent: users don't care either way
  Reverse: some users dislike when present

  Satisfaction
      ▲
      │   ★ Delighters
      │        ★
      │ Perf. ↗
      │  ↗
─────────────────→ Implementation
  Must-be flat at bottom (expected baseline)
```

---

## Context

The Kano Model (Noriaki Kano, 1984) categorizes product features by how their presence or absence affects customer satisfaction. It's a powerful framework for distinguishing baseline expectations from differentiators and genuine delighters.

## What & Why

Three primary categories:

**Must-be (Basic)**: features users expect. Not having them causes strong dissatisfaction; having them doesn't increase satisfaction. (e.g., basic sorting in a data table, save functionality)

**Performance (Linear)**: more of it = more satisfaction; less = more dissatisfaction. These are the features worth investing in continuously. (e.g., search speed, accuracy of suggestions)

**Delighters (Excitement)**: unexpected features that create positive surprise. Users don't expect them; when they discover them, satisfaction spikes. (e.g., smart autofill, one-click export)

Strategy: guarantee all Must-be features, optimize Performance features, and invest in at least some Delighters.

## How to Implement

1. **Survey users** — with Kano-format questions: "How would you feel if this feature were present/absent?". Apply this consistently across all instances in the interface to build user expectations.
2. **Categorize** — each feature using the Kano evaluation grid. Apply this consistently across all instances in the interface to build user expectations.
3. **Roadmap priorities**: fix Must-be gaps first (they create hard dissatisfaction), then improve Performance features, then selectively add Delighters.
4. **Don't over-invest in Must-be** — once met, additional investment yields no satisfaction gain. Violations of this rule should be flagged in design reviews as high-priority issues.
5. **Watch for decay** — Delighters become Performance features become Must-be features over time. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Noriaki Kano — Attractive Quality and Must-be Quality (1984)
- Nielsen Norman Group — Kano Model in UX (nngroup.com)
