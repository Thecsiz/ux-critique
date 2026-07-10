---
id: UX-134
title: Badge / Tag / Chip — Semantic Color and Label Consistency
category: Component Patterns
subcategory: Feedback & Status
tags: [rewards, affordance, color, feedback, forms]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Status feedback is expected after every user action — silence creates confusion and distrust"
---

# UX-134 — Badge / Tag / Chip — Semantic Color and Label Consistency

**Category:** Component Patterns · Status & Labeling
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Status badge variants — semantic color system:
┌──────────────────────────────────────────────────────────────┐
│  Status        Color       Usage                             │
│  ──────────────────────────────────────────────────────────  │
│  ● Active      Green       Operational, live, enabled        │[1]
│  ● Draft       Gray        In progress, not published        │[1]
│  ● Pending     Amber       Awaiting action or approval       │[1]
│  ● Error       Red         Failed, blocked, requires fix     │[1]
│  ● Archived    Cool gray   Inactive, historical              │[1]
└──────────────────────────────────────────────────────────────┘

Chip variants (interactive vs. display):
┌──────────────────────────────────────────────────────────────┐
│  Tags (display):     [Design] [Research] [Approved]         │[2]
│                                                              │
│  Filter chips:       [✓ Active] [Draft] [Pending]           │[3]
│  (toggleable)                                                │
│                                                              │
│  Input chips:        [Jason S. ×] [Sarah L. ×] [+ Add]      │[4]
│  (removable)                                                 │
└──────────────────────────────────────────────────────────────┘
[1] Status badge: dot + label, consistent color-to-meaning mapping
[2] Display tag: non-interactive categorization label
[3] Filter chip: toggleable — has selected state
[4] Input chip: dismissible — used in multi-select inputs
```

---

## Context
Apply whenever displaying status, category labels, attributes, or selected values in a compact inline form. Common in data tables, record detail views, multi-select inputs, filter panels, and notification systems. Status badges are among the highest-frequency components in enterprise UI.

## What & Why
Badges, tags, and chips communicate metadata about an item in compact, scannable form. Their power lies in **semantic consistency**: once users learn that green = active and red = error in one part of the product, that mapping transfers everywhere the same colors are used.

The semantic color system is the critical design decision. Research on color meaning in UI (Google Material Design, Apple HIG) converges on a standard semantic palette:
- **Green** — positive, active, successful, on
- **Red** — error, destructive, critical, stopped
- **Amber/Yellow** — warning, pending, attention needed
- **Blue** — informational, selected, primary
- **Gray** — neutral, inactive, disabled, historical

Violating these conventions — using red for a neutral state, or amber for success — creates cognitive dissonance that slows reading and increases error rates.

The three functional variants (display, interactive/filter, input/dismissible) have distinct affordances that must be visually differentiated:
- **Display tags** are read-only — no hover state, no pointer cursor
- **Filter chips** are toggleable — have selected/unselected states, pointer cursor
- **Input chips** are removable — have a close "×" button, appear in form fields

Mixing these affordances (making display tags look clickable) creates false affordances and user confusion.

## How to Implement
1. **Define the semantic color palette for your design system.** Document: which color means what. Never use a status color for a non-status purpose (don't use red for a brand element if red also means error).
2. **Build 3 badge types: dot-only, dot+label, label-only.** Different density contexts need different variants. Dot-only for tight table rows; dot+label for detail views.
3. **Keep labels under 3 words.** Badges are compact by design. If a status requires more than 3 words, use a tooltip for the full description.
4. **Don't rely on color alone.** Add an icon, dot, or text label alongside color for accessibility. Users with color vision deficiencies must be able to distinguish statuses without color.
5. **Maintain a 1:1 status-to-color mapping.** Never reuse a color for two different statuses. If you run out of semantic colors, introduce a new variant (e.g., purple for a unique status) rather than overloading green.
6. **Test color contrast.** Badge text on colored backgrounds must meet WCAG AA minimum (4.5:1 for normal text). Pastel badge backgrounds with dark text typically perform well.

## Sources
- Google Material Design — "Chips" (m3.material.io/components/chips)
- Apple Human Interface Guidelines — "Labels and Badges" (developer.apple.com/design)
- Nielsen Norman Group — "Status Indicators" (nngroup.com)
- W3C — WCAG 2.1 Success Criterion 1.4.3: Contrast (Minimum)
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
