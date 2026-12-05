---
id: UX-200
title: Master-Detail Side-by-Side Layout
category: Desktop-Specific Patterns
subcategory: Layout & Architecture
tags: [layout, desktop]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard desktop interaction pattern — expected by all users of keyboard-and-mouse interfaces"
---

# UX-200 — Master-Detail Side-by-Side Layout

**Category:** Desktop-Specific Patterns · Layout & Architecture
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌──────────────────┬──────────────────────────────────────────────┐
│ MASTER LIST [1]  │ DETAIL VIEW [2]                              │
│                  │                                              │
│ ● Acme Corp   ▶  │ Acme Corp                          [Edit]   │
│   Active  87     │ ────────────────────────────────────────── │
│ ○ Globex         │ Status: Active    Score: 87    Owner: J.S.  │
│   Pending 54     │                                              │
│ ○ Initech        │ Contact Info          Next Steps            │
│   At Risk 31     │ ceo@acme.com          Follow-up call Apr 5  │
│                  │ (415) 555-1234        Send proposal Apr 12  │
│ [Filter] [Sort]  │                                              │
│                  │ Activity Timeline ──────────────────────    │
│                  │  ● Status changed: Prospect → Active        │
└──────────────────┴──────────────────────────────────────────────┘
  ~30–35% width           ~65–70% width
```

---

## Context
Applications where users work through a list of items and need to view/edit individual items without losing context of the list. Standard pattern for email clients, CRMs, file browsers, settings panels, project management tools.

## What & Why
The master-detail pattern is one of the most studied and validated layout patterns in desktop interface design. Its central benefit: users can navigate between items (master list) without losing their context, and view item details without navigating away and back.

The alternative — clicking an item to navigate to a full-page detail view — forces a mental model reset on every item change. Users lose their place in the list, the list's scroll position may reset, and cognitive overhead increases with each navigation. For workflows that involve reviewing many items (triaging emails, reviewing pipeline deals, reviewing issues), this overhead is disqualifying.

Side-by-side master-detail is the canonical pattern in:
- **Email**: Apple Mail, Outlook, Gmail (with reading pane)
- **Settings**: macOS System Preferences, Windows Settings
- **File management**: macOS Finder (column view)
- **CRM**: Salesforce, HubSpot deal views
- **Issue tracking**: Jira issue list → detail

Apple's implementation in Mail is the reference: selecting an email in the list immediately renders its full content in the detail pane. Keyboard navigation (↑↓) moves through the list while detail updates in real-time — a power user can triage 100 emails without a single click.

The width split is typically 30/70 or 35/65. The list should be at least wide enough to show the most important scannable field plus one or two secondary fields. The detail panel occupies the remaining width.

## How to Implement
1. **Set default split** — 30% master, 70% detail — allow user-resizable split (see UX-206). Show a cursor change (grab or resize handle) on hover to signal the affordance, and provide a keyboard alternative for accessibility.
2. **Master list** — shows 2–3 data points per item for scanning (name, status, key metric). Use both color and text/icon together for accessibility — never rely on color alone to convey status.
3. **Selected state in master** — clear visual selection indicator on the active item. Use both color and text/icon together for accessibility — never rely on color alone to convey status.
4. **Detail panel** — full record information — editable fields, activity, related records. Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.
5. **Keyboard navigation** — ↑↓ arrows navigate master list, detail updates without focus leaving list. Follow platform conventions (Ctrl on Windows, Cmd on Mac) and display shortcuts in tooltips next to their menu equivalents.
6. **Mobile behavior** — full-screen list → tap → full-screen detail (stack navigation). Maintain the list selection highlight and scroll position when navigating to and from detail views.
7. **Empty state for detail pane** — when nothing is selected, show "Select an item to view details". Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.

## Sources
- Apple Human Interface Guidelines: Split Views — developer.apple.com/design/human-interface-guidelines/split-views
- Nielsen Norman Group: Master-Detail UX — nngroup.com/articles/master-detail
- Microsoft Fluent Design: List-Detail — fluent2.microsoft.design
