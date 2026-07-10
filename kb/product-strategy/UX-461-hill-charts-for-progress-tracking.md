---
id: UX-461
title: Hill Charts for Progress Tracking
category: Product Strategy
subcategory: Process & Tracking
tags: [metrics, iteration, progress-indicator]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Strategic technique relevant for specific planning phases or organizational decision-making"
---

# UX-461 — Hill Charts for Progress Tracking

**Category:** Product Strategy · Project Tracking
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
Hill chart:
             ▲ (top = fully solved)
            ╱ ╲
           ╱   ╲
          ╱     ╲
─────────╱───────╲──────── baseline
  Uphill           Downhill
  (problem          (execution,
   still unclear)    path known)

  ●  Task A on uphill (still figuring it out)
              ● Task B near top (solution clear)
                        ● Task C on downhill (executing)
```

---

## Context

Traditional percent-complete estimates hide the most important distinction in project work: the difference between uncertainty (not knowing how to solve a problem) and execution (knowing what to do, just doing it). Hill charts from Basecamp's Shape Up visualize this distinction.

## What & Why

The insight: **uncertainty is riskier than remaining work**. A task that's 90% done but still on the "figuring it out" side of the hill is riskier than a task that's 30% done but has a clear execution path.

Hill chart positions:
- **Left side (uphill)**: still discovering/solving — the team doesn't yet know exactly how to implement
- **Peak**: problem fully understood, solution designed
- **Right side (downhill)**: pure execution — no more unknowns, just doing the work

This gives stakeholders a more honest view of project risk than percentage complete.

## How to Implement

1. **Use during 6-week build cycles** — (or any time-boxed feature work). Apply this consistently across all instances in the interface to build user expectations.
2. **Each scope/task** — is represented as a dot on the chart. Apply this consistently across all instances in the interface to build user expectations.
3. **Update weekly** — teams move dots to reflect current position. Apply this consistently across all instances in the interface to build user expectations.
4. **Watch for dots stuck on the uphill side** — those need attention, not more time on downhill tasks. Apply this consistently across all instances in the interface to build user expectations.
5. **Combine with scope tracking** — scope can be cut when time runs short, based on hill position.

## Sources

- Basecamp — Shape Up (basecamp.com/shapeup)
- Ryan Singer — Hill Charts (basecamp.com)
