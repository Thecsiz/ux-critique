---
id: UX-319
title: "Element Connectedness Anti-Pattern: Line Charts for Categorical Data"
category: Gestalt Principles
subcategory: Connectedness
tags: [element-connectedness, anti-pattern, data-visualization]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Uniform connectedness is the strongest grouping cue after enclosure — applies to linked elements"
---

# UX-319 — Element Connectedness Anti-Pattern: Line Charts for Categorical Data

**Category:** Gestalt Principles · Element Connectedness
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
❌ WRONG — Line chart for categorical (non-sequential) data

Revenue by Product Category
  │      ╱╲
  │     ╱  ╲
  │    ╱    ╲    ╱
  │   ╱      ╲  ╱
  │  ╱        ╲╱
  └──────────────────
   Electronics  Books  Clothing  Food  Sports

PROBLEM: The connecting line implies a continuum between categories.
"Electronics" and "Books" are not on a spectrum — they are discrete.
The line suggests: "halfway between electronics and books" is meaningful.
It is not.

✅ CORRECT — Bar chart for categorical data

Revenue by Product Category
  │  █
  │  █           █
  │  █     █     █     █
  │  █     █     █     █    █
  └──────────────────────────────
   Electronics  Books  Clothing  Food  Sports

Each bar is independent. No implied continuum.
```

---

## Context

Element Connectedness states that elements joined by visual links (lines, edges) are perceived as belonging together. In data visualization, a line chart draws explicit connecting lines between data points — which implies that the values exist on a continuous spectrum and that intermediate values are meaningful.

For categorical data (product types, departments, countries), this implication is false and misleading. Bar charts are the correct encoding.

---

## What & Why

The line chart's connecting element creates false Element Connectedness between non-connected categories. Users will interpret the line as implying:
1. The categories exist on an ordered continuum
2. Trend direction (slope) is meaningful between categories
3. Interpolated values between categories exist

None of these are true for categorical data. This leads to incorrect analytical conclusions.

The correct chart:
- **Categorical data** → Bar chart (each bar is independent, no connectors)
- **Continuous/temporal data** → Line chart (points on a time axis are connected by a temporal continuum)
- **Ordinal data** (low/medium/high) → Line chart may be acceptable if the order is meaningful

---

## How to Implement

1. **Identify data type first** — Before choosing chart type, classify the x-axis variable:
   - Nominal (no order): always use bar chart
   - Ordinal (has order, but not quantitative): use bar or dot chart
   - Temporal/quantitative (truly continuous): line chart is appropriate

2. **Audit existing charts** — Search your dashboard/report for line charts where the x-axis is categorical (product, region, department, team). Convert to bar charts.

3. **Educate stakeholders** — Line charts "look more sophisticated" to some audiences. Explain that the chart type choice is driven by the data structure, not aesthetics.

4. **Check charting library defaults** — Some libraries auto-select line charts for small datasets regardless of data type. Override this behavior.

---

## Sources

- Stephen Few — Show Me the Numbers (2004) — chart type selection
- Edward Tufte — The Visual Display of Quantitative Information (2001)
- Nielsen Norman Group — "Dos and Don'ts of Data Visualization" (nngroup.com)
