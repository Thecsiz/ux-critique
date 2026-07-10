---
id: UX-313
title: "Common Region: Use Enclosure to Define Semantic Containers"
category: Gestalt Principles
subcategory: Connectedness
tags: [common-region, proximity, layout]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Perceptual law that governs how every user groups and interprets visual elements on screen"
related:
  - id: UX-116
    type: complements
---

# UX-313 — Common Region: Use Enclosure to Define Semantic Containers

**Category:** Gestalt Principles · Common Region
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
ENCLOSURE TECHNIQUES — from heaviest to lightest

Heavy (border + shadow + fill):
  ┌───────────────────────┐
  │░░░░░░░░░░░░░░░░░░░░░░░│ ← Background fill + border + shadow
  │  Section Title        │   Strongest grouping signal
  │  Content here...      │
  └───────────────────────┘

Medium (shadow only):
  ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐   Shadow implies elevation
    Section Title             without hard border
    Content here...
  └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘

Light (background fill only):
  ┌───────────────────────┐
  │▓ Section Title        │ ← Subtle background tint
  │▓ Content here...      │   Lightest enclosure
  └───────────────────────┘

None (proximity only):
    Section Title           ← No enclosure, grouping from
    Content here...           spacing alone — fragile
```

---

## Context

Common Region is the principle that elements sharing a common enclosed area are perceived as a single group. It's John R. Anderson's extension of Wertheimer's original Gestalt set, and it's arguably the most universally applicable principle in screen-based design. Every card, modal, sidebar, tooltip, and panel is an application of Common Region.

This entry covers the foundational usage; specific applications appear in UX-312 (dashboard KPIs) and UX-352 (selective enclosure for hierarchy).

---

## What & Why

Enclosure is the most explicit grouping mechanism available to UI designers. Unlike proximity (which requires the eye to infer relationships from spacing), enclosure provides a visible boundary that leaves no ambiguity. This makes it most valuable when:

1. Content groups are semantically distinct (must not blur together)
2. Groups appear in dense, information-heavy layouts
3. Interactive objects need clear hit-area definition
4. Groups carry independent status or state

The hierarchy of enclosure strength allows designers to create **visual hierarchy through container weight** — the most important container is the heaviest; secondary containers are lighter.

---

## How to Implement

1. **Choose enclosure weight by importance** — Primary containers (main content) use the heaviest enclosure. Secondary containers (supporting info) use lighter enclosure. Background sections use the lightest.

2. **Avoid container stacking of the same weight** — Nested cards of identical visual weight create confusion. Reduce enclosure strength at each nesting level.

3. **Enclosure tokens in design systems:**
   - `container-primary`: `background + border + shadow-md`
   - `container-secondary`: `background-subtle + shadow-sm`
   - `container-tertiary`: `background-muted` (no border, no shadow)

4. **Don't enclose everything** — Enclosure is a grouping signal. If every element is enclosed, nothing is grouped — everything is isolated. Reserve enclosure for genuine semantic boundaries.

5. **Test without enclosure** — Can the layout be understood from proximity alone? If yes, enclosure is adding noise. If no, enclosure is doing essential work.

---

## Sources

- Kurt Koffka — Principles of Gestalt Psychology (1935)
- John R. Anderson — Common Region as a Gestalt principle (extended set)
- Don Norman — The Design of Everyday Things (grouping affordances)
- Nielsen Norman Group — "Cards: UI-Component Definition" (nngroup.com)
