---
id: UX-086
title: "Chunking: Grouping Information Into Meaningful Units"
category: Cognitive Load
subcategory: Memory Load
tags: [chunking, proximity, information-architecture]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Short-term memory limits constrain every user — recognition over recall applies everywhere"
related:
  - id: UX-114
    type: complements
  - id: UX-475
    type: complements
---

# UX-086 — Chunking: Grouping Information Into Meaningful Units

**Category:** Cognitive Load · Memory
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ No chunking — raw data                ✓ Chunked — grouped and labeled
┌────────────────────────────────┐      ┌────────────────────────────────┐
│ 4155552368                     │      │ (415) 555-2368                 │
│                                │      │                                │
│ 4111111111111111               │      │ 4111 1111 1111 1111            │
│                                │      │                                │
│ FirstNameLastNameEmailCompany  │      │ ┌─ Contact ──────────────────┐ │
│ PhoneAddressCity               │      │ │ Name      Email            │ │
│                                │      │ │ Phone     Company          │ │
│                                │      │ └────────────────────────────┘ │
│                                │      │ ┌─ Address ──────────────────┐ │
│                                │      │ │ Street    City             │ │
│                                │      │ └────────────────────────────┘ │
└────────────────────────────────┘      └────────────────────────────────┘
```

---

## Context
Apply universally: form design, data display, navigation, long-form content, phone/card number inputs, and information architecture. Chunking is one of the most fundamental cognitive load reduction techniques — it works because it matches how human memory processes and stores information.

## What & Why
**Chunking** (George Miller, 1956): The brain groups individual pieces of information into meaningful "chunks" for more efficient processing and memory storage. Miller's paper "The Magical Number Seven, Plus or Minus Two" established that working memory can hold approximately 7 (±2) items — but those items can be chunks of arbitrary complexity.

By pre-chunking information in the interface, designers reduce the working memory burden: instead of processing 16 individual digits (a credit card number), users process 4 groups of 4 — still 16 digits, but 4 chunks.

**The cognitive mechanism:** Chunking leverages existing schema (long-term memory patterns) to process new information efficiently. A US phone number in format (415) 555-2368 is processed against the existing "US phone number" schema, enabling rapid recognition. The same 10 digits without formatting require building the schema from scratch.

**Applications in UX:**

**Form grouping:** Related fields grouped together (Contact Information, Address, Payment) under section headers reduce the cognitive complexity of a long form. Users process one group at a time instead of 20+ individual fields.

**Data formatting:** Phone numbers, credit cards, SSNs, IBANs, and dates should be formatted into conventional chunks. Auto-formatting as users type (inserting hyphens, spaces, parentheses) further reduces cognitive burden.

**Navigation grouping:** Information architecture that groups related items together (Gestalt's principle of proximity) allows users to understand the structure through pattern rather than memorizing individual items.

**Long-form content:** Section headings, paragraph breaks, numbered lists, and visual dividers chunk text content into processable units.

**Lists:** Chunking applies to list length. A flat list of 20 items is harder to process than the same items organized into 4 groups of 5. Grouping adds structure that aids scanning.

## How to Implement
1. **Format numbers automatically.** Credit cards: insert spaces after groups of 4. Phone numbers: format to (XXX) XXX-XXXX as users type. Dates: DD/MM/YYYY separators. IBANs, SSNs: conventional formatting. This is both cognitive load reduction and error prevention.
2. **Group form fields into logical sections.** No more than 5–7 fields per section before adding a section header. Use visual grouping (bordered card, background fill, or just spacing + heading) to delineate sections.
3. **Navigation: group and limit.** Top-level navigation: max 7 items. Group related items into categories. Sub-navigation within categories handles additional depth.
4. **Visual hierarchy creates chunks.** Headings, subheadings, and whitespace automatically chunk content. Every major section should have a heading; every paragraph should be one idea.
5. **Lists and tables.** Lists longer than 7 items should be chunked: alphabetically, by category, or by frequency of use. Table rows can be visually chunked with alternating backgrounds or grouped with sub-headers.
6. **Prose: one idea per paragraph.** Long paragraphs are un-chunked text. One concept per paragraph + topic sentence at the start enables fast scanning and processing.
7. **Progressive disclosure as chunking.** Collapsing related settings under a category header is chunking applied to complexity management. Users process the category label (one chunk), not the full set of options.

## Sources
- Miller, G.A. — The Magical Number Seven, Plus or Minus Two (1956)
- Nielsen Norman Group — Chunking (nngroup.com)
- Don Norman — The Design of Everyday Things (2013)
- Laws of UX — Miller's Law (lawsofux.com)

---

## See Also

- [[UX-122-millers-law-chunk-information-into-groups-of-6-7|UX-122 — Miller's Law: Chunk Information into Groups of 6-7 (Cognitive Psychology)]]
- [[UX-114-chunk-content-into-visually-distinct-groups|UX-114 — Chunk Content into Visually Distinct Groups (Cognitive Psychology)]]
- [[UX-128-short-term-memory-limits-design-for-4-item-chunks|UX-128 — Short-Term Memory Limits: Design for 4-Item Chunks (Cognitive Psychology)]]
- [[UX-475-chunking-break-content-into-scannable-meaningful-units|UX-475 — Chunking: Break Content into Scannable Units (Reading Psychology)]]
- [[UX-326-form-field-chunking-via-proximity|UX-326 — Form Field Chunking via Proximity (Gestalt Principles)]]
