---
id: UX-209
title: Smart Product Memory — Persist User Configurations
category: Desktop-Specific Patterns
subcategory: Personalization
tags: [navigation, chunking, configuration, customization]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard desktop interaction pattern — expected by all users of keyboard-and-mouse interfaces"
related:
  - id: UX-005
    type: complements
  - id: UX-077
    type: complements
---

# UX-209 — Smart Product Memory — Persist User Configurations

**Category:** Desktop-Specific Patterns · Personalization & Persistence
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
WHAT SHOULD BE REMEMBERED (not settings — implicit behavior)
┌─────────────────────────────────────────────────────────────────┐
│ ✓ Last used view mode (table / kanban / calendar)               │
│ ✓ Column visibility and order in data tables                    │
│ ✓ Panel widths (left nav, right detail) — UX-206               │
│ ✓ Sort column and direction                                     │
│ ✓ Active filters (per view/section)                             │
│ ✓ Scroll position within long lists                             │
│ ✓ Sidebar collapsed/expanded state                              │
│ ✓ Window size and position (native apps)                        │
│ ✓ Last active section/item when returning to a screen           │
│                                                                 │
│ ✗ Never reset on every page load                                │
│ ✗ Never reset because user refreshed the browser               │
└─────────────────────────────────────────────────────────────────┘
```

---

## Context
Any desktop application where users customize their workspace — panel sizes, view modes, column configurations, sort/filter settings. The system must remember these choices automatically, without the user having to save them explicitly.

## What & Why
Every time a user adjusts the interface and that adjustment resets on reload or navigation, they pay a configuration tax — the overhead of re-establishing their preferred working environment. For adjustments made once, this is trivial. For adjustments made 10× per day, this is genuine usability debt.

Persistence is the principle that the product should behave like a physical workspace: you left your desk arranged a certain way and you expect to find it that way when you return. A desk that rearranges itself overnight would be maddening. Yet many products do exactly this with their interface state.

The types of state to persist:
1. **Explicit preferences**: density mode, theme, language — typically saved in user settings
2. **Implicit layout choices**: panel widths, sidebar collapsed state, window size — should be auto-persisted
3. **View configuration**: column order/visibility, sort column, view mode (table/kanban/calendar) — persist per view/section
4. **Filter state**: active filters are sometimes intentionally transient (session-only) and sometimes should persist — this requires product judgment

Nielsen Norman Group identifies "user control and freedom" as a core heuristic, which includes the freedom to customize the environment. Respecting those customizations by remembering them is the other half of that contract.

The storage location depends on scope: device-level preferences (panel widths, window positions) → localStorage or OS user defaults; cross-device preferences (column visibility, view mode) → server-side user preferences API.

## How to Implement
1. **Audit all user-adjustable interface states** — list everything a user can customize. Include timestamp, user identity, action type, affected entity, and before/after values for every logged event.
2. **Categorize** — device-specific (localStorage) vs. cross-device (server-side). Apply this consistently across all similar interfaces in the application to build predictable user expectations.
3. **For panel widths** — persist to localStorage keyed by panel ID on drag end event. Store per user account so configurations survive across sessions, devices, and browser clears.
4. **For view modes and column config** — persist to user preferences API on change. Store per user account so configurations survive across sessions, devices, and browser clears.
5. **For sort/filter** — decide product-specifically whether these are session or persistent — document the decision. Store per user account so configurations survive across sessions, devices, and browser clears.
6. **On app load** — read persisted state before first render — never flash the default then transition to saved state. Store per user account so configurations survive across sessions, devices, and browser clears.
7. **Provide a "Reset to defaults" option in settings** — not per-component, but global. Base defaults on analytics of the most common user selections, not team assumptions or edge cases.

## Sources
- Nielsen Norman Group: User Control and Freedom — nngroup.com/articles/ten-usability-heuristics
- Apple Human Interface Guidelines: Preferences — developer.apple.com/design/human-interface-guidelines/settings
- Nielsen Norman Group: Persistent Interface State — nngroup.com/articles/persistent-navigation
