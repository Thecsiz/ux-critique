---
id: UX-500
title: "Working Memory Constraints: Limit Active Cognitive Demands"
category: Reading Psychology
subcategory: Comprehension
tags: [chunking, cognitive-load, millers-law, simplicity]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Reading is the primary interaction mode on the web — text rendering affects every content screen"
related:
  - id: UX-110
    type: complements
  - id: UX-124
    type: complements
---

# UX-500 — Working Memory Constraints: Limit Active Cognitive Demands

**Category:** Reading Psychology · Cognitive Load
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌──────────────────────────────────────────────────┐
│ Miller's Law: 7 ± 2 chunks in working memory     │
│ (modern research refines to ~4 chunks)           │
│                                                  │
│ ✗ Overloads working memory:                      │
│   Navigation: 12 items                           │
│   Form: 15 fields visible simultaneously         │
│   Table: 20 columns                              │
│                                                  │
│ ✓ Within working memory limits:                  │
│   Navigation: 5–7 items                          │
│   Form: 5–7 fields per section                   │
│   Table: 5–7 primary columns (rest toggleable)   │
└──────────────────────────────────────────────────┘
```

---

## Context

George Miller's 1956 research established that working memory can hold approximately 7 ± 2 items. More recent research (Cowan, 2001) suggests the true limit is ~4 chunks. UI design that requires users to hold more than this in active memory creates cognitive overload.

## What & Why

Working memory is the mental workspace used for active processing. When it's full:
- Users lose track of what they were doing
- Error rates increase
- Users need to re-read content they've already processed
- Task completion time increases
- Frustration and abandonment increase

Common UI patterns that overload working memory:
- Too many navigation items (forces mental holding of all options)
- Forms with many required fields visible simultaneously
- Multi-step processes where earlier steps' data isn't visible at later steps
- Complex tables with many columns requiring cross-column comparison

## How to Implement

1. **Navigation** — limit to 5–7 primary items. Validate this threshold with real usage data and adjust based on observed behavior.
2. **Forms** — group into sections of 5–7 fields; one section at a time for complex flows. Aim for 3-5 items per group — this aligns with working memory capacity limits.
3. **Tables** — show primary columns; allow column selection for secondary data. Apply this consistently across all instances in the interface to build user expectations.
4. **Multi-step wizards** — show summary of previous steps on later steps. Show clear step indicators so users know where they are in the process and how many steps remain.
5. **Progressive disclosure** — reduce concurrent visible options to the core set. Show clear step indicators so users know where they are in the process and how many steps remain.
6. **Chunking** — (UX-475): group related items to reduce the count of distinct "chunks" to remember. Aim for 3-5 items per group — this aligns with working memory capacity limits.

## Sources

- Laws of UX — Miller's Law (lawsofux.com)
- Nielsen Norman Group — Cognitive Load (nngroup.com)
