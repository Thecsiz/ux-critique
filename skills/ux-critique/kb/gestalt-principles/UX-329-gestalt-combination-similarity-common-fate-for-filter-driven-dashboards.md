---
id: UX-329
title: "Gestalt Combination: Similarity + Common Fate for Filter-Driven Dashboards"
category: Gestalt Principles
subcategory: Similarity
tags: [similarity, common-fate, dashboard, filtering, design-thinking]
practicality: 4
wireframe: true
implementation_type: mixed
verifiability: mixed
practicality_reason: "Visual perception principle that applies to most layouts where grouping or hierarchy matters"
related:
  - id: UX-331
    type: deepens
---

# UX-329 — Gestalt Combination: Similarity + Common Fate for Filter-Driven Dashboards

**Category:** Gestalt Principles · Similarity
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
FILTER-DRIVEN DASHBOARD — Similarity + Common Fate

BEFORE FILTER:
  [Filter: All Regions ▼]

  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐
  │ North  │  │ South  │  │ East   │  │ West   │  ← All cards same style
  │ $1.2M  │  │ $980K  │  │ $1.4M  │  │ $760K  │    (Similarity = same type)
  └────────┘  └────────┘  └────────┘  └────────┘

AFTER FILTER — "West only" selected:
  [Filter: West ▼]

  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐
  │ North  │  │ South  │  │ East   │  │ West   │
  │░░░░░░░░│  │░░░░░░░░│  │░░░░░░░░│  │ $760K  │  ← 3 cards dim together
  │░$1.2M░░│  │░$980K░░│  │░$1.4M░░│  │ ACTIVE │    (Common Fate = same group)
  └────────┘  └────────┘  └────────┘  └────────┘
       ↑           ↑           ↑
  All inactive cards fade simultaneously → perceived as "excluded group"
  Active card stays → perceived as "selected group"
```

---

## Context

Filter-driven dashboards combine two Gestalt principles to communicate filter state. Similarity (all cards share identical style) establishes them as a homogeneous set before filtering. Common Fate (excluded cards dim/change state simultaneously) groups them as "not selected" — while the active item(s) remain visually distinct.

This combination is the perceptual basis of all effective filter and toggle UI patterns.

---

## What & Why

**Similarity** sets the baseline: "all these cards are the same type of thing, representing equivalent data." Users understand they're looking at peers.

**Common Fate** communicates selection: "these cards all changed together = they belong to the same group." The excluded cards' simultaneous state change groups them as "unselected" — making the filter result immediately legible without reading any labels.

Without Common Fate (excluded cards dim one by one with staggered timing), the grouping signal is lost. Users perceive individual items being affected rather than a group being excluded.

---

## How to Implement

1. **Similarity baseline** — Ensure all filterable cards use identical visual treatment before filtering. Any pre-existing visual differentiation becomes ambiguous when filters are applied.

2. **Common Fate on filter apply:**
```js
// Apply same transition to all excluded items simultaneously
const excludedCards = document.querySelectorAll('.card:not(.active)');
excludedCards.forEach(card => {
  card.style.transition = 'opacity 200ms ease, filter 200ms ease';
  card.style.opacity = '0.35';
  card.style.filter = 'grayscale(50%)';
});
// Note: all use the same transition — no staggering
```

3. **Active item contrast** — The selected/active item should be at full opacity and optionally slightly scaled up (1.02) to increase its figure-ground prominence.

4. **Filter reset** — When filter is cleared, all cards return to full opacity simultaneously (same Common Fate signal, different direction).

5. **Animate on filter change, not on load** — Common Fate during page load is distracting. Only animate when the user actively applies a filter.

---

## Sources

- Max Wertheimer — Gestalt similarity and Common Fate
- Stephen Few — Show Me the Numbers (2004) — filter interaction patterns
- Nielsen Norman Group — "Filters in Dashboard Design" (nngroup.com)
