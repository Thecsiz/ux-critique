---
id: UX-251
title: Graceful Degradation for Network Errors
category: Feedback & Error Handling
subcategory: Error Recovery
tags: [graceful-degradation, performance]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Applies to most products where user actions can fail or produce ambiguous outcomes"
---

# UX-251 — Graceful Degradation for Network Errors

**Category:** Feedback & Error Handling · Error Recovery
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
OFFLINE BANNER (persistent, non-blocking):
┌─────────────────────────────────────────┐
│ 📡 You're offline. Changes will sync    │
│    when you reconnect.          [✕]     │
└─────────────────────────────────────────┘

DEGRADED STATE — READ-ONLY CACHE:
┌─────────────────────────────────────────┐
│  ┌─────────────────────────────────┐    │
│  │  📋 Dashboard (cached 5m ago)   │    │
│  │  ──────────────────────────     │    │
│  │  Revenue: $42,100  ↕ stale      │    │
│  └─────────────────────────────────┘    │
│   [Retry Connection]                    │
└─────────────────────────────────────────┘

OPTIMISTIC UI PATTERN:
  User action → Immediate UI update → Sync to server
  On failure  → Revert + notify user
    ┌────────────────────────────────────┐
    │ ✕ Couldn't save your comment.      │
    │   [Retry]  [Copy text]             │
    └────────────────────────────────────┘
```

---

## Context

Network failures are inevitable. Mobile users lose signal, enterprise users hit proxy issues, API services go down temporarily. The question isn't whether your product will experience network errors — it's how gracefully it handles them when they occur. Graceful degradation means the product continues to function at a reduced capability level rather than failing completely.

## What & Why

A product that displays a blank screen or crashes when connectivity is lost destroys trust and data. Graceful degradation means:

1. **Caching** — Show stale data rather than nothing
2. **Optimistic UI** — Allow actions that queue for later sync
3. **Clear status communication** — Inform users they're offline, not that the product broke
4. **Automatic recovery** — Detect reconnection and sync without requiring a manual refresh

This pattern is especially critical for mobile apps, field-use tools, and productivity software where users depend on the product to work through connection interruptions.

## How to Implement

1. **Detect offline state** — Use `navigator.onLine` (web) or platform network APIs to detect connectivity and update UI state immediately.
2. **Show an offline banner** — Non-blocking, persistent banner communicating offline status. Not a modal.
3. **Cache recent data** — Serve cached data with a staleness indicator ("as of 5 minutes ago"). Stale data is better than no data.
4. **Queue writes** — For actions like form submissions or data edits, queue locally and sync when connected. Show "Will sync when connected."
5. **Optimistic UI with rollback** — For low-latency actions (likes, status changes), update UI immediately and revert on failure with an explanation.
6. **Automatic reconnection** — When connectivity is restored, sync queued actions and refresh data without user intervention. Show a brief "Back online — syncing…" confirmation.
7. **Preserve user work** — Never lose unsaved input during a network failure. Auto-save to local storage.

## Sources

- Nielsen Norman Group — "Designing for Offline" (nngroup.com)
- Nielsen Norman Group — "Progress Indicators Make Users Feel Less Bored" (nngroup.com)
