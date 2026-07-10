---
id: UX-126
title: People Can't Multitask — Minimize Interruptions
category: Cognitive Psychology
subcategory: Attention & Perception
tags: [cognitive-load, focus-management, enterprise]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Perceptual attention limits govern what users notice on every screen they encounter"
related:
  - id: UX-082
    type: complements
---

# UX-126 — People Can't Multitask — Minimize Interruptions

**Category:** Cognitive Psychology · Attention & Perception
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT — Interruptions during active task flow
┌──────────────────────────────────────────────────────────────┐
│  [Editing document: Q4 Report...]               [📝 92% full]│
│  ────────────────────────────────────────────────────────── │
│  The quarterly results show...                               │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ 🔔 New message from Sarah Chen in #general            │  │[1]
│  │ 🔔 Your subscription renews in 3 days                 │  │[1]
│  │ 🔔 New comment on "Q3 Report"                         │  │[1]
│  └────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
[1] Interruptions during deep work — recovery cost: 23 minutes each

✓ CORRECT — Interruptions batched and deferred
┌──────────────────────────────────────────────────────────────┐
│  [Editing document: Q4 Report...]            [🔔 3] [Focus]  │
│  ──────────────────────────────────────────────────────────  │
│  The quarterly results show...                               │
│                         ↑ Batched badge: visible but non-intrusive │
└──────────────────────────────────────────────────────────────┘
```

---

## Context
Apply when designing notification systems, collaboration features, background processes, and any product used during deep-work tasks. Critical for productivity tools, writing/coding environments, creative tools, and enterprise software where sustained attention is required.

## What & Why
The myth of multitasking has been thoroughly debunked. The human brain cannot perform two cognitively demanding tasks simultaneously — it rapidly switches between them, paying a **switch cost** each time. Rubinstein, Meyer & Evans (2001) demonstrated that task-switching reduces efficiency by up to 40%.

More critically for UX: Gloria Mark's research at UC Irvine (2005) found that it takes an average of **23 minutes and 15 seconds** to return to a task after an interruption. Even brief interruptions (the appearance of a notification badge) create resumption lag. A product that triggers 5 non-urgent interruptions per hour is consuming over an hour of productive time daily.

The physiological mechanism: task-relevant context (what was being worked on, where attention was, what was planned next) is held in working memory. Interruptions displace this context. After the interruption is handled, the working memory must reconstruct the task context from scratch — the 23-minute recovery.

Three interruption categories exist:
1. **Breaking** — takes the user out of the current task (modal dialogs, permission prompts, full-screen takeovers)
2. **Startling** — draws attention without demanding action (animated notifications, badges, sounds)
3. **Invisible** — background processes that accumulate without signaling until convenient

The design principle: default to invisible/deferred, allow users to opt into startling, minimize breaking to critical-only.

## How to Implement
1. **Categorize your product's notifications by urgency.** Only system-critical alerts (security breach, data loss) warrant breaking interruptions. Everything else can be deferred.
2. **Batch non-urgent notifications.** Collect and deliver on user-controlled schedules or at natural task transition points.
3. **Add a "Focus Mode" or "Do Not Disturb" toggle.** Let users signal when they need uninterrupted time. Honor it completely.
4. **Use badge counts instead of pop-ups for social activity.** A number badge communicates "things happened" without displacing working memory.
5. **Position asynchronous notifications in the periphery.** Bottom of screen, not center. Users can process peripheral signals without losing focal attention.
6. **Audit your notification triggers.** For each notification type, ask: "Does the user benefit from knowing this *right now* or *soon*?" Default to "soon."

## Sources
- Rubinstein, J.S., Meyer, D.E. & Evans, J.E. — "Executive Control of Cognitive Processes in Task Switching," *Journal of Experimental Psychology* 27(4), 2001
- Mark, G., Gudith, D. & Klocke, U. — "The Cost of Interrupted Work," *CHI Conference Proceedings*, 2008
- Kahneman, D. — *Thinking, Fast and Slow* (2011), Farrar, Straus and Giroux
- Nielsen Norman Group — "Notifications" (nngroup.com)
- Apple Human Interface Guidelines — "Notifications" (developer.apple.com/design)
