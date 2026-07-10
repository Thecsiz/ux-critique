---
id: UX-352
title: "Selective Enclosure to Create Dashboard Hierarchy"
category: Gestalt Principles
subcategory: Connectedness
tags: [common-region, dashboard, visual-hierarchy, emphasis]
practicality: 4
wireframe: true
implementation_type: mixed
verifiability: mixed
practicality_reason: "Uniform connectedness is the strongest grouping cue after enclosure — applies to linked elements"
related:
  - id: UX-312
    type: complements
---

# UX-352 — Selective Enclosure to Create Dashboard Hierarchy

**Category:** Gestalt Principles · Common Region
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
ALL-ENCLOSED DASHBOARD (hierarchy lost):
  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
  │KPI 1 │ │KPI 2 │ │KPI 3 │ │KPI 4 │  ← Primary KPIs
  └──────┘ └──────┘ └──────┘ └──────┘
  ┌──────────────────────────────────┐
  │  Main Chart                      │  ← All use same card weight
  └──────────────────────────────────┘   No hierarchy signal
  ┌──────┐ ┌──────────────────────┐
  │Chart │ │  Data Table          │
  └──────┘ └──────────────────────┘

SELECTIVE ENCLOSURE (hierarchy via enclosure weight):

  ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■  ← Heavy: primary KPI band
  $1.2M    48K    3.4%    72       (solid bg fill + border)

  ┌──────────────────────────────────┐
  │  Main Chart — shadow only        │  ← Medium: shadow without border
  └──────────────────────────────────┘

  Revenue Breakdown    User Segments   ← Light: background tint only
  [bar chart]          [pie chart]       (no border, no shadow)
```

---

## Context

Selective enclosure applies Common Region with intentional variation in enclosure weight to communicate hierarchy. When all elements use the same card style, the dashboard looks flat — everything appears equally important. By varying enclosure weight (border + shadow + fill = heavy; shadow only = medium; tint only = light), hierarchy emerges from the container treatment itself.

---

## What & Why

Common Region is a binary principle when applied uniformly — everything either is or isn't enclosed. Selective enclosure uses it as a gradient to create depth:

1. **Heavy enclosure** (fill + border + shadow) → "This is the most important area"
2. **Medium enclosure** (shadow or border, no fill) → "This is important but secondary"
3. **Light enclosure** (background tint only) → "This provides context but isn't primary"
4. **No enclosure** (whitespace grouping only) → "This is supporting detail"

Users read this gradient as a hierarchy map: heavy = look here first, light = examine if needed.

---

## How to Implement

1. **Define enclosure weight levels:**
```css
/* Heavy — primary sections */
.container-primary {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: 0 2px 8px rgba(0,0,0,0.12);
  border-radius: 12px;
}
/* Medium — secondary sections */
.container-secondary {
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  border-radius: 8px;
}
/* Light — tertiary sections */
.container-tertiary {
  background: var(--color-surface-subtle);
  border-radius: 6px;
}
```

2. **Reserve heavy enclosure** — No more than 20% of the dashboard surface should use heavy enclosure. If everything is heavy, nothing is.

3. **Map enclosure weight to data priority** — Primary KPIs and hero metrics = heavy. Supporting charts = medium. Historical/drill-down = light.

4. **Test with hierarchy mapping** — Ask users to rank sections by importance after viewing the dashboard for 30 seconds. Their ranking should match your intended hierarchy.

5. **Dark mode equivalents** — In dark mode, "heavy" enclosure means higher contrast border AND lighter background fill. Ensure the hierarchy signal translates.

---

## Sources

- Stephen Few — Information Dashboard Design (2006)
- Kurt Koffka — Gestalt Common Region principle
- Nielsen Norman Group — "Dashboard Design" (nngroup.com)
