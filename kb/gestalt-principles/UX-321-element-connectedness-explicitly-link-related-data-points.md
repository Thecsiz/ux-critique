---
id: UX-321
title: "Element Connectedness: Explicitly Link Related Data Points"
category: Gestalt Principles
subcategory: Connectedness
tags: [element-connectedness, data-visualization]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Uniform connectedness is the strongest grouping cue after enclosure — applies to linked elements"
---

# UX-321 — Element Connectedness: Explicitly Link Related Data Points

**Category:** Gestalt Principles · Element Connectedness
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
BEFORE/AFTER comparison with connecting line:

Before         After
  ●──────────────●     ← Explicit connector = relationship clear
$80K           $95K       User knows these are the same metric
                           at two points in time

WITHOUT connector:
  ●              ●     ← Same data. But without the line,
$80K           $95K       the eye must infer the relationship.
                           Is this a comparison or two separate metrics?

NETWORK / RELATIONSHIP MAP:
  [Alice]─────────[Bob]     ← Edge = explicit Element Connectedness
      \                         Relationship is visible, not inferred
       \──────[Carol]
       
vs. SCATTER PLOT (no relationship implied):
  ●    ●                   ← No edges = points are independent
    ●      ●                 No Element Connectedness between them
```

---

## Context

Element Connectedness states that elements joined by visual links are perceived as related. In data visualization and UI design, this principle is applied deliberately to make relationships between data points explicit — using lines, edges, arrows, or brackets to connect items that share a meaningful relationship.

This is the underlying principle behind line charts (temporal connection), network graphs (relationship connection), Sankey diagrams (flow connection), and before/after comparisons.

---

## What & Why

When two data points share a relationship (same user at two time points, same metric in two conditions, two entities that are connected), that relationship must be encoded visually. Leaving it to proximity alone forces users to infer the connection — which introduces error and cognitive load.

Explicit connection via lines or edges:
1. **Removes ambiguity** — the relationship is visible, not assumed
2. **Directs attention** — the eye follows the connector to both endpoints
3. **Encodes relationship type** — arrow direction implies causation/direction; line style implies relationship strength or type

---

## How to Implement

1. **Before/after and comparative metrics** — Use connecting lines or bracket indicators between comparable data points. Slope direction communicates change direction.

2. **Slope charts** — Connect individual data points between two time periods with individual lines. Each person/entity gets their own line. Common Fate + Element Connectedness combined.

3. **Network graphs** — Use edges (lines) to represent relationships between nodes. Edge weight (thickness) can encode relationship strength.

4. **Avoid connector clutter** — In dense datasets, too many connecting lines become illegible. Use filtering, hover highlighting, or progressive disclosure to manage connector density.

5. **Accessibility** — Relationships encoded by connecting lines are invisible to screen readers. Add `aria-describedby` or supplementary text explaining relationships. Color-only connectors also fail WCAG 1.4.1.

---

## Sources

- Edward Tufte — The Visual Display of Quantitative Information (2001) — slope charts
- Stephen Few — Now You See It (2009) — relationship encoding
- WCAG 2.1 SC 1.4.1 — Use of Color (w3.org/WAI)
