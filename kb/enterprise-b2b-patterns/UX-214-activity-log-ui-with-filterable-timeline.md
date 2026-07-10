---
id: UX-214
title: Activity Log UI with Filterable Timeline
category: Enterprise & B2B Patterns
subcategory: Audit & History
tags: [enterprise, filtering]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Audit trails are required for compliance and trust in most enterprise software"
---

# UX-214 — Activity Log UI with Filterable Timeline

**Category:** Enterprise & B2B Patterns · Audit & History
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌───────────────────────────────────────────────────────────────────┐
│ Activity Log                              [Export CSV] [Filter ▾] │
│ ─────────────────────────────────────────────────────────────────  │
│ [All] [User Actions] [System Events] [Errors]    Search...        │
├───────────────────────────────────────────────────────────────────┤
│ TODAY                                                             │
│  ● 14:23  Sarah K.   Updated status: Pending → Active    [View]  │
│  ● 13:47  System     Auto-scored: 54 → 72  (email opened)        │
│  ● 11:02  Tom R.     Added note: "Called, interested in Q3"      │
│ YESTERDAY                                                         │
│  ● 16:30  Sarah K.   Assigned to Tom R.                  [View]  │
│  ● 09:15  System     Created via HubSpot import                  │
└───────────────────────────────────────────────────────────────────┘
```

---

## Context
Enterprise applications where records change over time and accountability matters — CRMs, support systems, financial platforms, HR tools. Any system where "what happened and when" is operationally or legally significant.

## What & Why
Activity logs serve dual purposes: operational (helping users understand record history to make better decisions) and compliance (providing an auditable record of changes for regulatory or legal purposes).

The filterable timeline is the optimal UI for activity logs because it handles the scale problem: high-activity records may have hundreds of events. Without filtering, the log is a wall of text that requires linear scanning. With filters (by actor, event type, date range, severity), users can quickly locate specific events.

Design requirements:
- **Chronological**: most recent first is the default (what happened last is most actionable)
- **Date grouping**: "Today / Yesterday / [Date]" headers reduce cognitive load of parsing timestamps
- **Actor identification**: every event shows who or what triggered it (user name, system, integration)
- **Event type differentiation**: visual distinction between user-initiated and system events
- **Export**: compliance use cases require CSV/JSON export of the full log
- **Deep linking**: individual events should be linkable ("View" → shows full context of that change)

Salesforce's Activity Timeline is the canonical enterprise implementation. Atlassian's Jira issue history and GitHub's commit history apply the same principles.

## How to Implement
1. **Design event data model** — timestamp, actor (user ID or system), event type, summary, metadata (before/after values for changes). Detect user locale automatically from browser settings and allow manual override in account preferences.
2. **Build filterable timeline component** — filter chips for event type, actor, date range. Detect user locale automatically from browser settings and allow manual override in account preferences.
3. **Group events by date** — with sticky date headers. Detect user locale automatically from browser settings and allow manual override in account preferences.
4. **Differentiate event types visually** — user events (avatar + name), system events (gear icon), error events (red dot). Always pair icons with visible text labels for clarity — icon-only buttons require tooltips at minimum.
5. **Add "View" deep-link on significant events** — opens a detail view of the change. Maintain the list selection highlight and scroll position when navigating to and from detail views.
6. **Implement search** — full-text search across event summaries and metadata. Show result count updating in real-time as the user types, and highlight matching terms in results.
7. **Add export** — CSV download of filtered events. Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.

## Sources
- Salesforce Lightning Design System: Activity Timeline — lightningdesignsystem.com
- Atlassian Design System: Activity feed — atlassian.design
- Nielsen Norman Group: Data Tables — nngroup.com/articles/data-tables
