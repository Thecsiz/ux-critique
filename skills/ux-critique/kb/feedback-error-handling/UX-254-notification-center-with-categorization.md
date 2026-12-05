---
id: UX-254
title: Notification Center with Categorization
category: Feedback & Error Handling
subcategory: Notification Design
tags: [enterprise, categorization, feedback, filtering]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Error handling pattern important for complex or high-stakes interaction flows"
---

# UX-254 — Notification Center with Categorization

**Category:** Feedback & Error Handling · Notification Design
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
NOTIFICATION CENTER PANEL:
┌────────────────────────────────────────┐
│  🔔 Notifications            [Mark all read] │
│                                        │
│  [All] [Alerts] [Activity] [System]    │
│  ─────────────────────────────         │
│  ● Account access from new device      │
│    Today, 2:14 PM · Security           │
│                                        │
│  ● Payment failed for Pro plan         │
│    Today, 9:02 AM · Billing            │
│                                        │
│  ○ Sarah commented on your report      │  ← read
│    Yesterday · Activity                │
│                                        │
│  ○ Weekly summary — Mar 1              │
│    Yesterday · Digest                  │
│                                        │
│  [Load older]                          │
└────────────────────────────────────────┘

CATEGORY TABS:
  All | Alerts (2) | Activity (1) | System (0)
       ↑ badge shows unread count per category
```

---

## Context

As products scale and add features, the notification stream grows. Without organization, a notification center becomes an undifferentiated inbox where critical security alerts sit alongside digest summaries. Categorization gives users the ability to triage — checking critical alerts first without having to scan through lower-priority items.

## What & Why

A flat notification list treats all notifications as equally important, which they're not. Categorization:
- Enables users to prioritize by category (e.g., check "Alerts" first)
- Supports filtering for users who receive high notification volume
- Provides a mental model for what kinds of notifications exist
- Allows the product team to enforce visual hierarchy within the list (urgent categories appear first)

This pattern is appropriate for products with diverse notification types (e.g., productivity tools, SaaS platforms, collaboration tools). Simple products with one or two notification types don't need categorization overhead.

## How to Implement

1. **Identify category taxonomy** — Group notifications into 3–5 meaningful categories: Alerts, Activity, System, Digest are common archetypes.
2. **Category tabs or filters** — Provide tab-based filtering at the top of the notification panel. Show unread counts per category.
3. **Visual hierarchy within the list** — Unread = bold/dot indicator. Read = muted. High-priority items may use color or icon differentiation.
4. **Mark as read patterns** — "Mark all read" for the whole list and per-category. Individual read-on-click is the default.
5. **Category-level preferences** — Allow users to disable entire categories (connect to notification preferences, UX-252).
6. **Persistence** — Notification centers should retain history (7–30 days), not just unread items.
7. **Empty states** — Each category needs an empty state: "No alerts" with a checkmark, not a blank panel.

## Sources

- Nielsen Norman Group — "Notification Center Design" (nngroup.com)
- Nielsen Norman Group — "Indicators, Validations, and Notifications" (nngroup.com)
