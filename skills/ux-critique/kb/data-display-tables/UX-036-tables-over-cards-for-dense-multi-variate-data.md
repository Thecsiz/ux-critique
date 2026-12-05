---
id: UX-036
title: Tables Over Cards for Dense Multi-Variate Data
category: Data Display & Tables
subcategory: Table Structure
tags: [tables, filtering, data-visualization, layout, density]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Table structure fundamentals apply to every interface displaying structured rows-and-columns data"
---

# UX-036 — Tables Over Cards for Dense Multi-Variate Data

**Category:** Data Display & Tables · Table Strategy
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                  ║
║  ✗ CARDS for multi-attribute comparison (serial, inefficient):                                   ║
║  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐                              ║
║  │ Acme Corp        │  │ Globex Inc        │  │ Initech LLC      │                              ║
║  │ Revenue: $128K   │  │ Revenue: $84K     │  │ Revenue: $72K    │                              ║
║  │ Orders: 842      │  │ Orders: 531       │  │ Orders: 421      │                              ║
║  │ Conv: 4.1%       │  │ Conv: 3.2%        │  │ Conv: 2.8%       │                              ║
║  │ Status: Active   │  │ Status: Active    │  │ Status: At Risk  │                              ║
║  └──────────────────┘  └──────────────────┘  └──────────────────┘                              ║
║  ← Compare Revenue? Must look at 3 separate cards, memorize, compare                            ║
║                                                                                                  ║
║  ✓ TABLE for multi-attribute comparison (parallel, efficient):                                   ║
║  ┌──────────────────┬──────────┬─────────┬─────────┬───────────┐                              ║
║  │ Name             │ Revenue  │ Orders  │ Conv %  │ Status    │                              ║
║  ├──────────────────┼──────────┼─────────┼─────────┼───────────┤                              ║
║  │ Acme Corp        │ $128,400 │    842  │  4.1%   │ ● Active  │                              ║
║  │ Globex Inc       │  $84,200 │    531  │  3.2%   │ ● Active  │                              ║
║  │ Initech LLC      │  $72,100 │    421  │  2.8%   │ ⚠ At Risk │                              ║
║  └──────────────────┴──────────┴─────────┴─────────┴───────────┘                              ║
║  ← Compare Revenue? Scan the column instantly — no memory required                              ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Cards — optimal when visual hierarchy varies per item or images are primary
[2] Tables — optimal when comparing same attributes across entities; enables column scanning
[3] Toggle — consider offering both views when both use cases are valid
```

---

## Context

Deciding between table and card layout for a list of complex data entities. This is a layout architecture decision that significantly impacts the usability of comparison-heavy workflows.

## What & Why

Cards are optimal for content where visual hierarchy varies per item. Tables are optimal for comparing multiple entities across the same set of attributes. When users need to compare five vendors across 12 attributes, cards force serial comparison. Tables enable parallel comparison — all attributes visible simultaneously.

The mechanism: in a table, all values for a given attribute are in the same column, so comparison requires a single vertical eye scan. In a card layout, each value is in a different spatial location per card, forcing users to hold values in working memory while scanning between cards. Working memory is limited; tables eliminate this constraint.

## How to Implement

1. Default to tables when: 4+ attributes matter, all entities share the same attributes, comparison is a primary task — these conditions define the table use case.
2. Default to cards when: visual content (images) is primary, attributes vary per entity, or browsing is the goal — cards support richer per-item visual hierarchy.
3. Consider a toggle between table and card view when both use cases are valid — some users browse (cards), others compare (tables); a toggle serves both.
4. In tables, use conditional formatting to highlight outliers rather than relying on users to spot them — color-encode the cells that deserve attention.
5. Test with users: give them a comparison task and observe whether they use the card or table view — revealed preference is more reliable than stated preference.

## Sources

- Nielsen Norman Group — Cards vs. Tables (nngroup.com)
- Stephen Few — Show Me the Numbers
