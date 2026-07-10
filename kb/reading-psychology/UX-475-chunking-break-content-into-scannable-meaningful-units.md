---
id: UX-475
title: "Chunking: Break Content into Scannable, Meaningful Units"
category: Reading Psychology
subcategory: Comprehension
tags: [chunking, cognitive-load, scanning, content-structure]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Reading is the primary interaction mode on the web — text rendering affects every content screen"
related:
  - id: UX-086
    type: complements
  - id: UX-128
    type: complements
---

# UX-475 — Chunking: Break Content into Scannable, Meaningful Units

**Category:** Reading Psychology · Comprehension
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Unchunked (wall of text):
  The expense report covers Q3 travel expenses including all flights
  hotel accommodations meals and transportation across the sales team's
  customer visits in New York Chicago and San Francisco totaling...

✓ Chunked (scannable units):
  Q3 Travel Expenses — Sales Team
  
  Flights:         $4,200   (8 trips)
  Hotels:          $3,800   (12 nights)
  Meals:           $1,100   (team dinners)
  Transportation:    $600   (taxis, Uber)
  ──────────────────────────
  Total:           $9,700
```

---

## Context

Human working memory can hold 4±1 chunks of information at a time (Miller's Law). Breaking content into discrete, labeled, visually separated chunks reduces the cognitive effort required to process information and improves comprehension and recall.

## What & Why

Chunking is a fundamental reading psychology principle that applies to:
- Form design (group related fields)
- Data tables (group related columns)
- Navigation (group related items)
- Written content (paragraphs, sections, bullets)
- Number formatting (555-123-4567 vs. 5551234567)

Each chunk should be:
- **Semantically coherent**: elements within a chunk relate to the same concept
- **Visually delimited**: by whitespace, borders, or headings
- **Scannable**: the heading/label conveys the chunk's meaning at a glance

## How to Implement

1. **Group related fields** — in forms with section headers or visual grouping. Always pair icons with text labels for accessibility and clarity.
2. **Limit bullets** — to 5–7 per list; split longer lists. Validate this threshold with real usage data and adjust based on observed behavior.
3. **Short paragraphs** — 2–4 sentences; visual breaks help readers navigate. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
4. **Label every chunk** — headers, section titles, and labels act as navigation landmarks. Test labels with 5 representative users — if any misinterpret the meaning, revise.
5. **Format numbers with separators** — 1,234,567 not 1234567. Apply this consistently across all instances in the interface to build user expectations.
6. **Phone/ID/code formats** — format consistently (555-123-4567, not 5551234567). Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Laws of UX — Miller's Law (lawsofux.com)
- Nielsen Norman Group — Chunking in UX Writing (nngroup.com)

---

## See Also

- [[UX-086-chunking-grouping-information-into-meaningful-units|UX-086 — Chunking: Grouping Information into Meaningful Units (Cognitive Load)]]
- [[UX-122-millers-law-chunk-information-into-groups-of-6-7|UX-122 — Miller's Law: Chunk Information into Groups of 6-7 (Cognitive Psychology)]]
- [[UX-114-chunk-content-into-visually-distinct-groups|UX-114 — Chunk Content into Visually Distinct Groups (Cognitive Psychology)]]
- [[UX-128-short-term-memory-limits-design-for-4-item-chunks|UX-128 — Short-Term Memory Limits: Design for 4-Item Chunks (Cognitive Psychology)]]
- [[UX-326-form-field-chunking-via-proximity|UX-326 — Form Field Chunking via Proximity (Gestalt Principles)]]
