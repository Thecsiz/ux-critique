---
id: UX-377
title: Always Expose Navigation on Desktop — No Hamburger Menus
category: Information Architecture
subcategory: Navigation Patterns
tags: [navigation, desktop, discoverability, information-architecture]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Navigation is the skeleton of every multi-screen product — users must always know where they are"
---

# UX-377 — Always Expose Navigation on Desktop — No Hamburger Menus

**Category:** Information Architecture · Navigation Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Hidden (hamburger)         ✓ Exposed navigation
┌────────────────────┐       ┌──────────────────────────────┐
│ ☰  My App          │       │ Home  Projects  Reports  ▼  │
├────────────────────┤       ├──────────────────────────────┤
│  (nav hidden)      │       │  [content]                   │
└────────────────────┘       └──────────────────────────────┘

[1] Hamburger forces 2 extra clicks to discover any section
[2] Exposed nav: 0 clicks — all destinations visible
```

---

## Context

Hamburger menus were popularized on mobile to save screen space. On desktop, where space is abundant, hiding navigation behind a hamburger icon consistently harms discoverability, task completion rates, and overall usability.

## What & Why

NNGroup research found that visible navigation outperforms hidden navigation on desktop in almost every metric: users find content faster, explore more sections, and feel less frustrated. The hamburger icon is a learned mobile convention that feels foreign and friction-heavy on wide screens.

Key reasons to expose navigation on desktop:
- **Discoverability**: Users can't navigate to what they can't see.
- **Peripheral awareness**: Visible nav gives users a mental model of the app's structure.
- **Task efficiency**: Eliminates an extra click/menu open interaction for every page visit.
- **Cognitive load**: Hidden navigation adds working memory burden — users must remember where things are.

## How to Implement

1. **Use a persistent top nav bar** — for 3–7 destinations on content-heavy apps. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
2. **Use a left sidebar** — for complex apps with more than 7 destinations or nested hierarchies (see UX-386). Apply this consistently across all instances in the interface to build user expectations.
3. **Collapse to hamburger only below breakpoints** — (typically <768px or <1024px for complex apps). Apply this consistently across all instances in the interface to build user expectations.
4. **Use dropdown menus** — for overflow categories rather than hiding the whole nav. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
5. **Left-align navigation labels** — and front-load keywords (see UX-382). Test labels with 5 representative users — if any misinterpret the meaning, revise.

## Sources

- Nielsen Norman Group — Hamburger Menus and Hidden Navigation Hurt UX Metrics (nngroup.com)
- Nielsen Norman Group — Hamburger Menu (nngroup.com)
