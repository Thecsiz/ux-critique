---
id: UX-259
title: Unified Notification and Feedback System
category: Feedback & Error Handling
subcategory: Notification Design
tags: [design-systems, enterprise, feedback, consistency]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Notification design applies to any product that communicates status, updates, or alerts to users"
---

# UX-259 — Unified Notification and Feedback System

**Category:** Feedback & Error Handling · Notification Design
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
FEEDBACK SYSTEM TAXONOMY:
┌─────────────────────────────────────────────────┐
│  TYPE        TRIGGER       CHANNEL    PERSIST    │
│  ─────────────────────────────────────────────  │
│  Toast       User action   Bottom     2–5s       │
│  Banner      System event  Top/inline Until act. │
│  Modal       Critical      Center     Until act. │
│  Inline      Field state   Adjacent   Until fix  │
│  Badge       Count change  Icon/nav   Until read │
│  Push notif. Any (async)   OS system  Until act. │
└─────────────────────────────────────────────────┘

DECISION TREE:
  Is it blocking?
    Yes → Modal (critical) or Banner (non-critical)
    No  → Is it time-sensitive?
            Yes → Toast (3–5s) or Push notification
            No  → Badge / Notification center

COMPONENT LIBRARY:
  ┌────────────────┐ ┌─────────────────┐
  │  <Toast />     │ │  <Banner />      │
  │  variant:      │ │  variant:        │
  │   success      │ │   info           │
  │   error        │ │   warning        │
  │   warning      │ │   error          │
  │   info         │ │  dismissible     │
  └────────────────┘ └─────────────────┘
```

---

## Context

Products without a unified notification and feedback system accumulate inconsistency over time: one feature uses red toasts, another uses yellow banners, a third rolls its own alert component. Users encounter an incoherent feedback language. Design systems that define a canonical set of feedback components eliminate this entropy.

## What & Why

A unified system provides:
- **Consistency** — Users learn one feedback language across the entire product
- **Developer velocity** — Engineers reach for standard components rather than building custom
- **Correctness** — Standard components enforce proper severity mapping and accessibility
- **Auditability** — Easier to audit and improve feedback across the product

A unified system defines: which component to use for which situation, visual design for each severity level, accessibility requirements (ARIA roles, focus management), and animation/timing standards.

## How to Implement

1. **Define component types** — Toast, Banner, Modal, Inline error, Badge, Push notification. Each has a specific use case.
2. **Define severity x type matrix** — Which component handles which severity? (e.g., errors can be inline or modal; toasts handle success and info)
3. **Build as shared components** — One toast component with `variant` prop, not multiple custom alert divs.
4. **ARIA roles** — `role="alert"` for critical errors (live region, immediate announcement). `role="status"` for success/info (polite announcement).
5. **Single toast queue** — A global toast manager that queues and stacks toasts prevents overflow.
6. **Document in design system** — Component specs, usage guidelines, and do/don't examples. Unstated conventions drift into inconsistency.
7. **Accessibility** — All feedback must be announced to screen readers. Focus management for modals. Color-independent visual differentiation.

## Sources

- Nielsen Norman Group — "Indicators, Validations, and Notifications: Pick the Correct Communication Option" (nngroup.com)
- Nielsen Norman Group — "Design Systems 101" (nngroup.com)
