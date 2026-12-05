---
id: UX-239
title: Role-Resource-Action Permission Matrix
category: Enterprise & B2B Patterns
subcategory: Permissions & Access
tags: [permissions, configuration]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Broadly applicable to B2B products where teams, workflows, or admin controls exist"
---

# UX-239 — Role-Resource-Action Permission Matrix

**Category:** Enterprise & B2B Patterns · Permissions & Access
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
PERMISSION MATRIX (admin panel display)
┌────────────────┬─────────┬────────┬────────┬──────────┐
│                │ Viewer  │ Member │ Manager│ Admin    │
├────────────────┼─────────┼────────┼────────┼──────────┤
│ Contacts       │         │        │        │          │
│  View          │    ✓    │   ✓    │   ✓    │    ✓     │
│  Create        │         │   ✓    │   ✓    │    ✓     │
│  Edit          │         │  own   │  team  │    ✓     │
│  Delete        │         │        │  team  │    ✓     │
├────────────────┼─────────┼────────┼────────┼──────────┤
│ Reports        │         │        │        │          │
│  View          │    ✓    │   ✓    │   ✓    │    ✓     │
│  Export        │         │   ✓    │   ✓    │    ✓     │
│  Create        │         │        │   ✓    │    ✓     │
├────────────────┼─────────┼────────┼────────┼──────────┤
│ Billing        │         │        │        │    ✓     │
│  View/Manage   │         │        │        │    ✓     │
└────────────────┴─────────┴────────┴────────┴──────────┘
```

---

## Context
Enterprise B2B products with role-based access control. The permission matrix is both a design artifact (for specifying permission behavior) and an admin UI component (for communicating role capabilities to admins).

## What & Why
The Role-Resource-Action matrix is the canonical model for designing and documenting RBAC systems. It answers the question: for every combination of (role, resource, action), is this permitted?

**Rows**: resources — the things that can be acted upon (Contacts, Reports, Billing, Users, Settings)
**Columns**: roles — the user types in the system (Viewer, Member, Manager, Admin)
**Cells**: permission — yes / no / conditional (e.g., "own" = only their own records, "team" = their team's records)

This matrix serves three audiences:
1. **Product design**: defines the permission model — decisions are explicit and auditable
2. **Engineering**: implementation spec — directly translates to authorization logic
3. **Enterprise admins**: understanding what each role can do — admins need this to assign roles correctly

The matrix UI in admin panels is highly valued by enterprise administrators. When a customer asks "what can Managers see?" the answer should be one click away — a permission matrix table, not a phone call to support.

Beyond the simple yes/no matrix, real products need conditional permissions ("own records only," "their direct reports," "records they're assigned to"). These should be expressed clearly in the matrix as text annotations rather than ambiguous checkboxes.

## How to Implement
1. Create the permission matrix as a design document before building — align product, engineering, and security on the model
2. Implement server-side: a policy engine that evaluates `(user.role, resource, action, resource.owner)` → boolean
3. Build admin UI: render the permission matrix as a read-only table in the admin settings panel
4. Use tooltips for conditional permissions: ✓* with "* Applies to their own records only"
5. Provide a "What can this role do?" single-role view: collapsed matrix showing only one column's permissions
6. Role comparison: show two roles side-by-side for admin evaluation during role assignment
7. Update the matrix and admin UI whenever permissions change

## Sources
- Salesforce: Permission sets documentation — salesforce.com/admin
- OWASP: Access Control — owasp.org/OWASP_Access_Control_Cheat_Sheet
- Nielsen Norman Group: Enterprise admin UX — nngroup.com
