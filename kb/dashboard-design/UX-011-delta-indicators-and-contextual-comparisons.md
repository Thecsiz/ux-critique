---
id: UX-011
title: Delta Indicators and Contextual Comparisons
category: Dashboard Design
subcategory: Data Display
tags: [filtering, performance, progressive-disclosure]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Core dashboard pattern — any product with data visualization or KPI tracking needs this"
related:
  - id: UX-003
    type: complements
---

# UX-011 — Delta Indicators and Contextual Comparisons

**Category:** Dashboard Design · Data Annotation
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                  ║
║  ✓ CORRECT DELTA PATTERN              ✗ INCORRECT PATTERNS                                      ║
║  ────────────────────────             ──────────────────────                                    ║
║  ┌──────────────────────┐             ┌──────────────────────┐  ┌──────────────────────┐       ║
║  │ Monthly Revenue      │             │ Monthly Revenue       │  │ Monthly Revenue       │      ║
║  │                      │             │                       │  │                       │      ║
║  │  $1,284,392          │             │  $1,284,392  ↑ 8.3%  │  │  [$1,284,392]        │      ║
║  │  ↑ $98K (+8.3%)  [1] │             │                       │  │  in green text        │      ║
║  │  vs. last month  [2] │             │  ← no period ref [✗] │  │  ← color on value[✗] │      ║
║  └──────────────────────┘             └──────────────────────┘  └──────────────────────┘       ║
║                                                                                                  ║
║  For metrics where lower = better (error rate, churn):                                          ║
║  ↑ 12% error rate → RED ↑   (inverted)    ↓ 3% churn → GREEN ↓   (inverted)                   ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Delta format — absolute + percentage; arrow icon + color; color on delta only, not primary value
[2] Period label — always explicit inline ("vs. last month"); never implicit
[3] Inverted metrics — lower-is-better metrics invert color coding; red up, green down
```

---

## Context

Any metric display where performance relative to a prior period or target matters. This applies to KPI cards, table cells with change indicators, summary stats, and any other numeric display that benefits from directional context.

## What & Why

Raw values require users to perform mental math to assess performance. Delta indicators pre-compute the comparison and display it as a directional cue — reducing cognitive load and speeding interpretation. Color-coded deltas exploit pre-attentive processing to surface signal before conscious reading begins.

The delta is often more important than the primary value. Users don't need to know that revenue is $1.28M — they need to know if that's better or worse than expected. The delta answers this question immediately, without requiring knowledge of historical baselines.

## How to Implement

1. Show delta as both absolute value and percentage — "↑ $12K (+8.3%)" — both forms carry different information; absolute shows magnitude, percentage shows proportion.
2. Apply color to the delta, not the primary value — keep primary values in neutral text; coloring the primary value creates false urgency signals.
3. Clarify the comparison period inline — "vs. last month" not just "↑ 8.3%" — directionless percentages are meaningless without context.
4. Invert direction for metrics where lower is better (error rate, churn) — red up, green down; failure to invert creates dangerously misleading signals.
5. Use arrow icons alongside color — never rely on color alone for direction; arrows support color-blind users and monochrome print/export.

## Sources

- Stephen Few — Information Dashboard Design
- Nielsen Norman Group — Data Visualization (nngroup.com)
