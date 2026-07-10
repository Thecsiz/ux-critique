---
id: UX-237
title: Role Hierarchy and Permission Inheritance
category: Enterprise & B2B Patterns
subcategory: Permissions & Access
tags: [permissions, visual-hierarchy, enterprise]
practicality: 4
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Broadly applicable to B2B products where teams, workflows, or admin controls exist"
related:
  - id: UX-238
    type: complements
---

# UX-237 — Role Hierarchy and Permission Inheritance

**Category:** Enterprise & B2B Patterns · Permissions & Access
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Context
Enterprise B2B products with multiple user roles that need to be managed by non-technical administrators. The role hierarchy determines who can manage whom and what permissions higher roles confer.

## What & Why
Role hierarchies are the standard model for enterprise permission management. Rather than assigning individual permissions to every user, roles are defined with permission sets, and users are assigned roles. Roles are organized hierarchically: higher roles inherit all permissions of lower roles and add additional ones.

A typical hierarchy:
- **Viewer** → read-only access to shared data
- **Member** → create and edit their own records
- **Manager** → create/edit/delete for their team's records
- **Admin** → full organization-level control
- **Owner** → billing, organization settings, can manage Admins

The hierarchy has two important properties:
1. **Inheritance**: Admin can do everything Manager can do, plus more — they don't lose lower-role capabilities
2. **Delegation constraint**: users can only grant permissions up to their own level. A Manager cannot grant Admin access. This prevents privilege escalation.

The UX challenge is making this understandable to non-technical administrators:
- Role names should be meaningful (not "Role 1," "Role 2")
- A comparison table showing what each role can and can't do is essential
- The role assignment UI should prevent illegal operations (can't assign a role higher than your own)
- When a user's role changes, they should receive clear communication about what changed

Salesforce's profile and role system, Google Workspace's admin roles, and Atlassian's site admin/org admin/user roles all implement this pattern.

## How to Implement
1. Define 3–5 roles appropriate for your product — avoid over-granularity
2. Document permissions per role in a matrix table visible in the admin UI (see UX-239)
3. Implement inheritance: higher roles automatically receive all lower-role permissions
4. Implement delegation constraint: role assignment UI only shows roles at or below the assigning user's level
5. Role assignment UI: clear confirmation "You are granting [User] the [Role] role, which allows them to [list key capabilities]"
6. Role change notifications: email the user when their role changes — explain what's different
7. Provide a "What can this user do?" summary view in the user management panel

## Sources
- Salesforce: Role hierarchy documentation — salesforce.com/admin
- Nielsen Norman Group: Enterprise Permission UX — nngroup.com
- Atlassian Design System: Permissions model — atlassian.design
