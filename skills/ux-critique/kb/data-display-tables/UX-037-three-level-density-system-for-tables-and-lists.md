---
id: UX-037
title: Three-Level Density System for Tables and Lists
category: Data Display & Tables
subcategory: Sorting & Filtering
tags: [density, design-tokens, consistency]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Sort and filter patterns are expected in any list or collection view with more than a dozen items"
related:
  - id: UX-032
    type: complements
---

# UX-037 — Three-Level Density System for Tables and Lists

**Category:** Data Display & Tables · Display Configuration
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                  ║
║  DENSITY TOKEN SYSTEM:                                                                           ║
║  ┌─────────────────────────────────────────────────────────────────────────────────────────┐   ║
║  │  Token                    Comfortable    Standard       Compact                         │   ║
║  │  ─────────────────────    ───────────    ────────       ───────                         │   ║
║  │  --row-height             48px           36px           28px                            │   ║
║  │  --padding-vertical       16px           10px            6px                            │   ║
║  │  --padding-horizontal     16px           12px            8px                            │   ║
║  │  --font-size              14px           13px           12px                            │   ║
║  └─────────────────────────────────────────────────────────────────────────────────────────┘   ║
║                                                                                                  ║
║  CONSISTENT ACROSS ALL COMPONENTS (same density token = same behavior everywhere):              ║
║  ┌───────────────────────┐  ┌───────────────────────┐  ┌───────────────────────────────────┐  ║
║  │ Data Table (Compact)  │  │ List View (Compact)    │  │ Sidebar List (Compact)            │  ║
║  │ ──────────────────    │  │ ────────────────────   │  │ ──────────────────────────────    │  ║
║  │ Acme Corp  $128K      │  │ • Task A  High         │  │ Acme Corp                         │  ║
║  │ Globex Inc  $84K      │  │ • Task B  Medium       │  │ Globex Inc                        │  ║
║  └───────────────────────┘  └───────────────────────┘  └───────────────────────────────────┘  ║
║  ← All use same --row-height and --padding-vertical tokens; user changes one, all update        ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Token-based — density defined as CSS custom properties; components reference tokens not hardcoded values
[2] Consistency — all table/list components must use the same token system; ad-hoc values break the system
[3] Three tiers — Comfortable / Standard / Compact; not more, not fewer
```

---

## Context

Building a design system that includes data tables and list components. This is a system-level pattern — it defines how density works across all table and list surfaces, not just one component.

## What & Why

A consistent three-level density system across all table and list components ensures predictable behavior when users change density settings. Ad-hoc density handling per component creates inconsistency — users expect changing density to affect all lists, not just some. Token-based density systems make implementation systematic.

The system-level approach matters: if a user changes their density preference to Compact and only some tables respond, the inconsistency erodes trust in the preference system. Tokens ensure that a single preference value propagates to every component that references those tokens — no component is excluded.

## How to Implement

1. Define three density tiers as design tokens: row-height, padding-vertical, padding-horizontal, font-size — these four properties capture the full density effect.
2. Comfortable: 48px rows, 16px vertical padding, 14px font — the most spacious tier; appropriate for novice users and touch contexts.
3. Standard: 36px rows, 10px vertical padding, 13px font — the default; balances density and readability for most contexts.
4. Compact: 28px rows, 6px vertical padding, 12px font — maximum density; appropriate for expert users with data-heavy review tasks.
5. Apply density tokens consistently across all table, list, and data grid components in the design system — no component should hardcode density values that bypass the token system.

## Sources

- Google Material Design — Density (material.io)
- Atlassian Design System — Density
