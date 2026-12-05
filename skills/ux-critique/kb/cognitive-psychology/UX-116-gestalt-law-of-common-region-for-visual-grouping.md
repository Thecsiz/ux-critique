---
id: UX-116
title: Gestalt — Law of Common Region for Visual Grouping
category: Cognitive Psychology
subcategory: Gestalt Principles
tags: [proximity, common-region, cards, layout]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Gestalt perceptual laws govern how every user organizes and interprets visual information"
related:
  - id: UX-313
    type: complements
---

# UX-116 — Gestalt — Law of Common Region for Visual Grouping

**Category:** Cognitive Psychology · Gestalt Principles
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT — Elements floating without regional containment
┌──────────────────────────────────────────────────────────────┐
│  📷 Photo Upload    Title [              ]  [Save]           │
│  Description [                           ]  [Cancel]         │
│  Tags [        ]  Category [        ]   Status: Draft        │
└──────────────────────────────────────────────────────────────┘

✓ CORRECT — Common regions establish clear semantic groupings
┌──────────────────────────────────────────────────────────────┐
│ ┌──────────────────────┐  ┌─────────────────────────────┐   │
│ │  Media               │  │  Details                    │   │
│ │  ┌──────────────┐    │  │  Title [                  ] │   │
│ │  │  📷          │    │  │  Description [            ] │   │
│ │  │  Drop image  │    │  │  Tags [       ]             │   │
│ │  └──────────────┘    │  │  Category [   ]             │   │
│ └──────────────────────┘  └─────────────────────────────┘   │
│                                      [Cancel]  [Save Draft]  │
└──────────────────────────────────────────────────────────────┘
[1] Enclosed regions immediately communicate: these belong together
```

---

## Context
Apply when designing cards, panels, form sections, dashboard widgets, toolbars, and any layout where multiple independent content clusters must coexist on one screen without confusion.

## What & Why
The Law of Common Region, articulated by Stephen Palmer (1992) as an extension of the original Gestalt principles, states: **elements enclosed within the same boundary are perceived as belonging to the same group.** This is one of the strongest grouping cues available to designers — stronger than proximity alone when the boundary is sufficiently distinct.

The original Gestalt psychologists (Wertheimer, Köhler, Koffka, 1920s) identified how the human visual system imposes organization on sensory input. The perceptual system does not process individual pixels — it processes regions, edges, and patterns. Common region exploits this by using enclosure (borders, background fills, cards) to pre-organize content for the viewer.

The practical power: common region works **across distance**. Elements on opposite sides of a card that share a background are perceived as related even if spatially separated. This is why the card pattern dominates modern UI design — it provides region-based grouping without requiring physical proximity.

Google's Material Design (m3.material.io) explicitly uses elevation and surface as common-region signals. Apple's HIG uses rounded rectangle containers throughout iOS. Both are encoding the Law of Common Region at the design system level.

Key hierarchy: Common Region > Proximity > Similarity in grouping strength (Palmer, 1992). When in conflict, region usually wins.

## How to Implement
1. **Use cards as the default grouping unit.** For any cluster of related content that must be scannable in a grid, wrap it in a card with a consistent border-radius and background/border treatment.
2. **Establish visual region vocabulary.** Decide on 2-3 container types in your system: card (content entity), panel (sidebar/context area), section (form group). Keep them visually distinct.
3. **Don't rely on whitespace alone for critical groupings.** When relationships are semantically important, add an explicit container. Whitespace can be ambiguous.
4. **Use background fills for subtle grouping.** When a hard border feels too heavy, a slightly differentiated background fill still creates a region.
5. **Avoid nested common regions beyond 2 levels.** Cards within cards within panels creates visual confusion. Flatten where possible.
6. **Ensure region boundaries are consistent.** Mixed border treatments (some dashed, some solid, some filled) fragment the visual language.

## Sources
- Palmer, S.E. — "Common Region: A New Principle of Perceptual Grouping," *Cognitive Psychology* 24(3), 1992
- Wertheimer, M. — "Laws of Organization in Perceptual Forms" (1923), in *A Source Book of Gestalt Psychology* (1938)
- Laws of UX — "Law of Common Region" (lawsofux.com)
- Google Material Design — "Cards" (m3.material.io/components/cards)
- Apple Human Interface Guidelines — "Layout" (developer.apple.com/design/human-interface-guidelines)
