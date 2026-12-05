---
id: UX-418
title: Slide-Over Panels as Non-Blocking Modal Alternatives
category: Interaction Patterns
subcategory: Menus & Overlays
tags: [modal, desktop, feedback]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Menu and overlay patterns are used in virtually every product for contextual actions"
---

# UX-418 — Slide-Over Panels as Non-Blocking Modal Alternatives

**Category:** Interaction Patterns · Overlay Patterns
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌───────────────────────────────────┬──────────────────┐
│  Invoice List                     │ Invoice #1042   ✕│
│  ─────────────────────────────    ├──────────────────┤
│  ☑ #1042  Acme  $2,400  Due  ◀──── │ Client: Acme    │
│  ☐ #1043  Beta  $1,200  Paid  │    │ Amount: $2,400  │
│  ☐ #1044  Gamma $3,100  Due   │    │ Status: Due     │
│                               │    │ Due: Mar 15     │
│  [1] List remains visible     │    │ ...             │
│      and interactive behind   │    │ [Edit] [Archive]│
│      the panel                └────┴──────────────────┘
```

---

## Context

Modals are appropriate for focused, short tasks. But for viewing record details, editing while maintaining list context, or reference panels that users navigate back from, modals are too disruptive — they hide the originating content entirely. Slide-over panels are a non-blocking alternative.

## What & Why

A slide-over panel:
- Slides in from the right (or left) edge
- Partially overlaps the page content without covering it entirely
- Allows the underlying content to remain **visible and scrollable**
- Provides more vertical space than a centered modal

Use cases:
- Record detail preview while scanning a list
- Help documentation panel (UX-384)
- Configuration panels that reference the main content
- Filter/sort panels in data-heavy views

vs. modal: Modal blocks all interaction. Slide-over allows reference to the page beneath.

## How to Implement

1. **Width** — 400–600px for most panels; wider for complex forms. Apply this consistently across all instances in the interface to build user expectations.
2. **Animation** — slide from right, 200–300ms ease-out. Apply this consistently across all instances in the interface to build user expectations.
3. **Close** — X button in panel header, Escape key, click outside panel (optional). Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
4. **Scroll** — panel has independent scroll; page beneath scrolls independently. Apply this consistently across all instances in the interface to build user expectations.
5. **Mobile** — full-screen on small viewports (slide-over transforms to a bottom sheet or full overlay). Test across at least 3 viewport widths: 375px (mobile), 768px (tablet), and 1440px (desktop).
6. **Focus management** — keyboard focus moves into the panel on open; returns to trigger on close. Apply this consistently across all instances in the interface to build user expectations.
7. **Don't stack slide-overs** — if a second panel is needed, use a modal or full-page. Violations of this rule should be flagged in design reviews as high-priority issues.

## Sources

- Nielsen Norman Group — Overlays (nngroup.com)
- Apple HIG — Sheets and Drawers (developer.apple.com/design)
