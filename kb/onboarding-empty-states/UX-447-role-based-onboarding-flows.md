---
id: UX-447
title: Role-Based Onboarding Flows
category: Onboarding & Empty States
subcategory: Onboarding Strategy
tags: [permissions, onboarding, customization, categorization]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Onboarding technique useful for complex products with steep learning curves"
---

# UX-447 — Role-Based Onboarding Flows

**Category:** Onboarding & Empty States · Onboarding Strategy
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
Step 1: Role selection
  ┌────────────────────────────────────────────────┐
  │  What best describes your role?                │
  │                                                │
  │  ┌──────────────┐  ┌──────────────┐            │
  │  │  💼 Finance  │  │  📊 Analyst  │            │
  │  │  Manager     │  │              │            │
  │  └──────────────┘  └──────────────┘            │
  │  ┌──────────────┐  ┌──────────────┐            │
  │  │  👤 HR       │  │  🔧 Admin    │            │
  │  └──────────────┘  └──────────────┘            │
  └────────────────────────────────────────────────┘

Step 2: Role-specific tour & sample data
  Finance Manager → sees invoicing, approvals, budgets
  Analyst → sees reports, dashboards, export tools
```

---

## Context

Enterprise products serve multiple personas with very different primary tasks. A Finance Manager and a Data Analyst use the same product but have different entry points, workflows, and priorities. A single onboarding flow can't be optimal for all of them.

## What & Why

Role-based onboarding:
- Shows the most relevant features for the user's actual job
- Provides role-relevant sample data (an analyst wants sample reports, not sample invoices)
- Routes to the most likely first task for that role
- Reduces time-to-value by eliminating irrelevant onboarding steps

The tradeoff: requires more onboarding content to create and maintain. Only invest when roles have meaningfully different use cases.

## How to Implement

1. **Role selection step**: early in onboarding (step 1 or 2), ask "What's your role?" or "What will you mainly use this for?"
2. **Keep the role question short**: 3–6 options maximum; include "Other" or "Not sure."
3. **Role → path mapping**: each role routes to different sample data, different tutorial steps, and a different default landing page.
4. **Don't over-personalize**: the core product is the same; only the onboarding emphasis differs.
5. **Allow role change**: accessible in profile settings if the initial selection was wrong.
6. **Combine with team-level onboarding**: if an admin sets up the workspace, they can tag roles for all users.

## Sources

- Nielsen Norman Group — Personalized Onboarding (nngroup.com)
- Nielsen Norman Group — User Segmentation in Design (nngroup.com)
