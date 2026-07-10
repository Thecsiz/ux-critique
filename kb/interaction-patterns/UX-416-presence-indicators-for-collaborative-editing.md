---
id: UX-416
title: Presence Indicators for Collaborative Editing
category: Interaction Patterns
subcategory: Collaboration
tags: [collaboration, feedback]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Interaction pattern relevant for collaborative, real-time, or advanced editing interfaces"
---

# UX-416 — Presence Indicators for Collaborative Editing

**Category:** Interaction Patterns · Collaboration
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
┌──────────────────────────────────────────────────────┐
│  Q3 Budget Report                   [JC] [SR] [+2]   │ ← [1] Avatars
├──────────────────────────────────────────────────────┤
│  Section 1: Overview                                  │
│  ...text...                                           │
│  |cursor here — Sarah R. is editing this section      │ ← [2] Named cursor
├──────────────────────────────────────────────────────┤
│  Section 2: Projections                               │
│  ...text with Jason's cursor visible in blue...       │
└──────────────────────────────────────────────────────┘
[1] Avatar cluster: who is currently viewing/editing
[2] Named cursors with color coding per user
```

---

## Context

When multiple users work on the same document or record simultaneously, they need awareness of each other's presence to avoid conflicts and coordinate. Presence indicators provide this social awareness layer without requiring explicit communication.

## What & Why

Presence indicators serve:
- **Conflict prevention**: knowing someone else is editing Section 2 means you work on Section 3
- **Social awareness**: seeing teammates actively working creates engagement
- **Trust**: real-time indicators confirm that changes are shared

Components of a presence system:
1. **Who is here**: avatar cluster or list of active users
2. **Where they are**: named cursors, section highlights, or "Sarah is editing Section 2"
3. **What they're doing**: viewing vs. actively editing

Complexity: real-time presence requires WebSockets or similar. Only implement if your product genuinely benefits from collaborative awareness (documents, boards, shared records).

## How to Implement

1. **Avatar cluster in header** — show first 3 avatars + "+N more" for all current viewers. Aim for 3-5 items per group — this aligns with working memory capacity limits.
2. **Colored named cursors** — each user gets a unique color; their name appears near their cursor. Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.
3. **Section-level presence** — "Sarah is editing" indicator if field-level cursors are too complex. Apply this consistently across all instances in the interface to build user expectations.
4. **Idle detection** — stop showing presence after 5+ minutes of inactivity. Apply this consistently across all instances in the interface to build user expectations.
5. **Conflict resolution**: if two users edit the same field, use operational transform or "last write wins" with conflict notification.

## Sources

- Nielsen Norman Group — Collaborative UX (nngroup.com)
- Google Material Design — Collaboration Patterns (m3.material.io)
