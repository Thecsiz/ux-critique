---
id: UX-306
title: "Closure to Eliminate Redundant Chart Borders"
category: Gestalt Principles
subcategory: Closure & Symmetry
tags: [closure, data-visualization]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Closure and symmetry expectations shape how users parse icons, cards, and incomplete shapes"
related:
  - id: UX-307
    type: complements
---

# UX-306 — Closure to Eliminate Redundant Chart Borders

**Category:** Gestalt Principles · Closure
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
❌ Over-bordered chart (chartjunk)
┌────────────────────────────────┐
│ ┌──────────────────────────┐   │
│ │  █                       │   │
│ │  █    █                  │   │  ← Full box border
│ │  █    █    █             │   │    adds visual weight
│ │  █    █    █    █        │   │    without data value
│ └──────────────────────────┘   │
│   Jan  Feb  Mar  Apr           │
└────────────────────────────────┘

✅ Open chart — closure implied by axis lines
                                  
  │  █                            
  │  █    █                       
  │  █    █    █                  
  │  █    █    █    █             ← Right and top borders
  └──────────────────             removed — brain implies
   Jan  Feb  Mar  Apr              enclosure from L-axis
```

---

## Context

Edward Tufte's concept of "chartjunk" describes non-data ink that adds visual weight without adding information. Chart borders are a prime example. The Gestalt principle of Closure explains why they're unnecessary: the brain will complete an implied rectangle from two perpendicular lines (x-axis and y-axis) without needing the remaining two sides to be drawn.

Removing redundant borders reduces cognitive load and increases the data-ink ratio — the proportion of ink devoted to actual data versus decoration.

---

## What & Why

A fully bordered chart says: "I drew four lines to frame this chart." An open chart says: "Here is the data." The brain closes the form automatically. Removing the top and right borders:

1. **Reduces visual weight** — less ink on the page
2. **Focuses attention on data** — axes serve as orienting structure, not decoration
3. **Signals design literacy** — open-axis charts are a hallmark of refined data design
4. **Improves grid readability** — if reference lines are used, they read more clearly without competing with a full border

This technique is standard in editorial data graphics (NYT, The Economist) and high-quality business intelligence tools (Datawrapper defaults).

---

## How to Implement

1. **Remove top and right axis lines** in your charting library:
   - D3: `.call(d3.axisLeft(...))` only, skip `.axisTop()` and `.axisRight()`
   - Chart.js: `scales.x.grid.drawBorder: false`, `scales.y.grid.drawBorder: false`
   - Recharts: Set `axisLine={false}` on top/right axes

2. **Keep the left y-axis and bottom x-axis** — these are the closure triggers the brain uses to complete the rectangle.

3. **Consider axis ticks as optional** — short tick marks at data positions can replace full axis lines in some designs.

4. **Test with and without** — Show both versions to stakeholders who may expect the full border. The cognitive improvement is real but sometimes requires explanation.

---

## Sources

- Edward Tufte — The Visual Display of Quantitative Information (2001)
- Stephen Few — Show Me the Numbers (2004)
- Kurt Koffka — Principles of Gestalt Psychology (1935)
