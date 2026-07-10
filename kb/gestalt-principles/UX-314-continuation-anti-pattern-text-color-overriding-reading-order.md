---
id: UX-314
title: "Continuation Anti-Pattern: Text Color Overriding Reading Order"
category: Gestalt Principles
subcategory: Continuation
tags: [continuity, anti-pattern, scanning, typography, color]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Continuation guides eye flow along lines and curves — relevant for any directional layout"
---

# UX-314 — Continuation Anti-Pattern: Text Color Overriding Reading Order

**Category:** Gestalt Principles · Continuation
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
❌ ANTI-PATTERN — Color creates false continuation across columns

Col A              Col B              Col C
───────────        ───────────        ───────────
Revenue        →   Revenue        →   Revenue
$1.2M              $980K              $1.4M    ← Blue text pulls
                                               eye horizontally
Expenses       →   Expenses       →   Expenses
$800K              $750K              $850K    ← across correct
                                               vertical scan path

PROBLEM: Blue-colored figures create a horizontal "river" of
color that the eye follows ACROSS columns instead of DOWN columns.
Users read rows when they should read columns.

✅ CORRECT — Remove color override; use alternating row shading
Col A          Col B          Col C
─────────      ─────────      ─────────
░ Revenue    ░ Revenue    ░ Revenue    ← Shading is horizontal
░ $1.2M      ░ $980K      ░ $1.4M       but within-column reading
  Expenses     Expenses     Expenses     guided by vertical alignment
  $800K        $750K        $850K
```

---

## Context

The Gestalt principle of Continuation states that the eye prefers to follow paths, lines, and curves in their established direction. In tables and data grids, typographic color can accidentally create a visual "river" that runs perpendicular to the intended reading direction, pulling the eye across rows when the data structure requires reading down columns.

This is a common failure mode in financial tables where colored status indicators (red/green for positive/negative values) are applied inconsistently.

---

## What & Why

Color draws pre-attentive attention. When colored text or values appear across multiple columns at the same vertical position, they form an implied horizontal line that the Continuation principle causes the eye to follow — interrupting the correct vertical reading path.

This anti-pattern causes:
- Cross-column comparisons when within-column analysis is intended
- Misattribution of values to wrong categories
- Cognitive load increase as users must consciously override the visual pull

---

## How to Implement

1. **Audit color use in tables** — Identify any pattern where the same color appears in the same row position across multiple columns. That's a potential false continuation.

2. **Use color for status, not value type** — Color to indicate "this value is negative" is fine; color to indicate "this is a revenue figure" (when revenue appears across columns) is a Continuation trap.

3. **Prefer row-level alternation for scanning guides** — Alternating row backgrounds (zebra striping) create horizontal continuation that aids row-level reading without disrupting column-level analysis.

4. **Test with eye-tracking or five-second tests** — Ask users to find a specific cell value. Track which path they take. Color-induced false continuation is usually immediately visible in eye-tracking data.

---

## Sources

- Stephen Few — Show Me the Numbers (2004) — color in tables
- Edward Tufte — The Visual Display of Quantitative Information (2001)
- Max Wertheimer — Gestalt continuation principle
