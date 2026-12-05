---
id: UX-466
title: Merging Similar Functions — Reduce Feature Fragmentation
category: Product Strategy
subcategory: Systems Thinking
tags: [design-systems, simplicity, information-architecture, design-thinking]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Systems thinking applies to any product complex enough that changes have cascading effects"
---

# UX-466 — Merging Similar Functions — Reduce Feature Fragmentation

**Category:** Product Strategy · IA Simplification
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌─────────────────────────────────────────────────────────────────┐
│ ✗ Fragmented:                                                   │
│   Export data       (in Reports)                                │
│   Download CSV      (in Settings)                               │
│   Bulk export       (in Admin)                                  │
│   API data export   (in Developer)                              │
│                                                                 │
│ ✓ Merged:                                                       │
│   Export            (universal, contextual to current entity)   │
│   → format: CSV, Excel, PDF, API                                │
│   → available from everywhere data exists                       │
└─────────────────────────────────────────────────────────────────┘
```

---

## Context

As products grow, similar functions accumulate in different parts of the product — often built at different times by different teams. The result is feature fragmentation: users need to find "export" in 3 different places depending on context, each with slightly different behavior.

## What & Why

Feature fragmentation increases cognitive load (users must learn multiple paths to similar outcomes) and creates maintenance burden (the same capability in 3 places means 3 places to maintain and update).

Merging similar functions:
- Reduces the number of concepts users must learn
- Creates consistency between contexts
- Reduces maintenance surface
- Often reveals that "different features" were actually the same need slightly varied

The challenge: merged features must handle the variations that caused fragmentation in the first place.

## How to Implement

1. **Audit for duplication** — list all features and identify semantic overlap.
2. **Map to user intent**: features that serve the same intent should be the same feature, even if technical implementation differs.
3. **Design for variation**: the merged feature should handle all the cases the fragmented versions handled, via parameters or contextual adaptation.
4. **Deprecate gradually** — maintain old access paths with redirects/deprecation notices before removing. Test with at least 3 role types to verify the UI adapts correctly for each permission level.
5. **Measure adoption of unified feature** — against combined adoption of fragmented features.

## Sources

- Nielsen Norman Group — Feature Bloat (nngroup.com)
- Nielsen Norman Group — Information Architecture (nngroup.com)
