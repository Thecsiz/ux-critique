---
id: UX-328
title: "Gestalt Combination: Proximity + Similarity + Common Region for Form Sections"
category: Gestalt Principles
subcategory: Proximity
tags: [proximity, similarity, common-region, forms, design-thinking]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Proximity is the strongest grouping cue — every layout with related elements relies on spacing"
related:
  - id: UX-331
    type: deepens
---

# UX-328 — Gestalt Combination: Proximity + Similarity + Common Region for Form Sections

**Category:** Gestalt Principles · Proximity
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
THREE-PRINCIPLE FORM SECTION

┌────────────────────────────────────┐  ← Common Region (enclosure)
│  Contact Information               │
│  ─────────────────────────────     │
│                                    │
│  First Name   [_________________]  │  ← Similarity (identical field style)
│  Last Name    [_________________]  │  ← Proximity (fields close together)
│  Email        [_________________]  │
│  Phone        [_________________]  │
│                                    │
└────────────────────────────────────┘

Large gap here (breaks proximity between sections)

┌────────────────────────────────────┐  ← Second Common Region
│  Shipping Address                  │
│  ─────────────────────────────     │
│                                    │
│  Street       [_________________]  │  ← Same field style (Similarity)
│  City         [_________________]  │  ← Close together (Proximity)
│  State        [__________]         │
│  Zip          [_______]            │
│                                    │
└────────────────────────────────────┘
```

---

## Context

Complex forms use three Gestalt principles simultaneously to create unambiguous section structure. Proximity groups fields that are related. Similarity (consistent input styling) signals that all inputs belong to the same system. Common Region (card or bordered container) provides the strongest grouping signal — making sections visually atomic.

This combination is the gold standard for multi-section form design.

---

## What & Why

Each principle contributes a distinct perceptual signal:

| Principle | Signal |
|---|---|
| **Proximity** | "These fields are close together = related" |
| **Similarity** | "All fields look the same = same type of thing" |
| **Common Region** | "These fields share a container = definitive boundary" |

Together, they create triple-redundant grouping signals. Users don't need to consciously evaluate which fields belong to which section — it's immediately perceptible. This reduces the cognitive overhead of form navigation and reduces error rates (wrong-section field filling).

---

## How to Implement

1. **Similarity: standardize field appearance** — All text inputs, dropdowns, and textareas in a form should share identical styling (border, border-radius, padding, font). Only disabled/error/focus states should differ.

2. **Proximity: within-section spacing:**
```css
.form-field { margin-bottom: 16px; }
.form-section { padding: 24px; margin-bottom: 32px; }
```

3. **Common Region: card containers:**
```css
.form-section {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 24px;
}
```

4. **Section headers inside Common Region** — Place the section label (h2/h3) inside the card, not above it. Above-the-card labels sit closer to the previous section than to their own fields — a proximity violation.

5. **Progressive disclosure option** — Each section can start collapsed if the form has more than 3 sections. Use Common Region as the collapse/expand container.

---

## Sources

- Nielsen Norman Group — "Form Design Checklist" (nngroup.com)
- Max Wertheimer — Gestalt proximity and similarity
- Don Norman — The Design of Everyday Things (chunking)
