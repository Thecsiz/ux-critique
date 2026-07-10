---
id: UX-402
title: Exposing Options vs. Hiding in Dropdowns for Primary Choices
category: Interaction Patterns
subcategory: Selection & Input
tags: [choice-architecture, modal, navigation, input-types]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Selection and input patterns apply to most products with interactive data manipulation"
---

# UX-402 — Exposing Options vs. Hiding in Dropdowns for Primary Choices

**Category:** Interaction Patterns · Selection Patterns
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
✗ Hidden (dropdown) — 2 choices:
  ┌──────────────────┐
  │  Monthly ▾       │  (hides "Annual" option)
  └──────────────────┘

✓ Exposed — 2 choices:
  ╔══════════╦───────────╗
  ║ Monthly  ║  Annual   ║
  ╚══════════╩───────────╝
  (segmented control — both visible)

✓ Dropdown appropriate — 10 choices:
  ┌──────────────────┐
  │  Select country ▾│
  └──────────────────┘
```

---

## Context

Dropdown menus are appropriate for many selections, but they add interaction cost by hiding options until clicked. When the number of choices is small (2–4) and the decision matters, exposing options as buttons or radio buttons is more efficient and scannable.

## What & Why

**Expose options when**:
- 2–4 choices
- The choice is a primary decision (pricing plan, view mode, status)
- Options need to be compared side-by-side
- The user benefits from seeing all choices at once

**Use dropdown when**:
- 5+ choices (screen real estate doesn't allow all to show)
- Choices are exhaustive lists (countries, states, all team members)
- The space is constrained
- The default is almost always selected

The key tradeoff: **exposed options reduce clicks and increase discoverability at the cost of space; dropdowns save space at the cost of clicks and discoverability**.

## How to Implement

1. **2–4 choices** — use segmented control, radio buttons, or button group. Aim for 3-5 items per group — this aligns with working memory capacity limits.
2. **5–7 choices** — evaluate space vs. frequency of the choice. Use a consistent spacing scale (4px, 8px, 16px, 24px, 32px) to maintain visual rhythm.
3. **8+ choices** — use dropdown or searchable select. Show the number of matching results updating in real-time as the user types or selects filters.
4. **Pricing plans** — always expose — the choice is the entire decision point. Apply this consistently across all instances in the interface to build user expectations.
5. **View modes** — (grid/list/table): expose — users switch frequently. Apply this consistently across all instances in the interface to build user expectations.
6. **Record status** — (active/inactive): expose in filters; dropdown acceptable in edit forms. Show the number of matching results updating in real-time as the user types or selects filters.

## Sources

- Nielsen Norman Group — Drop-Down Menus: Use Sparingly (nngroup.com)
- Baymard Institute — Drop-Down Usability (baymard.com)
