---
id: UX-494
title: "Scannable Lists: Use Bullets and Numbers for Parallel Information"
category: Reading Psychology
subcategory: Text Formatting
tags: [layout, content-structure, scanning]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Reading is the primary interaction mode on the web — text rendering affects every content screen"
---

# UX-494 — Scannable Lists: Use Bullets and Numbers for Parallel Information

**Category:** Reading Psychology · Text Formatting
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌──────────────────────────────────────────────────────────────┐
│ ✗ Buried in prose:                                           │
│   "You must complete the following steps: first go to        │
│    Settings, then click on Integrations, after that select   │
│    Salesforce, and finally click Connect."                   │
│                                                              │
│ ✓ Numbered list:                                             │
│   1. Go to Settings                                          │
│   2. Click Integrations                                      │
│   3. Select Salesforce                                       │
│   4. Click Connect                                           │
│                                                              │
│ ✓ Bullets (unordered):                                       │
│   Access requires:                                           │
│   • Manager role or higher                                   │
│   • Active subscription                                      │
│   • Email verification                                       │
└──────────────────────────────────────────────────────────────┘
```

---

## Context

Lists make parallel information scannable: users can compare items visually, find specific items quickly, and understand the count at a glance. Burying list-like information in prose sentences forces users to parse sentence structure to extract what should be simple enumerable facts.

## What & Why

Use **numbered lists** when:
- Order matters (steps in a process)
- Quantity matters (there are exactly 4 requirements)
- Reference needed ("see step 3")

Use **bullet lists** when:
- Order doesn't matter
- Items are parallel (all same type)
- Quantity matters but order doesn't

Benefits of lists vs. prose:
- Items are individually scannable
- Parallel structure visually signals parallel concepts
- Count is immediately visible
- Line breaks make each item distinguishable

## How to Implement

1. **Convert embedded series** — to lists: "a, b, and c" → three bullets. Apply this consistently across all instances in the interface to build user expectations.
2. **Keep list items parallel** — same grammatical structure ("Verb object", not alternating). Apply this consistently across all instances in the interface to build user expectations.
3. **Limit to 5–7 bullets per list** — longer lists lose scanning benefit; group or split. Validate this threshold with real usage data and adjust based on observed behavior.
4. **One thought per bullet** — if a bullet needs a sub-sentence, consider whether it belongs. Apply this consistently across all instances in the interface to build user expectations.
5. **Lead with the key word** — "Complete the form" not "The form must be completed.". Apply this consistently across all instances in the interface to build user expectations.
6. **Don't list single items** — a list of one is a sentence. Violations of this rule should be flagged in design reviews as high-priority issues.

## Sources

- Nielsen Norman Group — Lists for Scannability (nngroup.com)
- Matthew Butterick — Practical Typography (practicaltypography.com)
