---
id: UX-023
title: Correct Data Alignment in Tables
category: Data Display & Tables
subcategory: Typography & Formatting
tags: [grid, data-visualization, typography, tables, readability]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Text formatting directly impacts readability and scanability on every content screen"
related:
  - id: UX-025
    type: complements
---

# UX-023 — Correct Data Alignment in Tables

**Category:** Data Display & Tables · Typography & Formatting
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                  ║
║  ✗ INCORRECT ALIGNMENT                      ✓ CORRECT ALIGNMENT                                 ║
║  ─────────────────────                      ──────────────────                                  ║
║  ┌──────────────┬────────────┬────────┐     ┌──────────────┬────────────┬────────┐             ║
║  │ Name         │   Revenue  │ Status │     │ Name         │    Revenue │ Status │             ║
║  ├──────────────┼────────────┼────────┤     ├──────────────┼────────────┼────────┤             ║
║  │   Acme Corp  │ $128,400   │  ✓     │     │ Acme Corp    │   $128,400 │   ✓    │             ║
║  │   Globex Inc │  $84,200   │  ✓     │     │ Globex Inc   │    $84,200 │   ✓    │             ║
║  │   Initech    │ $1,284,200 │  ✗     │     │ Initech      │ $1,284,200 │   ✗    │             ║
║  └──────────────┴────────────┴────────┘     └──────────────┴────────────┴────────┘             ║
║      ↑ centered text          ↑                  ↑ left text    ↑ right nums  ↑ center         ║
║        (wrong)            misaligned               (correct)    (decimal aligns) status icon    ║
║                             decimals                                                             ║
║                                                                                                  ║
║  Rule: Text → LEFT   Numbers → RIGHT   Icons/Status → CENTER                                   ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Right-aligned numbers — decimal positions align vertically for instant column comparison
[2] Left-aligned text — natural reading flow; names/categories always left-aligned
[3] Center-aligned status — icons, booleans, and status indicators only
[4] Header alignment — matches column data alignment, not always centered
```

---

## Context

Any table displaying a mix of text, numeric, date, or status data. This applies universally — there is no context where incorrect alignment is acceptable in a data table.

## What & Why

Alignment is not aesthetic — it's functional. Right-aligned numbers allow column-level comparison by decimal position. Left-aligned text supports natural reading flow. Centered content in a table breaks both comparison and scanning. Consistent, semantically appropriate alignment reduces the time to extract meaning from dense numerical data.

When numbers are left-aligned or centered, the decimal points do not line up vertically. A user scanning a revenue column cannot instantly compare values — they must mentally locate each decimal point and then estimate relative values. Right-alignment eliminates this cognitive step: the ones digit of every number occupies the same horizontal position.

## How to Implement

1. **Right-align all numeric values** — integers, decimals, currency, percentages — without exception. This aligns decimal points vertically so users can compare magnitudes at a glance without mental repositioning. Test by scanning a column of mixed-length numbers: if the ones digits don't form a vertical line, alignment is wrong.
2. **Left-align all text values** — names, descriptions, categories, URLs — matching natural left-to-right reading direction. Never center text columns, even short ones like two-letter country codes.
3. **Center-align only status indicators, icons, and boolean columns** — these are the narrow exception. If a column contains mixed text and icons, left-align and let icons sit inline.
4. **Use tabular-figure fonts for numeric columns** — proportional digits cause decimal misalignment even with right-alignment. Specify `font-variant-numeric: tabular-nums` or use a monospace font for data cells. Verify by checking that "$1,000" and "$100" have their last digits in the same horizontal position.
5. **Match header alignment to data alignment** — right-align numeric column headers, left-align text column headers. Centering all headers regardless of data type is a common mistake that breaks the visual connection between label and values.
6. **Audit with real data extremes** — test alignment with the widest and narrowest plausible values in each column (e.g., "$1" vs. "$1,284,200") to confirm the layout holds.

## Sources

- Edward Tufte — The Visual Display of Quantitative Information
- Stephen Few — Show Me the Numbers
