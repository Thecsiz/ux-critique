---
id: UX-122
title: Miller's Law — Chunk Information into Groups of 6-7
category: Cognitive Psychology
subcategory: Memory & Cognition
tags: [millers-law, chunking, navigation, density]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Core cognitive principle — shapes how every user perceives, remembers, and processes UI content"
related:
  - id: UX-128
    type: contradicts
---

# UX-122 — Miller's Law — Chunk Information into Groups of 6-7

**Category:** Cognitive Psychology · Memory & Cognition
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT — Navigation exceeds working memory capacity
┌──────────────────────────────────────────────────────────────┐
│ Home Products Services Pricing Blog Cases About Team Contact │
│      Support Docs API Partners Press Careers Legal Privacy   │
└──────────────────────────────────────────────────────────────┘

✓ CORRECT — Primary nav chunked to 6 items; overflow in menu
┌──────────────────────────────────────────────────────────────┐
│  Product   Solutions   Pricing   Docs   Blog   Company ▾   │[1]
│                                               ┌───────────┐ │
│                                               │ About     │ │[2]
│                                               │ Careers   │ │
│                                               │ Press     │ │
│                                               └───────────┘ │
└──────────────────────────────────────────────────────────────┘
[1] 6 primary items — within working memory limit
[2] Secondary items in grouped dropdown — chunked further
```

---

## Context
Apply to navigation menus, option lists, form field groups, dashboard panels, feature lists, and any interface presenting multiple parallel items that users must hold in mind simultaneously. Also applies to onboarding steps, settings categories, and filter options.

## What & Why
George Miller's 1956 paper "The Magical Number Seven, Plus or Minus Two" is the most cited paper in cognitive psychology. Miller demonstrated that human short-term (working) memory can hold approximately **7 ± 2 items** simultaneously. Items here are "chunks" — meaningfully organized units, not raw data points.

Subsequent research by Nelson Cowan (2001) refined this to approximately **4 chunks** for pure working memory capacity, with the 7±2 figure reflecting use of cognitive strategies (verbal rehearsal, chunking). The practical design guidance remains in the 5-9 range for grouped displays, with 4-6 being optimal for scan-and-select tasks.

The implications for UI design are broad:
- **Navigation menus** with more than 7 items exceed working memory, forcing repeated scanning
- **Option lists** with 7+ items benefit from grouping or progressive disclosure
- **Form field groups** should contain 3-7 related fields
- **Onboarding checklists** with 7+ items feel overwhelming; 4-6 items feel manageable

The chunking insight is critical: a 16-item navigation can be made manageable by grouping into 4 chunks of 4. The user doesn't hold 16 items — they hold 4 category labels. Menu disclosure patterns (dropdowns, flyouts) leverage this mechanically.

Miller's law doesn't dictate removing options — it dictates **organizing** them into memorable, scannable groups.

## How to Implement
1. **Audit item counts at every list/menu/option set.** Flag anything over 7. Plan for either reduction or chunking.
2. **Group navigation into 5-7 top-level categories.** Use dropdowns or flyouts for secondary items. Aim for 5-7 items per dropdown as well.
3. **Use section headers in long lists.** A 20-item settings list becomes manageable as 4 groups of 5, each with a category label.
4. **Apply 6-7 max to form sections.** Each form section (Personal, Payment, Shipping) should contain ≤7 fields. Split larger sections.
5. **Limit filter options to ≤7 primary filters.** Additional filters go behind "More filters" or in a panel. Users can't actively use more than 7 filter dimensions simultaneously.
6. **Don't over-apply.** Not every list needs exactly 7 items. Use the principle to flag problematic density, not to artificially pad or trim all lists to the same count.

## Sources
- Miller, G.A. — "The Magical Number Seven, Plus or Minus Two: Some Limits on Our Capacity for Processing Information," *Psychological Review* 63(2), 1956
- Cowan, N. — "The Magical Number 4 in Short-Term Memory: A Reconsideration of Mental Storage Capacity," *Behavioral and Brain Sciences* 24(1), 2001
- Laws of UX — "Miller's Law" (lawsofux.com)
- Nielsen Norman Group — "Information Architecture: Study Guide" (nngroup.com)
- Nielsen, J. — *Usability Engineering* (1993), Academic Press

---

## See Also

- [[UX-086-chunking-grouping-information-into-meaningful-units|UX-086 — Chunking: Grouping Information into Meaningful Units (Cognitive Load)]]
- [[UX-114-chunk-content-into-visually-distinct-groups|UX-114 — Chunk Content into Visually Distinct Groups (Cognitive Psychology)]]
- [[UX-128-short-term-memory-limits-design-for-4-item-chunks|UX-128 — Short-Term Memory Limits: Design for 4-Item Chunks (Cognitive Psychology)]]
- [[UX-475-chunking-break-content-into-scannable-meaningful-units|UX-475 — Chunking: Break Content into Scannable Units (Reading Psychology)]]
- [[UX-326-form-field-chunking-via-proximity|UX-326 — Form Field Chunking via Proximity (Gestalt Principles)]]
