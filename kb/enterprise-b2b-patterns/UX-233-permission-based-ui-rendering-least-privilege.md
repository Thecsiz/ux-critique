---
id: UX-233
title: Permission-Based UI Rendering (Least Privilege)
category: Enterprise & B2B Patterns
subcategory: Permissions & Access
tags: [permissions, performance]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Role-based access control is mandatory for any multi-user or team-based B2B product"
---

# UX-233 — Permission-Based UI Rendering (Least Privilege)

**Category:** Enterprise & B2B Patterns · Permissions & Access
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌─────────────────────────────────────────────────────────────┐
│  Invoice #1042 — Acme Corp                                  │
│                                                             │
│  Admin view:                                                │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Status: Draft     Amount: $2,400                        ││
│  │ Client: Acme Corp  Due: Apr 15, 2026                    ││
│  │                                                         ││
│  │ [ Edit ]  [ Delete ]  [ Send ]  [ Export ]              ││
│  └─────────────────────────────────────────────────────────┘│
│                                                             │
│  Member view (same record, fewer actions):                  │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Status: Draft     Amount: $2,400                        ││
│  │ Client: Acme Corp  Due: Apr 15, 2026                    ││
│  │                                                         ││
│  │ [ Edit ]                          [ Export ]            ││
│  └─────────────────────────────────────────────────────────┘│
│                                                             │
│  Viewer (read-only, no action buttons):                     │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Status: Draft     Amount: $2,400                        ││
│  │ Client: Acme Corp  Due: Apr 15, 2026                    ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
[1] Buttons render only for users with the matching permission
[2] Fields shown as read-only text when user lacks edit permission
[3] No "permission denied" errors — unauthorized actions never appear
```

## Context
Enterprise B2B products with role-based access control (RBAC) where different users can see, edit, or take action on different data and features. The UI must adapt to the user's actual permission set.

## What & Why
The principle of least privilege in security says: give users only the permissions they need for their role, no more. The UX corollary: render only the UI elements users are authorized to interact with.

This goes beyond navigation (UX-232). Every element of the interface that represents a capability must be permission-checked:
- **Edit buttons**: visible only if user can edit the record
- **Delete actions**: visible only to users who can delete
- **Field editability**: some fields may be view-only for certain roles
- **Action buttons**: "Approve" visible only to approvers
- **Export**: export button shown only to users with export permission
- **Data fields**: sensitive fields (salary, SSN, health data) masked or hidden for roles without data access permission

The implementation challenge: permission checks must happen server-side as the authoritative source of truth. Client-side rendering based on a cached role is a convenience layer only — the server must reject unauthorized requests regardless of what the UI shows or hides.

The anti-pattern: showing a button that triggers an API call that then fails with "permission denied." This is a poor experience and reveals information about unauthorized capabilities. Instead, check permissions before rendering the button.

Field-level permissions are more complex: a form with 20 fields where 3 are restricted should show those 3 fields as read-only text (not editable inputs), clearly distinguishable from editable fields. Never silently omit fields — the user may need to know the value exists even if they can't change it.

## How to Implement
1. Define permissions as a clear model: resource × action × role matrix (see UX-239)
2. Server-side: every API endpoint enforces permissions independently
3. Client-side: derive UI state from the permission data returned by the server (not from a hardcoded role enum)
4. Buttons and actions: check `can(user, 'delete', record)` before rendering Delete button
5. Field editability: fields the user can't edit render as styled read-only text, not hidden
6. Sensitive data: masked by default, "reveal" button for authorized users (with audit logging on reveal)
7. Never rely solely on client-side permission hiding — treat it as a UX optimization, not security

## Sources
- Salesforce Lightning Design System: Permission-based UI — lightningdesignsystem.com
- Nielsen Norman Group: User Control — nngroup.com/articles/ten-usability-heuristics
- OWASP: Broken Access Control — owasp.org/Top10
