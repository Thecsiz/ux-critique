---
id: UX-238
title: Role-Based Interface Adaptation (RBAC in UI)
category: Enterprise & B2B Patterns
subcategory: Permissions & Access
tags: [permissions, customization, enterprise]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Role-based access control is mandatory for any multi-user or team-based B2B product"
related:
  - id: UX-225
    type: complements
  - id: UX-237
    type: complements
---

# UX-238 — Role-Based Interface Adaptation (RBAC in UI)

**Category:** Enterprise & B2B Patterns · Permissions & Access
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
SAME RECORD — DIFFERENT ROLE VIEWS
MANAGER VIEW:                        VIEWER VIEW:
┌──────────────────────────────┐     ┌──────────────────────────────┐
│ Acme Corp            [Edit]  │     │ Acme Corp                    │
│ Status: Active ▾    [Delete] │     │ Status: Active               │
│ Score:   87         [Assign] │     │ Score:   87                  │
│ ARR:   $45,000               │     │ ARR:     [Hidden]            │
│ Owner: J.Smith ▾             │     │ Owner:   J.Smith             │
│                              │     │                              │
│ [Send email] [Schedule call] │     │ (no action buttons)          │
└──────────────────────────────┘     └──────────────────────────────┘
  full edit + field visibility        read-only, sensitive fields masked
```

---

## Context
Enterprise applications with multiple user roles where the same interface must serve fundamentally different interaction capabilities — some users manage, some execute, some only view.

## What & Why
Role-Based Access Control (RBAC) is a standard security model. The UX layer of RBAC — how the interface adapts to different roles — is often implemented inconsistently: everything is technically visible but some actions fail when attempted, or everything is hidden so aggressively that users can't understand the product.

The correct model: the UI adapts to show users what they can actually do, and only what they can actually do. This has multiple dimensions:

**Action visibility**: Edit, Delete, and Assign buttons only render for roles that can perform those actions (see UX-233)

**Field visibility**: sensitive fields (salary, revenue, health data, personal information) are masked or hidden for roles without data access permission

**Field editability**: a record open for editing shows editable inputs for modifiable fields and read-only text for fields the user can't change — even in "edit mode"

**Workflow steps**: a multi-step approval workflow shows only the steps relevant to the current user's role. An approver sees the approval step; a submitter sees the submission status.

**Navigation**: section-level navigation adapts to role (see UX-232)

The design principle: never show users a disabled button that they'll never be able to use. For permanent capability differences (not a temporary locked state), render the absence of the affordance, not its disabled state. A viewer should not see a grayed-out "Edit" button — they should see no Edit button at all.

## How to Implement
1. **Build a permission service/hook** — `usePermissions(user, resource, action)` returns boolean. Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.
2. **Wrap all role-sensitive UI** — elements in permission checks before rendering. Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.
3. **For field-level** — `can(user, 'read', 'arn_field')` determines whether to show field value or masking. Apply this consistently across all similar interfaces in the application to build predictable user expectations.
4. **For editability** — fields the user can read but not write render as `<span>` not `<input>`, clearly styled as read-only. Provide a single-click "clear all" option alongside individual item deselection for efficiency.
5. **For navigation** — see UX-232. Apply this consistently across all similar interfaces in the application to build predictable user expectations.
6. **Test each role explicitly** — create accounts in each role, walk through all workflows, verify correct adaptation. Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.
7. **Role switcher in development** — a dev-only panel to switch role context without logging out — speeds testing. Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.

## Sources
- Salesforce Lightning Design System: Role-based patterns — lightningdesignsystem.com
- Nielsen Norman Group: User Control — nngroup.com/articles/ten-usability-heuristics
- OWASP: Authorization cheat sheet — cheatsheetseries.owasp.org
