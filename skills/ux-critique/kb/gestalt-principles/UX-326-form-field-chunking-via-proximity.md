---
id: UX-326
title: "Form Field Chunking via Proximity"
category: Gestalt Principles
subcategory: Proximity
tags: [proximity, forms, chunking, affordance, cognitive-load]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: mixed
practicality_reason: "Proximity is the strongest grouping cue — every layout with related elements relies on spacing"
related:
  - id: UX-086
    type: implements
---

# UX-326 — Form Field Chunking via Proximity

**Category:** Gestalt Principles · Proximity
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌────────────────────────────────────────────────────────────────────┐
│ ❌ UNCHUNKED — all fields equidistant, no grouping                  │
│   First Name   [_____________]                                     │
│   Last Name    [_____________]                                     │
│   Email        [_____________]                                     │
│   Phone        [_____________]                                     │
│   Street       [_____________]                                     │
│   City         [_____________]                                     │
│   State        [_____________]                                     │
│   Zip          [_____________]                                     │
│   Card Number  [_____________]                                     │
│   Expiry       [_____________]                                     │
│                                                                    │
│ ← 10 fields of equal spacing = cognitive overload                  │
│                                                                    │
│ ✅ CHUNKED via proximity — sections emerge from spacing             │
│                                                                    │
│   First Name   [_____________]                                     │
│   Last Name    [_____________]                                     │
│   Email        [_____________]     ← Contact info chunk            │
│   Phone        [_____________]                                     │
│                                    ← Extra gap = chunk separator   │
│   Street       [_____________]                                     │
│   City         [_____________]     ← Address chunk                 │
│   State        [_____________]                                     │
│   Zip          [_____________]                                     │
│                                    ← Extra gap = chunk separator   │
│   Card Number  [_____________]                                     │
│   Expiry       [_____________]     ← Payment chunk                 │
└────────────────────────────────────────────────────────────────────┘
```

---

## Context

Proximity is the Gestalt principle that spatially close elements are perceived as belonging together. In forms, this is the basis of "chunking" — grouping related fields by reducing spacing within groups and increasing spacing between groups. This creates logical sections that match the user's mental model of the information being collected.

Research consistently shows that chunked forms feel shorter and are completed at higher rates than unchunked forms with identical content.

---

## What & Why

Long forms are cognitively taxing. Users tend to evaluate "how much is left" by scanning the total height of the form. But the actual load is cognitive, not physical — related fields that group together into a meaningful chunk (contact info, address, payment) feel like one "thought" rather than multiple independent questions.

Proximity chunking creates this structure through spacing alone — no headings, dividers, or visual containers required (though those can supplement).

Key spacing ratios:
- Within-group gap: 12–16px (close, clearly related)
- Between-group gap: 32–48px (clearly separate)
- The gap ratio (between ÷ within) should be ≥ 2:1 to register as distinct chunks

---

## How to Implement

1. **Group by mental model** — Before spacing, identify the natural chunks: personal info, contact, address, payment, preferences. These should match how users think about the information, not how your database stores it.

2. **Spacing-first approach:**
```css
.form-field { margin-bottom: 16px; }       /* Within group */
.form-group + .form-group { margin-top: 40px; } /* Between groups */
```

3. **Optional: Add section labels** — Proximity alone can chunk fields effectively, but section labels ("Your Contact Information") make the chunks scannable and give users a map of the form structure.

4. **Test perceived length** — Show the form to users and ask: "How many sections does this form have?" Their answers should match your intended chunks.

5. **Responsive chunking** — On mobile, vertical spacing is more constrained. Reduce within-group to 12px, between-group to 28px. The ratio is what matters, not the absolute values.

---

## Sources

- Nielsen Norman Group — "Form Design Checklist" (nngroup.com)
- Don Norman — The Design of Everyday Things (chunking and mental models)
- Max Wertheimer — Gestalt proximity law

---

## See Also

- [[UX-086-chunking-grouping-information-into-meaningful-units|UX-086 — Chunking: Grouping Information into Meaningful Units (Cognitive Load)]]
- [[UX-122-millers-law-chunk-information-into-groups-of-6-7|UX-122 — Miller's Law: Chunk Information into Groups of 6-7 (Cognitive Psychology)]]
- [[UX-114-chunk-content-into-visually-distinct-groups|UX-114 — Chunk Content into Visually Distinct Groups (Cognitive Psychology)]]
- [[UX-128-short-term-memory-limits-design-for-4-item-chunks|UX-128 — Short-Term Memory Limits: Design for 4-Item Chunks (Cognitive Psychology)]]
- [[UX-475-chunking-break-content-into-scannable-meaningful-units|UX-475 — Chunking: Break Content into Scannable Units (Reading Psychology)]]
