---
id: UX-114
title: Chunk Content into Visually Distinct Groups
category: Cognitive Psychology
subcategory: Gestalt Principles
tags: [chunking, proximity, visual-hierarchy, whitespace, cognitive-load]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Gestalt perceptual laws govern how every user organizes and interprets visual information"
related:
  - id: UX-086
    type: complements
  - id: UX-483
    type: complements
---

# UX-114 — Chunk Content into Visually Distinct Groups

**Category:** Cognitive Psychology · Visual Organization
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT — Undifferentiated wall of form fields
┌──────────────────────────────────────────────────────────────┐
│ First Name [         ] Last Name [         ] Email [        ]│
│ Phone [         ] Address [         ] City [         ]       │
│ State [    ] Zip [      ] Country [         ]                │
│ Card # [                ] Exp [      ] CVV [    ]            │
│ Billing Address [         ] Same as above [ ]                │
└──────────────────────────────────────────────────────────────┘

✓ CORRECT — Chunked into labeled sections with whitespace
┌──────────────────────────────────────────────────────────────┐
│ PERSONAL INFO                                            [1] │
│ First Name [              ]  Last Name [              ]      │
│ Email [                   ]  Phone [                  ]      │
│                                                              │
│ SHIPPING ADDRESS                                         [1] │
│ Address [                 ]  City [          ]               │
│ State [      ]  Zip [       ]  Country [          ]          │
│                                                              │
│ PAYMENT                                                  [1] │
│ Card # [                  ]  Exp [      ]  CVV [    ]        │
└──────────────────────────────────────────────────────────────┘
[1] Section headers as chunk anchors — cognitive waypoints
```

---

## Context
Apply to forms, settings pages, dashboards, data tables, documentation, and any screen with more than 5-6 related elements. Chunking is the foundational technique for making complex content navigable.

## What & Why
George Miller's landmark 1956 paper "The Magical Number Seven, Plus or Minus Two" established that human short-term memory can hold approximately 7 (±2) items simultaneously. Subsequent research by Nelson Cowan (2001) revised this to approximately 4 chunks — where a "chunk" is a meaningful unit, not a raw item.

The key insight: **chunking creates meaningful units**. A 16-digit credit card number is impossible to hold in working memory as 16 digits, but trivial as 4 groups of 4. The same principle applies to UI content: grouping related elements into labeled sections transforms a list of 20 items into 4 groups of 5 — each group manageable within working memory.

Gestalt psychology's Law of Proximity (Wertheimer, 1923) provides the perceptual mechanism: elements near each other are perceived as related. Whitespace between groups signals separation; proximity within groups signals relationship. Designers don't need labels to chunk — whitespace alone creates chunks — but labels add semantic anchoring.

Chunking also supports **scanning behavior**. Eye-tracking research (Nielsen Norman Group) shows users scan in F-patterns and Z-patterns, seeking headers and anchors. Chunked content provides these anchors; unchunked content forces linear reading.

## How to Implement
1. **List all elements on the screen.** Group them by functional relationship, not display order. If an element doesn't belong to a group, it may be unnecessary.
2. **Target 3-7 items per chunk.** If a group exceeds 7, split it or use progressive disclosure.
3. **Create visual separation between chunks.** Whitespace is the primary tool. Section headers, dividers, and background fills add hierarchy but should reinforce — not replace — spatial separation.
4. **Label each chunk meaningfully.** Use action-oriented or noun-group labels ("Personal Info," "Payment Details") not generic ones ("Section 1").
5. **Maintain consistent chunk depth.** Don't mix 3-item and 12-item chunks at the same hierarchy level. Imbalance signals disorder.
6. **On mobile, linearize chunks.** Stack chunks vertically with clear top-level headers. Avoid horizontal layouts that require simultaneous attention.

## Sources
- Miller, G.A. — "The Magical Number Seven, Plus or Minus Two," *Psychological Review* 63(2), 1956
- Cowan, N. — "The Magical Number 4 in Short-Term Memory," *Behavioral and Brain Sciences* 24(1), 2001
- Wertheimer, M. — "Laws of Organization in Perceptual Forms" (1923), in *A Source Book of Gestalt Psychology* (1938)
- Nielsen Norman Group — "Chunking" (nngroup.com/articles/chunking)
- Nielsen, J. — *Usability Engineering* (1993), Academic Press

---

## See Also

- [[UX-086-chunking-grouping-information-into-meaningful-units|UX-086 — Chunking: Grouping Information into Meaningful Units (Cognitive Load)]]
- [[UX-122-millers-law-chunk-information-into-groups-of-6-7|UX-122 — Miller's Law: Chunk Information into Groups of 6-7 (Cognitive Psychology)]]
- [[UX-128-short-term-memory-limits-design-for-4-item-chunks|UX-128 — Short-Term Memory Limits: Design for 4-Item Chunks (Cognitive Psychology)]]
- [[UX-475-chunking-break-content-into-scannable-meaningful-units|UX-475 — Chunking: Break Content into Scannable Units (Reading Psychology)]]
- [[UX-326-form-field-chunking-via-proximity|UX-326 — Form Field Chunking via Proximity (Gestalt Principles)]]
