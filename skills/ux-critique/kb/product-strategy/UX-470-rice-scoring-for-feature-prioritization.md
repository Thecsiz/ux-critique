---
id: UX-470
title: RICE Scoring for Feature Prioritization
category: Product Strategy
subcategory: Prioritization
tags: [prioritization, decision-fatigue]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Prioritization frameworks apply to every team making trade-off decisions about what to build"
---

# UX-470 — RICE Scoring for Feature Prioritization

**Category:** Product Strategy · Prioritization
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌───────────────────────────────────────────────────────────────────────┐
│ RICE formula: (Reach × Impact × Confidence) / Effort                  │
│                                                                       │
│ Feature A: Search improvements                                        │
│   Reach:      3,000  users/quarter                                    │
│   Impact:     3      (massive = 3, high = 2, medium = 1, low = 0.5)   │
│   Confidence: 0.8    (80% — fairly sure)                              │
│   Effort:     4      weeks                                            │
│   RICE Score: (3000 × 3 × 0.8) / 4 = 1,800                            │
│                                                                       │
│ Feature B: Mobile app                                                 │
│   R: 500  I: 3  C: 0.5  E: 16  → (500×3×0.5)/16 = 47                  │
│                                                                       │
│ Higher score = higher priority.                                       │
└───────────────────────────────────────────────────────────────────────┘
```

---

## Context

RICE (Reach, Impact, Confidence, Effort) is a scoring framework for comparing feature priorities quantitatively. It forces teams to make their assumptions explicit and creates a common basis for prioritization conversations.

## What & Why

RICE replaces gut-feel ranking with structured estimation:
- **Reach**: how many users/customers affected per time period?
- **Impact**: how much does it move the metric per person who encounters it?
- **Confidence**: how certain are we about reach and impact estimates? (0–100%)
- **Effort**: how much work (person-months or weeks) does it take?

Benefits:
- Makes trade-offs explicit
- Surfaces high-confidence, low-effort opportunities
- Prevents HiPPO (Highest Paid Person's Opinion) from dominating
- Creates a shared decision-making artifact

Limitations: the numbers are still estimates; RICE is a structured conversation tool, not an oracle.

## How to Implement

1. **Use a spreadsheet** — list features as rows, RICE components as columns. Apply this consistently across all instances in the interface to build user expectations.
2. **Agree on scoring scales** — for Impact before starting (or use the standard: 3/2/1/0.5). Apply this consistently across all instances in the interface to build user expectations.
3. **Fill in Confidence honestly** — if you have no data, use 50%. Apply this consistently across all instances in the interface to build user expectations.
4. **Calculate scores and sort** — . Default to the sort order that serves the most common use case and allow user override.
5. **Use the ranking as a starting point** — , not a verdict: discuss outliers that feel wrong. Default to the sort order that serves the most common use case and allow user override.
6. **Re-run quarterly** — scores change as products and user bases evolve. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Intercom — The RICE Prioritization Framework (intercom.com)
- Nielsen Norman Group — Feature Prioritization (nngroup.com)
