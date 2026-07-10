---
id: UX-483
title: "Gestalt Principles: Group Related Content, Separate Unrelated Content"
category: Reading Psychology
subcategory: Visual Layout
tags: [proximity, similarity, layout]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Reading is the primary interaction mode on the web — text rendering affects every content screen"
related:
  - id: UX-114
    type: complements
---

# UX-483 — Gestalt Principles: Group Related Content, Separate Unrelated Content

**Category:** Reading Psychology · Visual Organization
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Gestalt grouping examples:

Proximity:    ●●●    ●●●    ←  2 groups (not 6 dots)
              ●●●    ●●●

Similarity:   ●●●●●●  ■■■■  ←  circles vs. squares
              ←same shape = same group

Closure:      ╭────╮        ←  incomplete rectangle
              └────╯           read as complete shape

Common fate:  → → →  ← ← ← ← group by direction
```

---

## Context

Gestalt psychology principles explain how humans perceive groups and patterns from individual visual elements. These principles operate pre-attentively and govern how users understand the structure of any interface they encounter.

## What & Why

Key Gestalt principles for UI:

**Proximity**: nearby elements are perceived as a group. Use consistent spacing to signal relationships.

**Similarity**: elements that look alike are perceived as a group. Use consistent visual treatment for same-type elements.

**Closure**: humans complete incomplete shapes. Forms and cards with partial borders read as complete containers.

**Common fate**: elements moving together or pointing in the same direction are grouped.

**Figure/ground**: elements are perceived as either "figure" (in focus) or "ground" (background). Modals work because the overlay is perceived as ground and the modal as figure.

## How to Implement

1. **Proximity as primary grouping** — use consistent spacing rules — elements within a group closer than elements between groups. Aim for 3-5 items per group — this aligns with working memory capacity limits.
2. **Similarity for categories** — all status badges use the same shape/style; all action buttons look the same. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
3. **Disrupting similarity for emphasis** — make the primary CTA different from secondary buttons (Von Restorff, UX-436). Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
4. **Card containers** — use subtle borders or backgrounds to create figure/ground separation. Default to the sort order that serves the most common use case and allow user override.
5. **Never mix grouping signals**: if proximity says A and B are grouped, but color says A and C are grouped, users are confused.

## Sources

- Laws of UX — Gestalt Principles (lawsofux.com)
- Nielsen Norman Group — Gestalt Principles in UI Design (nngroup.com)
