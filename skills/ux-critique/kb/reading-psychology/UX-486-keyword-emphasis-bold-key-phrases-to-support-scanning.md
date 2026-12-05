---
id: UX-486
title: "Keyword Emphasis: Bold Key Phrases to Support Scanning"
category: Reading Psychology
subcategory: Text Formatting
tags: [content-structure, emphasis, scanning, readability]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Reading is the primary interaction mode on the web — text rendering affects every content screen"
---

# UX-486 — Keyword Emphasis: Bold Key Phrases to Support Scanning

**Category:** Reading Psychology · Text Formatting
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌───────────────────────────────────────────────────────────────┐
│ ✗ No emphasis (undifferentiated):                             │
│   "Your expense report must be submitted within 30 days       │
│    of the expense date. Late submissions require manager      │
│    approval and may not be reimbursed."                       │
│                                                               │
│ ✓ With keyword emphasis:                                      │
│   "Your expense report must be submitted **within 30 days**   │
│    of the expense date. Late submissions require **manager    │
│    approval** and **may not be reimbursed**."                 │
│                                                               │
│ Scanner finds key constraints without reading every word.     │
└───────────────────────────────────────────────────────────────┘
```

---

## Context

Bold emphasis on key phrases acts as scanning anchors — eye-catching landmarks that allow users to extract the most important information without reading every word. Used correctly, bold emphasis converts a dense paragraph into a scannable unit.

## What & Why

F-pattern scanning and layer-cake scanning research both show that users' eyes skip around looking for hooks. Bold text is a visual hook — it breaks the gray texture of paragraph text and draws the eye.

Key principles:
- **Bold the information value, not the adjectives**: "within 30 days" not "very important"
- **Limit bold**: 2–4 instances per paragraph maximum; over-bolding eliminates the contrast
- **Bold phrases, not single words**: phrases provide more context at a glance
- **Don't bold for decoration**: every bold instance should represent genuinely critical information

## How to Implement

1. **Identify the 2–4 most critical facts** — in each paragraph. Apply this consistently across all instances in the interface to build user expectations.
2. **Bold those phrases** — (not words in isolation). Apply this consistently across all instances in the interface to build user expectations.
3. **Audit for over-emphasis** — if everything is bold, nothing is bold.
4. **Don't use italic for emphasis** — in UI copy: it's harder to read and less pre-attentive than bold. Violations of this rule should be flagged in design reviews as high-priority issues.
5. **Use bold consistently** — if bold = important in one section, it should mean important throughout. Apply this consistently across all instances in the interface to build user expectations.
6. **Combine with inverted pyramid** — bold the conclusion at the start. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Formatting for Scannable Content (nngroup.com)
- Matthew Butterick — Practical Typography (practicaltypography.com)
