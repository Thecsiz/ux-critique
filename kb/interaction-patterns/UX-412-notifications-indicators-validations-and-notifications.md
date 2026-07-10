---
id: UX-412
title: Notifications — Indicators, Validations, and Notifications Taxonomy
category: Interaction Patterns
subcategory: State & Feedback
tags: [enterprise, categorization, feedback, validation]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard interaction convention — users expect this behavior in all interactive interfaces"
---

# UX-412 — Notifications — Indicators, Validations, and Notifications Taxonomy

**Category:** Interaction Patterns · Notifications
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Indicator (status, persistent):
  ● 3 unread messages  [status badge]

Validation (form, inline):
  Email: [invalid@]
  ⚠ Enter a valid email address

Notification (event, ephemeral):
  ┌─────────────────────────────┐
  │ ✓ Invoice saved             │ → auto-dismiss 3s
  └─────────────────────────────┘

Alert (critical, blocking):
  ┌─────────────────────────────┐
  │ ⚠ Payment method expired   │ → requires action
  │ [Update Payment Method]     │
  └─────────────────────────────┘
```

---

## Context

"Notification" is used loosely to mean many different types of feedback. NNGroup's taxonomy distinguishes four types that require different design treatments: indicators, validations, notifications, and confirmations. Conflating them leads to wrong patterns for the context.

## What & Why

**Indicators**: persistent status signals. Badge counts, progress bars, status dots. Don't disappear; represent ongoing state.

**Validations**: feedback tied to user input. Appear inline near the field. Real-time (on blur or submit). Guide correction.

**Notifications (toasts)**: ephemeral system messages for completed actions or events. Auto-dismiss after 3–5 seconds. Success, info, warning, error variants.

**Alerts**: persistent, high-priority messages requiring attention or action. Don't auto-dismiss. Appear at the top of the page or as a blocking modal.

Getting the type right matters because:
- Using a modal for a simple success confirmation is disproportionate
- Using a toast for a critical error that requires action gets missed

## How to Implement

1. **Indicators** — place near the item they describe; use count badges, colored dots, progress bars. Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.
2. **Validations** — inline, below or beside the relevant field; use on blur (not on every keystroke). Apply this consistently across all instances in the interface to build user expectations.
3. **Toasts** — top-right (desktop) or bottom-center (mobile); auto-dismiss 3–5 seconds; include undo for destructive toasts. Test across at least 3 viewport widths: 375px (mobile), 768px (tablet), and 1440px (desktop).
4. **Alerts** — below the nav bar, full width or near the top; require explicit dismissal. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
5. **Color semantics** — green=success, yellow=warning, red=error, blue=info. Never use color alone — include icon and text. Violations of this rule should be flagged in design reviews as high-priority issues.

## Sources

- Nielsen Norman Group — Indicators, Validations, and Notifications (nngroup.com)
- Google Material Design — Snackbars, Alerts, Banners (m3.material.io)
