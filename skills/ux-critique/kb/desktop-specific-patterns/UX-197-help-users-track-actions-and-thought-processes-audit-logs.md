---
id: UX-197
title: Help Users Track Actions and Thought Processes — Audit Logs and Notes
category: Desktop-Specific Patterns
subcategory: Help & Onboarding
tags: [enterprise, undo, collaboration]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Help and onboarding patterns drive activation in any product with a learning curve"
---

# UX-197 — Help Users Track Actions and Thought Processes — Audit Logs and Notes

**Category:** Desktop-Specific Patterns · Transparency & History
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
ACTIVITY PANEL (right rail or tab)
┌───────────────────────────────────────────────────────┐
│ Activity                                    [+ Note]  │
│ ─────────────────────────────────────────────────────  │
│ ● Sarah moved to Qualified          Today, 2:14pm     │
│ ● Auto-score updated: 72 → 85       Today, 1:03pm     │
│ ✎ Note: "Called — interested in Q3 eval. Follow-up   │
│   next week." — Tom, Yesterday 4pm                    │
│ ● Created from HubSpot import       Mar 1, 9:12am     │
│                                                       │
│ [System Events] [Notes Only] [All]                    │
└───────────────────────────────────────────────────────┘
```

---

## Context
Enterprise applications where records change over time and multiple users interact with the same data — CRMs, project management tools, issue trackers, customer support systems. Any context where "who did what and why" is operationally important.

## What & Why
Complex knowledge work involves two types of history: **system events** (what happened automatically or as a direct result of user actions) and **human context** (why decisions were made, what was discussed, what the next step is). Both are needed to reconstruct the full picture.

Users who can't track their own actions spend significant cognitive energy reconstructing context. This violates Nielsen's heuristic #6 (recognition over recall): users shouldn't have to remember what happened — the system should show them.

The activity feed pattern — used by Salesforce, HubSpot, Jira, Linear, and GitHub — combines system events and user notes in a single chronological timeline. This gives users (and their teammates) a complete picture of the record's lifecycle.

Key design decisions:
- **Timestamp granularity**: recent events show relative time ("2 minutes ago"), older events show absolute dates
- **Filterable**: system events and user notes are both present but can be filtered independently
- **Inline note entry**: adding context should be one click — a "+" button opens an inline text area
- **Attribution**: every event and note shows who triggered it
- **Non-destructive**: notes can be edited (with edit history) but not deleted — audit integrity

This doubles as a handoff mechanism: when a record is assigned to a new owner, they read the activity feed to understand context without requiring verbal briefings.

## How to Implement
1. **Build an activity feed component** — ordered list of events + notes with timestamp and author. Detect user locale automatically from browser settings and allow manual override in account preferences.
2. **Log all system events automatically** — status changes, field edits, assignments, integrations. Include timestamp, user identity, action type, affected entity, and before/after values for every logged event.
3. **Add user note capability** — [+ Note] button → inline textarea → Save (with optional private vs. visible-to-all toggle). Store per user account so configurations survive across sessions, devices, and browser clears.
4. **Add filter controls** — [All] [Notes Only] [System Events]. Show result count updating in real-time as the user types, and highlight matching terms in results.
5. **Use relative timestamps for** — recent activity, absolute for older. Detect user locale automatically from browser settings and allow manual override in account preferences.
6. **Expose activity feed via** — API for integrations and exports. Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.

## Sources
- Nielsen Norman Group: Recognition Rather Than Recall — nngroup.com/articles/ten-usability-heuristics
- Salesforce Lightning Design System: Activity Timeline — lightningdesignsystem.com
- Atlassian Design System: Activity feed patterns — atlassian.design
