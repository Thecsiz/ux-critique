---
id: UX-222
title: Ease Transition Between Primary and Secondary Information
category: Enterprise & B2B Patterns
subcategory: Information Architecture
tags: [navigation, layout, progressive-disclosure, workflow]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "IA structure decisions affect findability and comprehension across the entire product"
---

# UX-222 — Ease Transition Between Primary and Secondary Information

**Category:** Enterprise & B2B Patterns · Information Architecture
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
CONTEXTUAL PEEK PATTERN (hover/click for secondary info)
┌────────────────────────────────────────────────────────────────┐
│ Acme Corp         Active ●    87    J.Smith    [→ Open]        │
│                                                                │
│ ← hover row reveals:                                           │
│ ╭──────────────────────────────────────────────────────────╮  │
│ │ Acme Corp                                    [Open full] │  │
│ │ Last contact: 2 days ago · Next: Call Apr 5              │  │
│ │ $45K ARR · 120 employees · Series B                      │  │
│ ╰──────────────────────────────────────────────────────────╯  │
└────────────────────────────────────────────────────────────────┘

INLINE EXPANSION (click to expand within list):
  Row → [▶] expand → reveals additional fields without navigation
```

---

## Context
Data-heavy enterprise applications where users need secondary information frequently but not always — they want the option to "peek" without committing to a full navigation action.

## What & Why
In enterprise applications, the primary content area (a list of records) and the secondary/detail information exist in tension: showing all detail in the list would make it unreadably dense; requiring navigation to a full detail view for every piece of secondary information creates excessive click depth.

The solution is a spectrum of access patterns between these extremes:

**Hover popovers (peek)**: hovering a row reveals a lightweight card with the next most important fields. No click required; no navigation. Users can "skim" secondary information across many rows quickly. Delay hover activation 300–500ms to prevent accidental triggering.

**Inline expansion**: clicking an expand icon in a row reveals additional fields below that row, within the list. The list doesn't leave; the row grows. Good for secondary fields that are related but supplementary.

**Slide-in detail panel**: clicking a record shows its full detail in a right panel (master-detail) without full-page navigation. Maintains list context.

**Full-page navigation**: reserved for deep editing or workflows that require the full screen.

The principle is progressive disclosure applied to navigation: give users graduated access to information depth, matching the access cost to the information depth needed. Nielsen Norman Group's information architecture research consistently shows that users prefer accessing more information with fewer clicks — and that hover states are underutilized in enterprise applications.

## How to Implement
1. **Implement hover delay** — 300–400ms before showing popover to prevent accidental trigger. Provide keyboard-accessible equivalents for all hover interactions for accessibility compliance.
2. **Hover card content** — 4–6 most-requested secondary fields, link to full record. Provide keyboard-accessible equivalents for all hover interactions for accessibility compliance.
3. **Dismiss** — hover card dismisses when cursor leaves the trigger area + 100px grace zone. Provide keyboard-accessible equivalents for all hover interactions for accessibility compliance.
4. **Inline expand** — add [▶] icon to rows with expandable content; click toggles expansion; keyboard-accessible (Enter/Space). Follow platform conventions (Ctrl on Windows, Cmd on Mac) and display shortcuts in tooltips next to their menu equivalents.
5. **Slide-in detail** — primary click opens master-detail panel (see UX-200); right-click or modifier+click offers "Open full page". Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.
6. **Keyboard navigation** — hover content accessible via focus (not only mouse hover) for accessibility. Follow platform conventions (Ctrl on Windows, Cmd on Mac) and display shortcuts in tooltips next to their menu equivalents.

## Sources
- Nielsen Norman Group: Progressive Disclosure — nngroup.com/articles/progressive-disclosure
- Nielsen Norman Group: Hover Effects — nngroup.com/articles/tooltip-guidelines
- Atlassian Design System: Inline expand patterns — atlassian.design
