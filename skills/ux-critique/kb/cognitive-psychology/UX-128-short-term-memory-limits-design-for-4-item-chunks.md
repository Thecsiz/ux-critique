---
id: UX-128
title: Short-Term Memory Limits — Design for 4-Item Chunks
category: Cognitive Psychology
subcategory: Memory & Cognition
tags: [chunking, cognitive-load, density, forms]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Core cognitive principle — shapes how every user perceives, remembers, and processes UI content"
related:
  - id: UX-122
    type: contradicts
  - id: UX-475
    type: complements
---

# UX-128 — Short-Term Memory Limits — Design for 4-Item Chunks

**Category:** Cognitive Psychology · Memory & Cognition
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Credit card number — chunked at 4 digits (matches working memory):
┌──────────────────────────────────────────────────────────────┐
│  Card Number                                                 │
│                                                              │
│  ✗ INCORRECT:  [4532109876543210        ]                   │
│                 16 digits — impossible to verify visually    │
│                                                              │
│  ✓ CORRECT:    [4532] [1098] [7654] [3210]                 │[1]
│                                                              │
│  Expiry  [MM/YY]     CVV  [   ]                             │
└──────────────────────────────────────────────────────────────┘
[1] 4-digit chunks match working memory capacity — users can hold,
    verify, and re-enter each chunk independently
```

---

## Context
Apply to credit card fields, phone number inputs, account number entry, multi-step forms, dashboard metric displays, and any interface element presenting data that users must hold in mind or verify. 4-item chunking is universally applicable wherever numbers, options, or steps are presented.

## What & Why
While Miller's original work (1956) suggested 7±2 items in working memory, Nelson Cowan's landmark 2001 paper "The Magical Number 4 in Short-Term Memory" revised this estimate downward. Cowan's research distinguished **working memory capacity** (approximately 4 chunks) from the higher numbers achievable through verbal rehearsal strategies.

The practical distinction: in real UI interactions, users don't have time to mentally rehearse — they read, decide, and act. The relevant limit for UI design is therefore closer to **4 simultaneous items**, not 7.

Four items is the number a user can hold in mind while:
- Completing a form field from memory (credit card digits, phone numbers)
- Comparing options in a selection interface
- Following multi-step instructions
- Tracking their position in a process

The chunking corollary: a chunk is only as large as it is meaningful. Four random digits is a chunk; four digits of a credit card number is a chunk. Four categories of account settings is four chunks. The designer's job is to **create meaningful chunks** that the user can treat as single items.

Phone number formatting provides the clearest everyday example: `(415) 867-5309` is easier to remember and type than `4158675309`. The parentheses and hyphen create 3 chunks of 3-4 digits each — manageable for working memory.

This principle interacts with Miller's Law (UX-122) — use Miller for navigation/list counts and Cowan's 4-item limit for data entry and simultaneous comparison.

## How to Implement
1. **Break long numeric inputs into 4-character chunks.** Credit card numbers (4×4), phone numbers (area code + exchange + number), account numbers, serial numbers. Use input masking or segmented fields.
2. **Limit to 4 items per comparison group.** When presenting options for simultaneous comparison (feature tables, pricing tiers, plan comparisons), 4 columns is the cognitive maximum.
3. **Cap step sequences at 4 visible steps.** Multi-step wizards with more than 4 steps should group steps or use progressive disclosure. If users must track more than 4 simultaneous steps, provide persistent visual reference.
4. **Limit dashboard metric cards to 4 per row.** Four KPIs in a row can be compared simultaneously. Five requires two passes.
5. **Group form fields into sections of 3-5 fields.** Never present more than 4-5 fields without a visual break or section header to allow memory reset.
6. **Format data for 4-item verification.** Wherever users must confirm data they've entered (review screens, summary panels), format it in verifiable chunks: groups of 4, with clear separators.

## Sources
- Cowan, N. — "The Magical Number 4 in Short-Term Memory: A Reconsideration of Mental Storage Capacity," *Behavioral and Brain Sciences* 24(1), 2001
- Miller, G.A. — "The Magical Number Seven, Plus or Minus Two," *Psychological Review* 63(2), 1956
- Kahneman, D. — *Thinking, Fast and Slow* (2011), Farrar, Straus and Giroux
- Nielsen Norman Group — "How Chunking Helps Content Processing" (nngroup.com)
- Laws of UX — "Miller's Law" (lawsofux.com)

---

## See Also

- [[UX-086-chunking-grouping-information-into-meaningful-units|UX-086 — Chunking: Grouping Information into Meaningful Units (Cognitive Load)]]
- [[UX-122-millers-law-chunk-information-into-groups-of-6-7|UX-122 — Miller's Law: Chunk Information into Groups of 6-7 (Cognitive Psychology)]]
- [[UX-114-chunk-content-into-visually-distinct-groups|UX-114 — Chunk Content into Visually Distinct Groups (Cognitive Psychology)]]
- [[UX-475-chunking-break-content-into-scannable-meaningful-units|UX-475 — Chunking: Break Content into Scannable Units (Reading Psychology)]]
- [[UX-326-form-field-chunking-via-proximity|UX-326 — Form Field Chunking via Proximity (Gestalt Principles)]]
