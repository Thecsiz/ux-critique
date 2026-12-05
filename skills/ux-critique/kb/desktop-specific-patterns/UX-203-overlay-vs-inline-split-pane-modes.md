---
id: UX-203
title: Overlay vs. Inline Split Pane Modes
category: Desktop-Specific Patterns
subcategory: Layout & Architecture
tags: [desktop, modal, progressive-disclosure, layout]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Desktop convention that most productivity and professional-tool UIs should implement"
related:
  - id: UX-206
    type: complements
---

# UX-203 — Overlay vs. Inline Split Pane Modes

**Category:** Desktop-Specific Patterns · Layout & Architecture
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
INLINE MODE (wide viewport — preferred)
┌───────────┬────────────────────────────────────────┐
│ PANEL [1] │ MAIN CONTENT                           │
│           │                                        │
│ Nav items │ Content reflows to fill remaining      │
│ Filters   │ width — panel and content coexist      │
│ Settings  │                                        │
└───────────┴────────────────────────────────────────┘

OVERLAY MODE (narrow viewport or user preference)
┌───────────────────────────────────────────────────┐
│ MAIN CONTENT (full width)                         │
│                                                   │
│    ╔════════════════╗                             │
│    ║ PANEL overlays ║← floats above content [2]  │
│    ║ content, dims  ║   backdrop dimmed           │
│    ║ background     ║                             │
│    ╚════════════════╝                             │
└───────────────────────────────────────────────────┘
```

---

## Context
Desktop applications with sidebars, detail panels, filter panels, or settings panels that can be toggled. The decision between inline and overlay modes determines how much screen real estate the main content receives.

## What & Why
Panel display mode has significant impact on cognitive flow and screen real estate. The choice is not purely aesthetic:

**Inline panels** (also called persistent or docked) sit alongside the main content area. Content reflows to accommodate them. Users can interact with both the panel and the content simultaneously without the panel dismissing. This is appropriate for panels used frequently or for extended periods — navigation sidebars, persistent filter panels, detail panes in master-detail layouts.

**Overlay panels** float above the content, typically with a dimmed backdrop. They require user dismissal to return to the underlying content. This is appropriate for panels used occasionally or transiently — search panels, context menus, quick settings flyouts. The overlay model is preferred on narrow viewports where there isn't enough space for an inline panel.

The decision matrix:
- **Inline**: panel used >3× per session, narrow content doesn't impede workflow, user needs both panel and content visible simultaneously
- **Overlay**: panel used occasionally, content needs full focus while panel is shown, viewport is too narrow for inline

Many modern applications support both modes — Figma, VS Code, and Slack all allow panels to be detached/docked. The system detects viewport width and defaults appropriately: inline above 1200px, overlay below. The user can override this preference.

## How to Implement
1. **Define breakpoints** — inline panel mode above 1200px, overlay below by default. Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.
2. **Inline panel** — content area resizes when panel opens/closes (smooth CSS transition). Show a cursor change (grab or resize handle) on hover to signal the affordance, and provide a keyboard alternative for accessibility.
3. **Overlay panel** — backdrop with 30–50% opacity appears; clicking backdrop closes panel. Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.
4. **Persist user preference** — if a user manually switched to overlay on a wide viewport, respect that choice on next visit. Store per user account so configurations survive across sessions, devices, and browser clears.
5. **Panel width controls** — inline panels should be resizable (see UX-206); overlay panels have fixed or min-max constrained width. Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.
6. **Animation** — panels should slide in from their origin direction (left panel slides from left), 200–250ms ease-in-out. Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.

## Sources
- Apple Human Interface Guidelines: Sidebars and Panels — developer.apple.com/design/human-interface-guidelines/sidebars
- Microsoft Fluent Design: Navigation panels — fluent2.microsoft.design/components/nav-drawer
- Nielsen Norman Group: Off-Canvas Navigation — nngroup.com/articles/off-canvas-navigation
