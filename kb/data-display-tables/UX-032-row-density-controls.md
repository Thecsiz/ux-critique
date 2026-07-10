---
id: UX-032
title: Row Density Controls
category: Data Display & Tables
subcategory: Sorting & Filtering
tags: [density, tables, customization]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Sort and filter patterns are expected in any list or collection view with more than a dozen items"
related:
  - id: UX-213
    type: complements
  - id: UX-037
    type: complements
---

# UX-032 — Row Density Controls

**Category:** Data Display & Tables · Display Configuration
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  Table Toolbar:  [Search...]  [Filter ▼]  [⊟ Compact]  [⊡ Standard]  [⊞ Comfortable]  [1]     ║
║  ─────────────────────────────────────────────────────────────────────────────────────────────   ║
║                                                                                                  ║
║  COMFORTABLE (48px rows):          STANDARD (36px rows):       COMPACT (28px rows):             ║
║  ┌───────────────────────────┐     ┌───────────────────────┐   ┌──────────────────────────┐    ║
║  │                           │     │                       │   │                          │    ║
║  │  Acme Corp    $128,400    │     │  Acme Corp  $128,400  │   │ Acme Corp  $128,400      │    ║
║  │                           │     │                       │   │ Globex Inc  $84,200      │    ║
║  │  Globex Inc    $84,200    │     │  Globex Inc  $84,200  │   │ Initech      $72,100     │    ║
║  │                           │     │                       │   │ Umbrella     $61,800     │    ║
║  │  Initech LLC   $72,100    │     │  Initech LLC $72,100  │   │ Vandelay     $48,200     │    ║
║  └───────────────────────────┘     └───────────────────────┘   └──────────────────────────┘    ║
║  3 rows visible                    4 rows visible               6 rows visible                  ║
║  16px padding · 14px font          10px padding · 13px font     6px padding · 12px font         ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Density toggle in toolbar — icon buttons (not buried in settings); toggle group pattern
[2] Row count difference — Compact shows 2× more rows than Comfortable in same viewport
[3] Same data, different density — all three tiers show identical information
```

---

## Context

Enterprise or power-user data tables where different users have different information density preferences. Common in data-heavy products used by both technical power users and less data-intensive roles.

## What & Why

Users exist on a spectrum from novice (needs more whitespace, larger targets) to expert (wants maximum data density). A fixed row density serves neither well. Density controls let users match the table to their cognitive style and workflow — experts can see 3× more rows, novices can read comfortably.

The productivity case for density controls is strong: a power user reviewing 50 accounts sees them 2× faster in Compact mode than Comfortable mode. Over a workday, this compounds significantly. Density controls are a high-impact, low-risk customization that respects user diversity without creating design inconsistency.

## How to Implement

1. Offer 3 density settings: Comfortable (48px rows), Standard (36px), Compact (28px) — three settings cover the practical range without overwhelming the choice.
2. Surface the control as an icon toggle in the table toolbar — not in a buried settings panel; density is a frequent adjustment, not a one-time configuration.
3. Persist the preference to user profile — users choose a density that matches their cognitive style; it shouldn't reset with each session.
4. At Compact density: reduce padding, remove row hover background, tighten typography — all three must adjust together; changing only one creates visual imbalance.
5. At Comfortable density: add more padding, ensure touch targets meet 44px minimum — Comfortable is often the appropriate mode for touch-first or accessibility contexts.

## Sources

- Google Material Design — Data Tables (material.io)
- Nielsen Norman Group — Enterprise UX (nngroup.com)
