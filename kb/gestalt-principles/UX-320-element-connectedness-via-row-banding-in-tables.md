---
id: UX-320
title: "Element Connectedness via Row Banding in Tables"
category: Gestalt Principles
subcategory: Connectedness
tags: [element-connectedness, tables, density, scanning]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Perceptual law that governs how every user groups and interprets visual elements on screen"
---

# UX-320 — Element Connectedness via Row Banding in Tables

**Category:** Gestalt Principles · Element Connectedness
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
WITHOUT ROW BANDING — cells feel disconnected across columns

Name          Role          Department    Salary
────────────────────────────────────────────────
Alice Chen    Engineer      Platform      $120K
Bob Smith     Designer      Product       $110K
Carol Davis   Manager       Engineering   $135K
Derek Wilson  Engineer      Platform      $118K

← Eye must work to track "Alice Chen" across to "$120K"
  especially in wider tables

WITH ROW BANDING — row connectedness made explicit

Name          Role          Department    Salary
────────────────────────────────────────────────
░Alice Chen   ░Engineer     ░Platform     ░$120K   ← Banded row
 Bob Smith     Designer      Product       $110K
░Carol Davis  ░Manager      ░Engineering  ░$135K   ← Banded row
 Derek Wilson  Engineer      Platform      $118K
 
← Background band creates Element Connectedness across all
  columns in that row — no mental effort required
```

---

## Context

Element Connectedness states that visually joined elements are perceived as a unit. In data tables, row banding (alternating background colors for odd/even rows) uses this principle to make every cell in a row feel connected to its neighbors — allowing users to track data across multiple columns without losing their place.

Zebra striping is one of the most empirically validated UI patterns in data-dense applications.

---

## What & Why

In tables wider than ~5 columns, users tracking a row's data from left to right risk "row drift" — accidentally reading the next row's values for the final columns. Row banding solves this with Element Connectedness: the shared background color makes all cells in a row feel like they belong together, creating an invisible horizontal rail the eye follows.

Research on table scanning (Few, NNG) consistently shows that zebra striping reduces errors in multi-column data lookup tasks, particularly for wide tables.

When to use banding:
- Tables with 4+ columns
- Tables with 10+ rows
- Tables where row-level comparison is the primary task

When banding is less important:
- Simple 2–3 column lists
- Tables where column-level comparison is primary (use column shading instead)

---

## How to Implement

1. **Subtle banding, not loud striping:**
```css
tr:nth-child(even) {
  background-color: rgba(0, 0, 0, 0.03); /* Very subtle */
}
/* Dark mode: */
tr:nth-child(even) {
  background-color: rgba(255, 255, 255, 0.04);
}
```

2. **Ensure hover state remains visible** — Row hover highlight must contrast with both the banded and unbanded row backgrounds. Test both.

3. **Don't combine banding with heavy borders** — Row banding replaces the need for horizontal cell borders. Using both is redundant and adds visual noise.

4. **Maintain banding after sorting** — Re-apply banding after sort operations. Rows that change position should update their banding. CSS `nth-child` handles this automatically.

5. **WCAG contrast check** — Banded rows must still maintain 4.5:1 text contrast. The band tint must not bring text contrast below threshold.

---

## Sources

- Stephen Few — Show Me the Numbers (2004) — table design
- Nielsen Norman Group — "Zebra Striping: Does It Really Help?" (nngroup.com)
- WCAG 2.1 SC 1.4.3 — Contrast (Minimum)
