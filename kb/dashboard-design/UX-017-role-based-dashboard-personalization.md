---
id: UX-017
title: Role-Based Dashboard Personalization
category: Dashboard Design
subcategory: Personalization
tags: [permissions, customization, defaults, enterprise]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Personalization patterns apply to products where user preferences improve relevance and satisfaction"
related:
  - id: UX-238
    type: deepens
---

# UX-017 — Role-Based Dashboard Personalization

**Category:** Dashboard Design · Personalization
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                  ║
║  CFO VIEW                            REGIONAL MANAGER VIEW          OPS ANALYST VIEW            ║
║  ──────────────────                  ────────────────────────       ──────────────────           ║
║  ┌──────┐ ┌──────┐                   ┌──────┐ ┌──────┐             ┌──────────────────┐         ║
║  │ Rev  │ │ EBIT │                   │Sales │ │ Quota│             │ System Uptime    │         ║
║  │ ↑8%  │ │ ↑3%  │                   │ ↑12% │ │ 94%  │             │  99.7%           │         ║
║  └──────┘ └──────┘                   └──────┘ └──────┘             └──────────────────┘         ║
║  Budget vs Actuals                   Team Leaderboard               Error Rate Trend             ║
║  Cash Flow Forecast                  Pipeline by Stage              P95 Latency                  ║
║                                                                                                  ║
║  ────────────────────────────────────────────────────────────────────────────────────────        ║
║  Viewing as: [CFO ▼]          [Customize my view]          [Reset to role default]              ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Role-based defaults — different widget sets per role; configured by admin
[2] User override — users can customize within their role defaults; reset always available
[3] Admin controls — certain widgets can be locked (non-removable) for compliance
```

---

## Context

Multi-tenant or multi-role products where the same data needs to be surfaced differently for different job functions. Common in enterprise SaaS, internal analytics tools, and any product serving diverse organizational roles.

## What & Why

A CFO and a regional sales manager looking at the same revenue data need entirely different contexts, granularity, and actions. Role-based defaults reduce configuration burden on individual users while ensuring the first experience is relevant. This is distinct from user customization — it's system-level personalization based on role identity.

The first-run experience is critical: a new user who opens a dashboard and sees irrelevant data has a high probability of disengaging. Role-based defaults ensure that every user, on their first login, sees data matched to their actual job function — without requiring them to configure anything.

## How to Implement

1. Define 3–5 primary roles during discovery — don't try to cover every edge case; cover the roles that represent 80%+ of users.
2. Map each role to their top 3 questions: "What do they need to know each morning?" — this determines the default widget set.
3. Configure default widget sets, date ranges, and filters per role — all three must be role-appropriate, not just the widgets.
4. Allow users to modify their role-based default without losing the ability to reset to it — personalization should not permanently overwrite the role baseline.
5. In enterprise: allow admins to lock certain widgets as non-removable for compliance requirements — some content must always be visible regardless of user preference.

## Sources

- Nielsen Norman Group — Enterprise UX (nngroup.com)
- Don Norman — The Design of Everyday Things
