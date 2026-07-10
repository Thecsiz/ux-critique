---
id: UX-385
title: In-Page Navigation for Long Single-Page Views
category: Information Architecture
subcategory: Navigation Patterns
tags: [navigation, readability]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "IA pattern applicable to most products where content organization impacts user wayfinding"
---

# UX-385 — In-Page Navigation for Long Single-Page Views

**Category:** Information Architecture · Page Navigation
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌──────────────────────────────────────────────────┐
│  Employee Record: Sarah Chen                     │
├───────────────────────┬──────────────────────────┤
│  On this page:        │  ▶ Overview              │
│  • Overview       [1] │  ─────────────────────── │
│  • Employment         │  Employment              │
│  • Compensation   [2] │  ─────────────────────── │
│  • Documents          │  Compensation [2 active] │
│  • History            │  ─────────────────────── │
└───────────────────────┴──────────────────────────┘
[1] Click → smooth scroll to section
[2] Scrollspy: highlights nav item as section enters view
```

---

## Context

Some records are legitimately long — employee profiles, detailed reports, configuration pages — and splitting them across tabs loses the benefit of a single scrollable overview. In-page navigation provides jump-links and a "you are here" indicator without breaking the single-page view.

## What & Why

In-page navigation (also called a page table of contents or scrollspy navigation) solves orientation within a single long page:
- Users can **jump directly to relevant sections** without scrolling
- The **scrollspy** updates which section is active as the user scrolls
- Provides a structural overview of the page contents
- Particularly valuable when sections are long enough that context is lost on scroll

Best used when: a page has 4+ major sections each containing significant content.

## How to Implement

1. **Position** — sticky left sidebar (desktop) or collapsible "On this page" at the top (mobile). Test across at least 3 viewport widths: 375px (mobile), 768px (tablet), and 1440px (desktop).
2. **Anchor links** — each section has an `id` attribute; links use `#section-id`. Apply this consistently across all instances in the interface to build user expectations.
3. **Scrollspy**: use IntersectionObserver to detect which section is in the viewport and update the active link.
4. **Smooth scrolling** — `scroll-behavior: smooth` in CSS. Apply this consistently across all instances in the interface to build user expectations.
5. **Offset** — account for sticky headers (use `scroll-margin-top`). Apply this consistently across all instances in the interface to build user expectations.
6. **Auto-generate from headings** — parse H2/H3 headings to build the nav dynamically. Count the total navigation items visible at any level — more than 7 creates cognitive overload.

## Sources

- Nielsen Norman Group — Long Pages vs. Paginated Lists (nngroup.com)
- Nielsen Norman Group — Anchors and In-Page Navigation (nngroup.com)
