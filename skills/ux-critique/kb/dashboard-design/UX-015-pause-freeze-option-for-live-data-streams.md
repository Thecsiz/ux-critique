---
id: UX-015
title: Pause/Freeze Option for Live Data Streams
category: Dashboard Design
subcategory: Data Display
tags: [feedback, perceived-performance, performance, user-research]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Useful for dashboards with specific data density or comparison requirements"
---

# UX-015 — Pause/Freeze Option for Live Data Streams

**Category:** Dashboard Design · Live Data
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  Live Operations Monitor                                                                         ║
║  ┌─────────────────────────────────────────────────────────────────────────────────────────┐    ║
║  │  ● LIVE  [⏸ Pause]   Last update: 2s ago                                           [1]  │   ║
║  └─────────────────────────────────────────────────────────────────────────────────────────┘    ║
║  ···values updating in real-time···                                                              ║
║                                                                                                  ║
║  ────── PAUSED STATE ──────────────────────────────────────────────────────────────────────     ║
║  ┌─────────────────────────────────────────────────────────────────────────────────────────┐    ║
║  │  ⏸ PAUSED  [▶ Resume]   Frozen at: Mar 1, 2026 · 14:32:08 PST                    [2]  │   ║
║  └─────────────────────────────────────────────────────────────────────────────────────────┘    ║
║  ···values frozen for analysis···                                                                ║
║                                                                                                  ║
║  ┌─ Auto-resume warning (at 4:45 remaining) ─────────────────────────────────────────────┐ [3] ║
║  │  ⚠ Dashboard will resume live in 5 min. [Keep Paused]  [Resume Now]                   │     ║
║  └────────────────────────────────────────────────────────────────────────────────────────┘     ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Live state — pulsing ● indicator + timestamp; Pause button in toolbar
[2] Paused state — amber badge replaces live indicator; frozen timestamp shown prominently
[3] Auto-resume warning — toast before resuming; user can cancel or confirm
```

---

## Context

Dashboards with real-time or near-real-time data updates where users need to analyze a specific moment. Relevant for operational monitoring dashboards, trading interfaces, system health monitors, and any context where data changes faster than users can read it.

## What & Why

Live dashboards that update constantly prevent users from reading the data — values change before analysis is complete. A pause/freeze control lets users freeze the view at a moment of interest, analyze it, then resume. Without this, users resort to screenshots — a signal that the product is fighting its own purpose.

The core tension in live dashboards: freshness is valuable, but constant change is disorienting. Pause/freeze resolves this by giving users control over when they receive updates. The design signal that this is needed: users are taking screenshots of the dashboard to analyze it elsewhere.

## How to Implement

1. Add a visible "Pause / Live" toggle to the dashboard toolbar — it should be immediately findable without hunting; this is a primary control for live dashboard users.
2. When paused, show the timestamp of the frozen state prominently — users need to know what moment they're analyzing, not just that they're paused.
3. Indicate paused state with a visual badge (e.g., amber "Paused" pill) so users don't mistake stale data for live — paused state must be unmissable.
4. Auto-resume after a configurable timeout (default: 5 minutes) with a warning toast before resuming — prevent indefinitely stale views while giving users time to complete their analysis.
5. Don't pause background data collection — only the display layer; ensure the resume returns to current data, not the point where the pause began.

## Sources

- Nielsen Norman Group — Visibility of System Status (nngroup.com)
- Stephen Few — Information Dashboard Design
