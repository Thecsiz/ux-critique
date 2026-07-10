---
id: UX-463
title: Identifying and Eliminating Rabbit Holes Before Building
category: Product Strategy
subcategory: Scoping & Delivery
tags: [prioritization, information-architecture, iteration, design-thinking]
practicality: 4
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Scoping practices apply to any team balancing design ambition with delivery constraints"
---

# UX-463 — Identifying and Eliminating Rabbit Holes Before Building

**Category:** Product Strategy · Scoping
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Context

A rabbit hole is a part of a solution that appears reasonable in the proposal but expands dramatically once implementation begins. Identifying and explicitly de-scoping rabbit holes before a build cycle prevents unexpected work from consuming the entire time budget.

## What & Why

From Shape Up: "A rabbit hole is a question that we know will take disproportionate time to resolve given its value to the project. The solution is to explicitly call out rabbit holes and make a decision about how to handle them before the project starts."

Common rabbit holes in software:
- "What about edge cases with timezone handling?"
- "We'll need to handle all the different export formats"
- "This will require integrating with the legacy API"

For each: the answer is either "we'll simplify to avoid this" or "this is in scope and we've planned for it." The worst answer is "we'll figure it out in the build cycle."

## How to Implement

1. **During shaping**: for every part of the solution, ask "What could go wrong here? What could expand unexpectedly?"
2. **Explicitly document rabbit holes** — in the pitch/spec. Apply this consistently across all instances in the interface to build user expectations.
3. **For each rabbit hole, make a decision**:
   - Simplify the design to eliminate the rabbit hole
   - Accept it as in-scope and estimate it explicitly
   - Declare it out of scope (use the simplest possible version)
4. **Communicate de-scoped rabbit holes** — to stakeholders before build starts. Apply this consistently across all instances in the interface to build user expectations.
5. **During build**: if a new rabbit hole is discovered, surface it immediately — don't try to solve it quietly.

## Sources

- Basecamp — Shape Up (basecamp.com/shapeup)
- Ryan Singer — Rabbit Holes (basecamp.com)
