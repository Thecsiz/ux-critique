---
id: UX-225
title: Graceful Permission Denial
category: Enterprise & B2B Patterns
subcategory: Permissions & Access
tags: [permissions, error-recovery, enterprise]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Role-based access control is mandatory for any multi-user or team-based B2B product"
related:
  - id: UX-232
    type: complements
  - id: UX-238
    type: complements
---

# UX-225 — Graceful Permission Denial

**Category:** Enterprise & B2B Patterns · Permissions & Access
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ BAD: Generic error                ✓ GOOD: Informative denial
┌──────────────────────────┐        ┌──────────────────────────────┐
│                          │        │ 🔒 Access Restricted          │
│  Error: 403 Forbidden    │        │                               │
│                          │        │ You don't have permission to  │
│                          │        │ view Billing settings.        │
│                          │        │                               │
│                          │        │ This feature is available to  │
│                          │        │ Billing Admins and above.     │
│                          │        │                               │
│                          │        │ [Request Access →]            │
│  [← Back]                │        │ [Contact your admin →]        │
└──────────────────────────┘        └──────────────────────────────┘
```

---

## Context
Any enterprise application with role-based access control (RBAC) or permission systems. Users will inevitably encounter features they don't have access to — either because they clicked a shared link, explored the product, or their role changed.

## What & Why
Permission denial is one of the most frustrating experiences in enterprise software. The frustration isn't that the user can't access something — it's that the system doesn't explain *why*, *what role would allow it*, or *how to get access*.

The most common failure: returning a generic "403 Forbidden" or "You don't have permission" with no additional context. This leaves the user with three unanswered questions:
1. Is this a bug or intentional?
2. Who can access this?
3. How can I get access if I need it?

Graceful permission denial answers all three:
- **What**: clearly state what they tried to access ("Billing settings")
- **Why**: explain the permission requirement ("This requires Billing Admin role")
- **Path forward**: offer next steps ("Request access from your admin" with a contact link, or a self-service access request workflow)

An equally important principle: don't expose the existence of features or records users can't access. A user without access to a record shouldn't see it in search results — they should simply not see it. Graceful denial applies to features they *know exist* or navigated to intentionally, not to secret features that should be invisible.

The tone matters: "Access Restricted" with a lock icon and clear explanation is professional. "Error 403" feels like a system crash. "You're not allowed here" feels punitive.

## How to Implement
1. Design a standard permission denial UI: clear icon (lock), plain-language explanation of what + why + who
2. Include the role or permission name required: "Billing Admin" not "a higher permission level"
3. Provide a path forward: [Request Access] button that either triggers an access request workflow or opens a contact-admin email/form
4. For denied navigation items: show the item as visible but disabled with a lock icon + tooltip — don't hide it (see UX-232)
5. For denied records (that shouldn't be known about): simply omit from search results and lists
6. HTTP layer: 403 responses from the API should include a human-readable error body, not just a status code

## Sources
- Nielsen Norman Group: Error Message Guidelines — nngroup.com/articles/error-message-guidelines
- Nielsen Norman Group: User Control — nngroup.com/articles/ten-usability-heuristics
- Salesforce Lightning Design System: Empty states and errors — lightningdesignsystem.com
