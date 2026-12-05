---
id: UX-025
title: Dense Numerical Display — Monospace and Column Alignment
category: Data Display & Tables
subcategory: Typography & Formatting
tags: [typography, data-visualization, tables]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Applies to most tabular interfaces where users scan, sort, or compare structured data"
related:
  - id: UX-023
    type: complements
---

# UX-025 — Dense Numerical Display — Monospace and Column Alignment

**Category:** Data Display & Tables · Typography & Formatting
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                  ║
║  ✗ PROPORTIONAL FONT (digits vary in width)    ✓ TABULAR FIGURES (all digits equal width)       ║
║  ─────────────────────────────────────         ─────────────────────────────────────────        ║
║  ┌────────────────────┐                        ┌────────────────────┐                           ║
║  │    Revenue         │                        │         Revenue    │                           ║
║  │    $1,284,392      │   ← decimal            │      $1,284,392    │   ← decimal              ║
║  │      $84,200       │     misaligned         │         $84,200    │     aligned              ║
║  │       $7,100       │                        │          $7,100    │                           ║
║  │   $12,400,000      │                        │      $12,400,000   │                           ║
║  └────────────────────┘                        └────────────────────┘                           ║
║                                                                                                  ║
║  CSS: font-variant-numeric: tabular-nums;  (works with most system fonts)                       ║
║  Or use a monospace font for financial columns: font-family: 'Roboto Mono', monospace;          ║
║                                                                                                  ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Tabular figures — all digits same width; decimal points and commas align vertically
[2] Right-alignment required — tabular figures + right-align = perfect vertical column comparison
[3] CSS approach — font-variant-numeric: tabular-nums is preferred; keeps visual style consistent
```

---

## Context

Tables or dashboards with dense financial, scientific, or operational numerical data. Applies any time vertical alignment of numbers across rows matters for comparison accuracy.

## What & Why

Proportional fonts display digits at varying widths — a "1" is narrower than an "8". In number columns, this causes decimal points and digits to misalign vertically, making column comparison nearly impossible. Monospace or tabular-figure fonts ensure all digits are the same width, enabling true vertical alignment for comparison.

This is a subtle but high-impact typographic detail. Users comparing numbers across rows are doing arithmetic visually — scanning up and down to identify which values are larger or smaller. Misaligned decimal points introduce friction into this process by requiring the eye to locate the decimal independently for each row instead of scanning straight down a vertical column.

## How to Implement

1. Use a font with tabular figures for all numeric columns — most system fonts support this via `font-variant-numeric: tabular-nums` in CSS; apply this to all `<td>` elements in numeric columns.
2. Never use proportional figures for financial data, timestamps, or any column where vertical alignment matters for comparison.
3. Right-align all numeric values and their column headers — tabular figures alone are not sufficient; right-alignment places all decimal points at the same horizontal position.
4. Ensure sufficient column width so numbers never truncate or wrap — truncated numbers are more dangerous than wide columns; always show the full value.
5. For very dense tables, use 11–12px font size with increased line-height rather than shrinking column widths — prioritize readability over compactness.

## Sources

- Matthew Butterick — Practical Typography (practicaltypography.com)
- Google Material Design — Data Tables (material.io)
