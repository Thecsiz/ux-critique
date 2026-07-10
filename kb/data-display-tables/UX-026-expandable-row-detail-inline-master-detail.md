---
id: UX-026
title: Expandable Row Detail (Inline Master-Detail)
category: Data Display & Tables
subcategory: Table Interaction
tags: [tables, layout]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Table interaction patterns (sort, select, inline edit) apply to most data-centric products"
related:
  - id: UX-027
    type: complements
---

# UX-026 — Expandable Row Detail (Inline Master-Detail)

**Category:** Data Display & Tables · Table Interaction
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  ┌──┬──────────────────┬────────────┬─────────┬──────────────────────────────────────────┐    ║
║  │  │ Name             │  Revenue   │ Orders  │ Status                                   │    ║
║  ├──┼──────────────────┼────────────┼─────────┼──────────────────────────────────────────┤    ║
║  │▼ │ Acme Corp        │  $128,400  │    842  │ ● Active                        [1]      │    ║
║  ├──┴──────────────────┴────────────┴─────────┴──────────────────────────────────────────┤    ║
║  │  ┌─── Expanded Detail ───────────────────────────────────────────────────────────┐   │    ║
║  │  │  Contact: Sarah Chen · sarah@acme.com                                         │   │    ║
║  │  │  Plan: Enterprise · Renewal: Oct 2026 · NPS: 8/10                            │   │    ║
║  │  │  Last activity: 2 days ago · Support tickets: 0 open                          │   │    ║
║  │  │                                          [Edit]  [View Full Record →]    [2]  │   │    ║
║  │  └───────────────────────────────────────────────────────────────────────────────┘   │    ║
║  ├──┬──────────────────┬────────────┬─────────┬──────────────────────────────────────────┤    ║
║  │▶ │ Globex Inc       │   $84,200  │    531  │ ● Active                                 │    ║
║  │▶ │ Initech LLC      │   $72,100  │    421  │ ⚠ At Risk                                │    ║
║  └──┴──────────────────┴────────────┴─────────┴──────────────────────────────────────────┘    ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Chevron expand affordance — left of row; ▼ open, ▶ closed; full row stays visible
[2] Detail panel — condensed key fields + quick actions + link to full page
[3] One expanded at a time (default) — subsequent rows push down; no overlay
```

---

## Context

Tables where users frequently need to inspect additional detail for a row without losing their place in the list. Common in task queues, CRM lists, order management, and anywhere users review multiple records sequentially.

## What & Why

Full-page navigation to a detail view loses list context — users must navigate back and re-orient. Expandable rows keep the user anchored in the list while revealing detail inline. This is especially valuable in task-based workflows where users are reviewing multiple records in sequence.

The behavioral pattern this serves: a user scanning a list of accounts wants to quickly check details on several records without losing their place. Full-page navigation forces a back-and-forward pattern that is disorienting at scale. Inline expansion provides the detail without the context switch.

## How to Implement

1. Add a chevron or expand icon to the left of each row as the expand affordance — left-aligned is conventional; right-aligned can be confused with row actions.
2. Expand the row inline, pushing subsequent rows down — don't overlay or replace content; overlay patterns lose list context.
3. Show a condensed detail view: key fields, related actions, and a link to the full detail page — the inline expansion is a preview, not a full replacement for the detail page.
4. Allow only one expanded row at a time unless comparison is a primary task — multiple expanded rows create visual chaos in most table contexts.
5. Animate the expansion at 150–200ms — fast enough to feel responsive, slow enough for the user to track what's happening spatially.

## Sources

- Nielsen Norman Group — Master-Detail Patterns (nngroup.com)
- Nielsen Norman Group — Data Tables (nngroup.com)
