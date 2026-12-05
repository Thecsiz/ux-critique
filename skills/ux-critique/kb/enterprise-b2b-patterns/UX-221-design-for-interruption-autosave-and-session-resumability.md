---
id: UX-221
title: Design for Interruption — Autosave and Session Resumability
category: Enterprise & B2B Patterns
subcategory: Data & Export
tags: [forms, navigation, cognitive-load, graceful-degradation]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Enterprise-critical pattern — required for any B2B product handling roles, data, or compliance"
---

# UX-221 — Design for Interruption — Autosave and Session Resumability

**Category:** Enterprise & B2B Patterns · Data Integrity
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
AUTOSAVE STATUS INDICATORS
┌───────────────────────────────────────────────────────────────────┐
│  Edit Record: Acme Corp                    [Saved 2 min ago ✓]   │
│                                                                   │
│  ─── while typing ───────────────────────── [Saving...    ◌]    │
│  ─── after conflict ─────────────────────── [Conflict! ↻ Reload]│
└───────────────────────────────────────────────────────────────────┘

SESSION RESUME BANNER (on return to interrupted workflow)
┌───────────────────────────────────────────────────────────────────┐
│ 💾 You have unsaved progress on "New Proposal" from 2 days ago.  │
│    [Continue editing →]              [Discard draft]              │
└───────────────────────────────────────────────────────────────────┘
```

---

## Context
Enterprise applications with forms, multi-step workflows, or any data entry that takes significant user effort. Knowledge workers are constantly interrupted — meetings, calls, urgent messages. Their tools must survive interruptions without data loss.

## What & Why
Enterprise users are not completing forms in a single uninterrupted session. They receive calls mid-form, get pulled into meetings, switch applications, or simply need to look up information before continuing. An application that doesn't save progress until the user explicitly saves is actively hostile to real-world work patterns.

Autosave is the expectation set by Google Docs (which made "Saving..." a universal idiom), Notion, Figma, and all modern productivity tools. Any enterprise product that still shows a "Save" button as the only persistence mechanism feels outdated and unsafe.

The autosave design requirements:
- **Save on idle**: trigger save after 1–3 seconds of no user input
- **Save on navigation away**: capture any unsaved state before the user leaves the page
- **Save on window close/blur**: beforeunload event as a last resort
- **Show status**: "Saved just now" / "Saving..." / "Last saved 2 min ago" — users need visible confirmation
- **Handle conflicts**: if another user has edited the same record, surface the conflict clearly (don't silently overwrite)

Session resumability complements autosave: if a user closes the browser mid-workflow and returns later, the system should offer to continue where they left off. This requires storing draft/in-progress state server-side (not just localStorage, which is cleared in private browsing).

## How to Implement
1. **Implement autosave** — debounced save triggered 2 seconds after last keystroke on any field. Store per user account so configurations survive across sessions, devices, and browser clears.
2. **Show autosave status in the record header** — "Saved 2 min ago" / "Saving..." / "Save failed — retry". Store per user account so configurations survive across sessions, devices, and browser clears.
3. **Save on navigation** — use `beforeunload` event and `visibilitychange` to capture final state. Store per user account so configurations survive across sessions, devices, and browser clears.
4. **Implement draft storage for multi-step workflows** — server-side draft record linked to user+workflow. Show a progress indicator with step names so users know their position and remaining effort.
5. **On return to in-progress workflow** — detect incomplete draft, surface resume banner. Show a progress indicator with step names so users know their position and remaining effort.
6. **Conflict detection** — compare server timestamp before saving — if newer version exists, surface conflict UI. Detect user locale automatically from browser settings and allow manual override in account preferences.
7. **Version history** — let users see previous autosaved versions (enterprise tier). Store per user account so configurations survive across sessions, devices, and browser clears.

## Sources
- Nielsen Norman Group: Autosave in UX — nngroup.com/articles/autosave
- Google Docs: Autosave pattern (reference implementation)
- Atlassian Design System: Forms and data entry — atlassian.design
