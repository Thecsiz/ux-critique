---
id: UX-308
title: "Common Fate in Animated Data Visualization"
category: Gestalt Principles
subcategory: Common Fate
tags: [common-fate, data-visualization, animation, proximity]
practicality: 4
wireframe: true
implementation_type: mixed
verifiability: mixed
practicality_reason: "Common fate (coordinated motion) signals grouping in animated, filtered, or transition-heavy UIs"
related:
  - id: UX-311
    type: deepens
---

# UX-308 — Common Fate in Animated Data Visualization

**Category:** Gestalt Principles · Common Fate
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
FILTER CHANGE ANIMATION — Common Fate grouping

Before filter:                After filter (Q1 selected):
  │ █ █ █ █                    │
  │ █ █ █ █     ─────►         │ █   █              
  │ █ █ █ █                    │ █   █              
  └─────────                   └─────────           
   Q1 Q2 Q3 Q4                  Q1 Q2 Q3 Q4
                                
  ↑ Q2 and Q4 bars fade out simultaneously
    → perceived as "same group" (excluded data)
  ↑ Q1 and Q3 bars remain → perceived as "selected group"

LINE CHART — Common Fate on hover
  ┌──────────────────────────┐
  │   ╱╲     Hover on 2024   │
  │  ╱  ╲  ╱ ────────────►  │  All 2024 data points
  │ ╱    ╲╱                  │  highlight simultaneously
  └──────────────────────────┘  → perceived as one series
```

---

## Context

In animated data visualization, Common Fate is the mechanism by which viewers understand which data series are related. Elements that animate together — entering, exiting, or transitioning simultaneously in the same direction — are perceived as belonging to the same group.

This is especially powerful in filter-driven dashboards, animated chart transitions, and interactive data exploration tools where data groupings shift dynamically.

---

## What & Why

Static charts use color and proximity to signal grouping. Animated charts have an additional powerful signal: **synchronized motion**. When bars in a bar chart rise together on load, or data points in one series highlight simultaneously on hover, viewers immediately understand they form a coherent group.

Misapplying this principle (having related elements animate at different times, or unrelated elements animate together) creates perceptual confusion about data relationships.

Key applications:
1. **Filter transitions** — excluded data exits together; included data remains or enters together
2. **Series highlighting** — hover on a legend item; all marks in that series change state simultaneously
3. **Chart type transitions** — transitioning from bar to line chart; grouped elements move to their new positions in unison

---

## How to Implement

1. **Group by data relationship, animate by group** — All marks belonging to the same data series or category should share the same animation timing.

2. **Use staggered timing only within groups** — If staggering is needed for visual delight, stagger within a group, never across group boundaries (cross-group stagger breaks Common Fate grouping).

3. **Synchronized enter/exit:**
```js
// D3 example — all filtered-out bars exit simultaneously
svg.selectAll('.bar.filtered-out')
  .transition().duration(300)
  .attr('opacity', 0)
  .attr('transform', 'scaleY(0)');
// All remaining bars stay in place (or scale up together)
```

4. **Hover highlighting** — On series hover, change opacity/color of ALL marks in that series simultaneously. CSS custom properties or a data binding approach works well.

5. **Test without animation** — Does the static end-state clearly show groupings? If not, the animation is masking a structural layout problem.

---

## Sources

- Max Wertheimer — Gestalt motion grouping experiments (1912)
- Stephen Few — Now You See It (2009)
- Edward Tufte — Envisioning Information (1990)
- Nielsen Norman Group — "Animation for Attention and Comprehension" (nngroup.com)
