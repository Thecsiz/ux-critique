---
id: UX-488
title: "Line Height and Spacing: Vertical Rhythm Reduces Reading Fatigue"
category: Reading Psychology
subcategory: Typography
tags: [readability, typography]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Typography is the primary UI material — font size, weight, and spacing affect every text-bearing screen"
---

# UX-488 — Line Height and Spacing: Vertical Rhythm Reduces Reading Fatigue

**Category:** Reading Psychology · Typography
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌──────────────────────────────────────────────────────────┐
│ Line height comparison (16px body text):                 │
│                                                          │
│ Too tight (1.2):    Too loose (2.0):   Optimal (1.5):    │
│ Line one text       Line one text      Line one text     │
│ Line two text                          Line two text     │
│ Line three text     Line two text      Line three text   │
│ (hard to track)     (discontinuous)    (easy to track)   │
│                                                          │
│ Paragraph spacing:                                       │
│   Body text paragraph                                    │
│   [8–16px gap = 0.5–1× line height]                      │
│   Next paragraph                                         │
│   (clear visual break without excessive space)           │
└──────────────────────────────────────────────────────────┘
```

---

## Context

Line height (leading) is the vertical distance between lines of text. Too tight and lines run together, making tracking difficult. Too loose and the text appears disconnected. The optimal range creates a visual rhythm that guides the eye and reduces fatigue during extended reading.

## What & Why

Reading involves rhythmic eye movement. Proper line height supports this rhythm:
- **Too tight**: eyes have difficulty distinguishing the current line from adjacent lines
- **Too loose**: the visual continuity between lines is lost; reading feels disjointed
- **Optimal**: 1.4–1.6× for body text creates smooth horizontal movement

Secondary spacing considerations:
- **Paragraph spacing**: 0.5–1.0× line height between paragraphs; creates clear visual sections
- **Heading spacing**: more space above headings than below (heading closer to its content)

## How to Implement

1. **Body text** — 1.4–1.6× line height. `line-height: 1.5` is the common default. Document the rationale for the default so future designers understand the decision.
2. **Headings** — 1.1–1.3× (larger text needs less relative spacing). Test labels with 5 representative users — if any misinterpret the meaning, revise.
3. **Code/monospace** — 1.4–1.6× (same as body; monospace already feels tighter). Use a consistent spacing scale (4px, 8px, 16px, 24px, 32px) to maintain visual rhythm.
4. **Captions/labels** — (smaller text): 1.3–1.5× (smaller text benefits from slightly more relative spacing). Test labels with 5 representative users — if any misinterpret the meaning, revise.
5. **Paragraph margins** — `margin-bottom: 1em` is a sensible default. Document the rationale for the default so future designers understand the decision.
6. **Consistent vertical rhythm**: use a base unit (8px or line-height in px) as a multiplier for all vertical spacing.

## Sources

- Matthew Butterick — Practical Typography (practicaltypography.com)
- Google Material Design — Typography (m3.material.io)
