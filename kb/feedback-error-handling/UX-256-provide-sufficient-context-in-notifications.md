---
id: UX-256
title: Provide Sufficient Context in Notifications
category: Feedback & Error Handling
subcategory: Notification Design
tags: [enterprise, progressive-disclosure, affordance, simplicity]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Notification design applies to any product that communicates status, updates, or alerts to users"
---

# UX-256 — Provide Sufficient Context in Notifications

**Category:** Feedback & Error Handling · Notification Design
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
POOR — Context-free notifications:
┌─────────────────────────────────────┐
│  🔔 You have a new message           │
│  🔔 Your report is ready            │
│  🔔 Action required                 │
└─────────────────────────────────────┘

BETTER — Contextual notifications:
┌─────────────────────────────────────┐
│  🔔 Sarah left a comment on          │
│     "Q4 Budget Report"              │
│     "Looks great! One question..."  │
│                                     │
│  🔔 March Export is ready           │
│     transactions_2026-03.csv · 2MB  │
│     [Download]                      │
│                                     │
│  🔔 Payment of $149 failed          │
│     Card ending 4242 was declined   │
│     [Update Payment Method]         │
└─────────────────────────────────────┘

NOTIFICATION ANATOMY:
  [Icon/Avatar] [Actor] [Action] [Object]
                [Preview text — optional]
                [Timestamp] [CTA — optional]
```

---

## Context

Notifications are communication. Like any communication, they need sufficient context for the recipient to understand what happened and decide what to do. Vague notifications ("You have a new message") require the user to click through just to learn what the notification was about — forcing an interrupt for zero information gain.

## What & Why

Contextual notifications reduce unnecessary app opens, respect the user's attention, and make the notification stream actionable from the notification itself. Users can triage at a glance: "Sarah's comment on the budget report — I'll respond later" vs. "Unknown message — I have to open the app."

The formula: **Who did what to what, with a preview and an optional action.**

Key information to include:
- **Actor** — Who triggered the notification (person, system, automation)
- **Action** — What happened (commented, uploaded, failed, completed)
- **Object** — What it happened to (document name, payment amount, file)
- **Preview** — First line of a message, key detail
- **Timestamp** — When it happened

## How to Implement

1. **Name the actor** — "Sarah commented…" not "New comment." Use first name for people, descriptive name for systems.
2. **Name the object** — "Q4 Budget Report" not "your document." Specificity enables memory and prioritization.
3. **Include a preview** — For messages and comments, include the first 50–100 characters.
4. **Add a CTA when actionable** — "Reply," "Download," "Update Payment Method" — surface the action directly in the notification.
5. **Limit length** — Mobile push notifications truncate. Front-load the most important information. Lead with the action/object, not "You have a new…"
6. **Don't over-personalize empty notifications** — Avoid sending low-context notifications just to re-engage users. If there's nothing to say, don't send it.

## Sources

- Nielsen Norman Group — "Mobile Push Notifications: Prioritized Delivery" (nngroup.com)
- Nielsen Norman Group — "Notification Center Design" (nngroup.com)
