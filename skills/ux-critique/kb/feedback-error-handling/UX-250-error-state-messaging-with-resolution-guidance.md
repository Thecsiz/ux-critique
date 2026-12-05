---
id: UX-250
title: Error State Messaging with Resolution Guidance
category: Feedback & Error Handling
subcategory: Error Messaging
tags: [error-messages, error-recovery, empty-state]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Clear error messages are required whenever user actions can fail — applies to every interactive product"
related:
  - id: UX-248
    type: complements
---

# UX-250 — Error State Messaging with Resolution Guidance

**Category:** Feedback & Error Handling · Error Messaging
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
ERROR STATE — CONTENT AREA (e.g., data load failure):
┌─────────────────────────────────────────┐
│                                         │
│            ⚠️  (icon, 48px)              │
│                                         │
│      Couldn't load your reports         │
│                                         │
│  There was a problem connecting to      │
│  our servers. Your data is safe.        │
│                                         │
│         [Try Again]  [View Cache]       │
│                                         │
│     Still seeing this? → Get help       │
└─────────────────────────────────────────┘

ERROR STATE ANATOMY:
  1. Icon (visual context, not just ✕)
  2. Headline (what happened, plain language)
  3. Body (why it happened, reassurance)
  4. Primary CTA (resolution action)
  5. Secondary CTA (escape hatch)
  6. Escalation link (optional, for persistent errors)
```

---

## Context

Error states occupy entire content regions — a failed data load, a broken integration, an empty result from a failed query. These states need more than a terse message. They need the full anatomy of a well-designed failure state: acknowledgment, explanation, reassurance, and a clear path forward.

## What & Why

Users encountering an error state in a content area are in a state of loss: they came to do something and can't. The messaging must do three jobs simultaneously: explain what happened, reduce anxiety (especially about data safety), and provide concrete next steps.

Resolution guidance is the most commonly omitted element. Teams write "Couldn't load data" but skip the CTA. Without an action, the user has only one option: leave. With a "Try Again" button, the user can resolve it themselves. With a support link, they have an escalation path.

## How to Implement

1. **Use full error state components** — Don't just swap in an error message where content should be. Design a full state: icon, headline, body, CTA(s).
2. **Headline = what happened** — Keep it to one plain-language sentence: "Couldn't load your reports," "Connection timed out."
3. **Body = why + reassurance** — Briefly explain the cause and, where relevant, reassure the user their data is safe.
4. **Primary CTA = resolution** — "Try Again," "Reconnect," "Reload" — the most likely path to resolution.
5. **Secondary CTA = escape hatch** — "Go to Dashboard," "View Cached Data" — an alternative if the primary path fails.
6. **Escalation** — For errors that may recur, include a discreet link to support or the system status page.
7. **Never use "Error" as a headline** — Generic labels add no information.
8. **Design these states in Figma alongside happy path** — If they're not in the design file, they won't get built correctly.

## Sources

- Nielsen Norman Group — "Error Message Guidelines" (nngroup.com)
- Nielsen Norman Group — "Empty State UX Design" (nngroup.com)
