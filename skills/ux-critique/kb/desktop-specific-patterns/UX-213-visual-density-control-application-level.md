---
id: UX-213
title: Visual Density Control (Application-Level)
category: Desktop-Specific Patterns
subcategory: Personalization
tags: [density, customization, accessibility]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Personalization patterns apply to products where user preferences improve relevance and satisfaction"
related:
  - id: UX-032
    type: complements
---

# UX-213 — Visual Density Control (Application-Level)

**Category:** Desktop-Specific Patterns · Personalization & Persistence
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
DENSITY TOGGLE (in settings or View menu)
┌────────────────────────────────────────────────────────────┐
│ Display Density                                            │
│                                                            │
│  ○ Comfortable    ● Compact    ○ Ultra-Compact             │
│                                                            │
│ COMFORTABLE           COMPACT            ULTRA-COMPACT     │
│ ┌──────────────┐     ┌──────────────┐   ┌──────────────┐  │
│ │ Item name    │     │Item name  ●  │   │Name      ●   │  │
│ │ ● Active     │     │Item name  ○  │   │Name      ○   │  │
│ │ Item name    │     │Item name  ●  │   │Name      ●   │  │
│ │ ○ Pending    │     │Item name  ○  │   │Name      ○   │  │
│ │ 48px rows    │     │ 36px rows    │   │ 28px rows    │  │
│ └──────────────┘     └──────────────┘   └──────────────┘  │
└────────────────────────────────────────────────────────────┘
```

---

## Context
Enterprise desktop applications used by teams with varying needs — some users are new and benefit from spacious layouts; others are expert daily users who want maximum information density. A single fixed density serves neither optimally.

## What & Why
Enterprise software teams include a wide range of users by expertise and workflow. A sales manager reviewing high-level pipeline metrics wants comfortable, readable cards. A sales rep triaging 200 leads per day wants the most compact table possible to see more at once.

A density toggle is a simple, high-impact personalization feature that serves both segments without compromising either. It adjusts row heights, padding, font sizes, and icon sizes across the application with a single setting.

Google's Gmail implemented density control ("Comfortable / Cozy / Compact") in 2018 — user research showed dramatically different preferences across their user base, with no clear winner. The toggle made both segments happy.

The implementation requires that all spacing and sizing be expressed through tokens (see UX-183, UX-186) that respond to the density setting. This is only feasible in well-tokenized design systems; products with hardcoded spacing cannot implement this without significant refactoring.

Three levels are sufficient for most products:
- **Comfortable**: Generous spacing, 48px row heights, clear visual separation — optimized for readability and new users
- **Compact**: Standard professional density, 36px rows, efficient — the default for most enterprise tools
- **Ultra-compact**: Maximum density, 28px rows, icon-only secondary affordances — for power users with large monitors

The setting is typically in View menu or user preferences, and is persisted per user (see UX-209).

## How to Implement
1. **Define a density scale as CSS custom properties** — `--row-height-comfortable: 48px; --row-height-compact: 36px; --row-height-ultra: 28px`. Offer at least two density levels: comfortable (default, 40px row height) and compact (28-32px row height) for power users who need to see more data.
2. **Apply density via a** — root-level class or data attribute: `<html data-density="compact">`. Offer at least two density levels: comfortable (default, 40px row height) and compact (28-32px row height) for power users who need to see more data.
3. **Map all spacing tokens to the density variable** — `row-height: var(--row-height)`. Offer at least two density levels: comfortable (default, 40px row height) and compact (28-32px row height) for power users who need to see more data.
4. **Implement three levels** — Comfortable, Compact, Ultra-compact. Offer at least two density levels: comfortable (default, 40px row height) and compact (28-32px row height) for power users who need to see more data.
5. **Default to Compact for** — enterprise, Comfortable for consumer-grade products. Offer at least two density levels: comfortable (default, 40px row height) and compact (28-32px row height) for power users who need to see more data.
6. **Persist in user preferences** — not localStorage — so it follows the user across devices. Store per user account so configurations survive across sessions, devices, and browser clears.
7. **Test all three densities** — for overflow, truncation, and accessibility (minimum touch targets). Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.

## Sources
- Google Gmail: Density settings — support.google.com
- Nielsen Norman Group: Information Density — nngroup.com/articles/information-density
- Salesforce Lightning Design System: Density — lightningdesignsystem.com
