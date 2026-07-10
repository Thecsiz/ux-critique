---
id: UX-467
title: MoSCoW Prioritization for Release Scoping
category: Product Strategy
subcategory: Prioritization
tags: [prioritization]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Prioritization frameworks apply to every team making trade-off decisions about what to build"
---

# UX-467 — MoSCoW Prioritization for Release Scoping

**Category:** Product Strategy · Prioritization
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌────────────────────────────────────────────┐
│ MoSCoW categories for release v2.0:        │
│                                            │
│   Must Have (M):    Export to CSV          │
│                     Bulk status update     │
│   Should Have (S):  Saved filter views     │
│                     Email notifications    │
│   Could Have (C):   Column reordering      │
│                     Custom date ranges     │
│   Won't Have (W):   Mobile app             │
│   (this release)    API access             │
└────────────────────────────────────────────┘
```

---

## Context

MoSCoW (Must have, Should have, Could have, Won't have) is a simple, widely-understood prioritization technique for scoping releases. It creates explicit alignment between stakeholders about what's truly required versus what's desirable.

## What & Why

The four categories:
- **Must Have**: non-negotiable. Release is not viable without these. Failure to deliver = release blocked.
- **Should Have**: important, expected, but won't block release if cut. Deliver if possible.
- **Could Have**: nice to have. Include if time allows; cut first if scope needs reduction.
- **Won't Have (this time)**: explicitly out of scope for this release. Prevents scope creep.

The critical discipline: truly limited Must Haves. If everything is a Must Have, the framework provides no value. Typically 60% of planned scope should be Must Have maximum.

## How to Implement

1. **Run MoSCoW in a facilitated session** — with PM, design, and engineering leads. Apply this consistently across all instances in the interface to build user expectations.
2. **Start from the user goal**: "What does a user need to be able to do for this release to be valuable?"
3. **Must Have test**: "If this feature isn't included, would we delay the release?" If no → it's not a Must Have.
4. **Explicit Won't Haves** — recording what's deliberately excluded prevents "creep by assumption.". Apply this consistently across all instances in the interface to build user expectations.
5. **Revisit when scope changes** — if new work is added, re-run MoSCoW to rebalance. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- DSDM Consortium — MoSCoW Method
- Nielsen Norman Group — Feature Prioritization (nngroup.com)
