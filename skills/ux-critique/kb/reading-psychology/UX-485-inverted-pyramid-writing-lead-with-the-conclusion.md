---
id: UX-485
title: "Inverted Pyramid Writing: Lead with the Conclusion"
category: Reading Psychology
subcategory: Comprehension
tags: [scanning, plain-language, content-structure]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Reading is the primary interaction mode on the web — text rendering affects every content screen"
---

# UX-485 — Inverted Pyramid Writing: Lead with the Conclusion

**Category:** Reading Psychology · Content Structure
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌───────────────────────────────────────────────────────────┐
│ ✗ Pyramid (chronological / building to conclusion):       │
│   "We have been reviewing this issue for several weeks.   │
│    After extensive analysis across three teams..."        │
│    ...                                                    │
│    "In conclusion, the feature will ship Q2."             │
│                                                           │
│ ✓ Inverted pyramid (conclusion first):                    │
│   "Feature ships Q2."  ← conclusion/news first            │
│   "After analysis across three teams, Q2 was selected     │
│    because..."        ← supporting rationale              │
│   "Background: the review process involved..."            │
│                       ← context last (readers who care)   │
└───────────────────────────────────────────────────────────┘
```

---

## Context

The inverted pyramid is a journalism convention: put the most important information first (the "news"), then supporting details, then background context. Online readers scan and may stop reading at any point — putting conclusions first ensures the critical message is received even by partial readers.

## What & Why

Online reading is non-linear. NNGroup research shows most users scan rather than read fully. The inverted pyramid structure ensures:
- Users who read only the first sentence get the key message
- Users who read 50% get the main argument
- Only committed readers need the full background

Traditional "building to conclusion" narrative formats are designed for captive audiences (books, lectures). Online and in-product, users control when they stop reading.

## How to Implement

1. **Start with the conclusion** — what is the user most trying to find out?. Apply this consistently across all instances in the interface to build user expectations.
2. **Then provide supporting evidence/rationale** — . Apply this consistently across all instances in the interface to build user expectations.
3. **Then provide context and background** — for those who want depth. Test labels with 5 representative users — if any misinterpret the meaning, revise.
4. **For error messages**: start with what went wrong and what to do — not a 3-sentence explanation before the fix.
5. **For tooltips and help text** — start with the answer — not with a preamble. Test labels with 5 representative users — if any misinterpret the meaning, revise.
6. **For announcements** — start with the change, then explain why. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Inverted Pyramid Writing for the Web (nngroup.com)
- Nielsen Norman Group — How Users Read on the Web (nngroup.com)
