---
id: UX-440
title: First-Run Experience and Pre-Populated Samples
category: Onboarding & Empty States
subcategory: Onboarding Strategy
tags: [onboarding, empty-state, activation]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Onboarding strategy applies to any product where activation rate is a key growth metric"
---

# UX-440 — First-Run Experience and Pre-Populated Samples

**Category:** Onboarding & Empty States · First-Run Experience
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
New user, first login:
  ┌────────────────────────────────────────────────┐
  │  Welcome to Acme Reports                        │
  │  We've added sample data to help you explore.  │
  │  ─────────────────────────────────────────────  │
  │  📊 Sample Report: Q3 Revenue Analysis          │ ← [1] Pre-populated
  │  📊 Sample Report: Team Performance             │
  │  ─────────────────────────────────────────────  │
  │  [Explore Sample Data]   [Start with My Data]  │ ← [2] Choice
  └────────────────────────────────────────────────┘
[1] Real-looking data demonstrates capability
[2] User can choose exploration or direct import
```

---

## Context

A completely blank interface gives new users no context for what the product does or how to use it. Pre-populated sample data lets users experience the product in a working state before they've invested effort in setting it up — dramatically accelerating time-to-value.

## What & Why

Pre-populated samples solve the **cold-start problem**: users need to understand the product before they can effectively use it, but the product is only useful once populated with data.

Sample data should:
- **Look realistic** (not "Lorem Ipsum" but "Q3 Revenue Analysis — Acme Corp")
- **Showcase the product's best capabilities** — the most impressive views and features
- **Be clearly labeled as sample data** to avoid confusion with real data
- **Be removable**: easy one-click "Remove sample data" once user is ready

## How to Implement

1. **Create high-quality sample data showcasing the product's best features** — use realistic names, dates, and values ("Q3 Revenue Analysis — Acme Corp" not "Test Report 1"). Include 10-20 sample records — enough to demonstrate filtering, sorting, and detail views without overwhelming. Populate the most impressive views: dashboards with charts, reports with real-looking metrics, workflows with multiple stages.
2. **Label sample data clearly and consistently** — add a visible "Sample" badge (colored tag or icon) on every sample record. Display a persistent banner at the top of the view: "You're viewing sample data. [Remove samples] [Import your data]." Use a distinct background tint (light yellow or blue) so sample records are never confused with real data.
3. **Offer a clear choice at first login** — present two paths: "Explore with sample data" vs. "Start fresh with your own data." Default to sample data for products with complex features that need demonstration. For simple products (task lists, note-taking), starting fresh may be better since the product value is self-evident.
4. **Pair sample data with an optional guided tour** — sample data provides the content for a walkthrough to reference: "This dashboard shows your team's performance. Click any metric to drill down." Without sample data, tours point at empty screens, which is meaningless. Keep the tour to 3-5 steps maximum.
5. **Make removal effortless** — provide a one-click "Remove all sample data" button accessible from the settings or the sample banner. Alternatively, auto-remove sample records once the user creates their first 3-5 real records. Never let sample data persist alongside real data without clear visual distinction.
6. **Segment sample data by user role** — a finance user should see sample invoices and expense reports; a developer should see sample API keys and deployment logs; a marketer should see sample campaigns and audience segments. If role information is available at signup, pre-select the appropriate sample dataset.

## Sources

- Nielsen Norman Group — Onboarding UX (nngroup.com)
- Nielsen Norman Group — Empty States (nngroup.com)
