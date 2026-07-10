---
id: UX-249
title: Error Severity Categorization — Match Presentation to Impact
category: Feedback & Error Handling
subcategory: Error Messaging
tags: [error-recovery, categorization, feedback, visual-hierarchy]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Applies to most products where user actions can fail or produce ambiguous outcomes"
related:
  - id: UX-248
    type: complements
---

# UX-249 — Error Severity Categorization — Match Presentation to Impact

**Category:** Feedback & Error Handling · Error Messaging
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
SEVERITY LEVELS & PRESENTATION:

INFO (blue):
┌─────────────────────────────────────┐
│ ℹ  Your session will expire in 5    │
│    minutes. Save your work.         │
└─────────────────────────────────────┘
  → Non-blocking, dismissible, informational

WARNING (yellow/amber):
┌─────────────────────────────────────┐
│ ⚠  You have unsaved changes. If     │
│    you leave, they'll be lost.      │
└─────────────────────────────────────┘
  → Attention-required, action available

ERROR (red):
┌─────────────────────────────────────┐
│ ✕  Payment failed. Check your card  │
│    details and try again.           │
└─────────────────────────────────────┘
  → Blocking, requires resolution

CRITICAL (red, modal):
┌──────────────────────────────────────┐
│  ⛔  Account Suspended               │
│                                      │
│  Your account has been suspended     │
│  due to a billing issue. No data     │
│  has been lost.                      │
│                                      │
│  [Resolve Billing →]                 │
└──────────────────────────────────────┘
  → Full interrupt, cannot proceed
```

---

## Context

Not all errors are equal. A warning that a session is about to expire is fundamentally different from a payment failure, which is different from an account suspension. Treating all feedback with the same visual weight trains users to ignore it — or causes unnecessary alarm.

## What & Why

Severity categorization ensures the visual weight of feedback matches the actual impact on the user. Overusing red alerts causes alert fatigue. Using blue informational styling for a critical blocking error causes users to miss it. Proper severity mapping creates a calibrated trust system: users learn to read the signal.

Common severity tiers:
- **Info** — Informational, non-blocking, no immediate action required
- **Warning** — Something might go wrong, or mild action is advisable
- **Error** — Something failed, user action required to continue
- **Critical** — Blocking failure, system integrity at risk, or irreversible consequence imminent

## How to Implement

1. **Define severity tiers** — Establish 3–4 levels in your design system with defined colors, icons, and presentation patterns.
2. **Match visual weight to impact** — Info = banner/toast. Warning = banner or inline. Error = inline or blocking banner. Critical = modal or full page.
3. **Use icons + color** — Never rely on color alone (accessibility). Pair red with an X icon, yellow with a ⚠ icon, blue with an ℹ icon.
4. **Blocking vs. non-blocking** — Errors that prevent progress should visually block (modals, banners with required actions). Warnings should not block.
5. **Dismissibility** — Info and warnings should be dismissible. Errors may be dismissible if not blocking. Critical errors should require explicit resolution.
6. **Audit existing messages** — Review your product for severity mismatches. "Toasted" errors that should be modals, critical warnings styled as info, etc.

## Sources

- Nielsen Norman Group — "Indicators, Validations, and Notifications: Pick the Correct Communication Option" (nngroup.com)
- Nielsen Norman Group — "Severity Ratings for Usability Problems" (nngroup.com)
