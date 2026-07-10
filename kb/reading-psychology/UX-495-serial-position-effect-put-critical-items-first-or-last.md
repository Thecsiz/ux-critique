---
id: UX-495
title: "Serial Position Effect: Put Critical Items First or Last"
category: Reading Psychology
subcategory: Attention & Memory
tags: [serial-position-effect, chunking, content-structure]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Typography and reading pattern applicable to most content-heavy or text-centric interfaces"
---

# UX-495 — Serial Position Effect: Put Critical Items First or Last

**Category:** Reading Psychology · Memory & Attention
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌───────────────────────────────────────────────────────────┐
│ Serial position in a list:                                │
│   [1] First item     ← primacy effect (best remembered)   │
│   [2] Second item                                         │
│   [3] Middle items   ← least remembered                   │
│   [4] ...                                                 │
│   [5] Last item      ← recency effect (well remembered)   │
│                                                           │
│ Navigation menu design:                                   │
│   • Most important destination: first or last             │
│   • Least important: middle                               │
│                                                           │
│   ✓ Home | Projects | Reports | Settings | [Profile]      │
│      [1]     [2]       [3]       [4]         [5]          │
└───────────────────────────────────────────────────────────┘
```

---

## Context

The serial position effect describes how items in a list are remembered: the first items (primacy effect) and the last items (recency effect) are better recalled than middle items. In UI design, this informs the placement of navigation items, feature lists, and options.

## What & Why

Primacy effect: the first item gets the most attention and is rehearsed more.
Recency effect: the last item is freshest in short-term memory.
Middle items: receive less attention, are less likely to be noticed or recalled.

Design implications:
- **Critical navigation items** at first or last position
- **Most important feature/benefit** listed first in feature lists
- **Primary CTA** at the last step of a sequence (recency) or first if it needs to be found
- **Dangerous or rare actions** should NOT be at the highly-noticed first or last position

## How to Implement

1. **Prioritize navigation placement** — most used destinations at position 1 or last. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
2. **Feature lists** — lead with the most compelling feature; close with a strong call to action. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
3. **Pricing tables**: put the primary recommendation at a position that leverages serial position (or Von Restorff effect — UX-436 — for visual isolation).
4. **Don't bury critical information in the middle** — of a long list. Violations of this rule should be flagged in design reviews as high-priority issues.
5. **7-item limit**: serial position effects are strongest in lists of 5–9 items; longer lists reduce the primacy/recency advantage.

## Sources

- Laws of UX — Serial Position Effect (lawsofux.com)
- Nielsen Norman Group — Menu Design (nngroup.com)
