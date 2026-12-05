---
id: UX-005
title: Dashboard Customization and Personalization
category: Dashboard Design
subcategory: Personalization
tags: [customization, permissions, configuration]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Personalization patterns apply to products where user preferences improve relevance and satisfaction"
related:
  - id: UX-209
    type: complements
---

# UX-005 — Dashboard Customization and Personalization

**Category:** Dashboard Design · Personalization
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║  My Dashboard                                            [+ Add Widget]  [⚙ Customize]  [↺ Reset]║
║                                                                                                  ║
║  ┌─── Customize Layout ───────────────────────────────────────────────────────────────────┐     ║
║  │                                                                                         │     ║
║  │  ☑ Revenue KPIs       ☑ Trend Chart        ☑ Top Customers      ☐ Regional Map         │     ║
║  │  ☑ Conversion Funnel  ☐ Activity Feed      ☑ Recent Orders      ☐ Team Leaderboard     │     ║
║  │                                                                                         │     ║
║  │  Drag to reorder: [Revenue KPIs ⣿] [Trend Chart ⣿] [Conversion ⣿]                     │     ║
║  │                                                                                         │     ║
║  │                                          [Cancel]  [Save as Default]  [Apply]           │     ║
║  └─────────────────────────────────────────────────────────────────────────────────────────┘     ║
║                                                                                                  ║
║  Viewing as: [My View ▼]  ← Admin can create/share role-based views                            ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] Widget checklist — show/hide via checkbox; drag handle (⣿) for reorder; no custom widget creation
[2] Save/Reset — save to profile (not browser); reset returns to role default with confirmation
[3] Role views — admin creates base views; users customize within them
```

---

## Context

Multi-role dashboards where different users need different views of the same underlying data. Common in enterprise SaaS products where a single dashboard serves executives, managers, and individual contributors with different information needs.

## What & Why

No single dashboard layout serves all users equally. A financial analyst needs different defaults than an ops manager. Customization shifts cognitive ownership to the user — they feel the dashboard is theirs, increasing engagement and return frequency. Over-customization creates maintenance burden; the key is meaningful customization within guardrails.

The goal is not infinite flexibility — it's the right amount of flexibility. Users should be able to configure what they see and how it's arranged, but not have to build widgets from scratch. The design system handles the "how it looks"; users handle the "what and where."

## How to Implement

1. Identify the 2–3 most common role-based configurations first — cover those as system defaults before exposing customization.
2. Allow widget add/remove and layout reordering, not custom widget creation — this keeps the system maintainable while giving users meaningful control.
3. Persist configurations to the user's profile, not the browser — configurations must survive clearing cache, switching devices, or logging in elsewhere.
4. Provide a "Reset to default" that's accessible but requires confirmation — make it easy to find, but protect against accidental resets.
5. For enterprise: allow admins to create role-based default views that users can further customize — gives organizations a baseline without locking individuals out of personalization.

## Sources

- Nielsen Norman Group — Personalization (nngroup.com)
- Nielsen Norman Group — Enterprise UX (nngroup.com)
