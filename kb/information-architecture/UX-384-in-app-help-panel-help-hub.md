---
id: UX-384
title: In-App Help Panel (Help Hub)
category: Information Architecture
subcategory: Contextual Help
tags: [enterprise, desktop]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Contextual help patterns apply to any product with features that need explanation in-flow"
related:
  - id: UX-442
    type: implements
---

# UX-384 — In-App Help Panel (Help Hub)

**Category:** Information Architecture · Contextual Help
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌───────────────────────────────┬─────────────────────┐
│  [App content]                │ Help                ✕│
│                               ├─────────────────────┤
│                               │ 🔍 Search help...   │
│                               ├─────────────────────┤
│                               │ 📄 Getting started  │
│                               │ 📄 How to import    │
│                               │ 📄 Permissions      │
│                               ├─────────────────────┤
│                               │ 📬 Contact support  │
│                               │ 💬 Chat with us     │
└───────────────────────────────┴─────────────────────┘
[1] Panel overlays content — does not navigate away
```

---

## Context

Users who need help mid-task face a dilemma: opening a new tab for documentation interrupts focus and loses context. An in-app help panel solves this by surfacing documentation, search, and support options without leaving the current page.

## What & Why

The Help Hub is a persistent, accessible help layer built into the product shell. It combines:
- **Contextual help articles** (pre-filtered by current page — see UX-379)
- **Full search** across all documentation
- **Support escalation paths** (chat, email, tickets)
- **Onboarding resources** for new users

Key benefits:
- Reduces context-switching
- Reduces support ticket volume
- Increases self-service resolution rates
- Can be used as an onboarding channel for new feature announcements

## How to Implement

1. **Trigger** — persistent "?" button in app header or bottom-right corner. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
2. **Implement as a slide-over panel** — (not a modal) — content remains visible and interactive. Apply this consistently across all instances in the interface to build user expectations.
3. **Default state** — pre-load 3–5 articles for the current page context. Document the rationale for the default so future designers understand the decision.
4. **Search** — include full-text search across all help content. Test labels with 5 representative users — if any misinterpret the meaning, revise.
5. **Support escalation** — "Contact support" link, live chat trigger, or ticket form. Apply this consistently across all instances in the interface to build user expectations.
6. **Track searches with no results** — this reveals documentation gaps.
7. **Integrate with tools like Intercom, Zendesk, or HelpScout** — for managed article delivery. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Contextual Help (nngroup.com)
- Nielsen Norman Group — Help and Documentation Heuristic (nngroup.com)
