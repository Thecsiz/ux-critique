---
id: UX-228
title: Impersonation and Support View Mode
category: Enterprise & B2B Patterns
subcategory: Admin & Configuration
tags: [configuration, enterprise]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "B2B pattern relevant for products with complex organizational or compliance requirements"
---

# UX-228 — Impersonation and Support View Mode

**Category:** Enterprise & B2B Patterns · Admin & Configuration
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
IMPERSONATION ACTIVE — PERSISTENT BANNER (never hideable)
╔══════════════════════════════════════════════════════════════════╗
║ 👤 Viewing as: Sarah Kim (sarah@acme.com)   [Exit impersonation] ║
╚══════════════════════════════════════════════════════════════════╝
┌──────────────────────────────────────────────────────────────────┐
│  [Normal product UI — appears exactly as Sarah would see it]     │
│  All data, permissions, and views reflect Sarah's account        │
└──────────────────────────────────────────────────────────────────┘

SUPPORT VIEW (read-only, no impersonation):
╔══════════════════════════════════════════════════════════════════╗
║ 🔍 Support View: Acme Corp — Read Only         [Exit support]   ║
╚══════════════════════════════════════════════════════════════════╝
```

---

## Context
B2B SaaS products with customer support teams that need to diagnose user issues, and internal admin teams that need to verify user-specific configurations. Any product where "I can't see what the user sees" blocks support resolution.

## What & Why
One of the highest-friction support scenarios: a user reports "the button isn't there" or "it shows different data for me" and the support agent can't reproduce the issue because they're looking at the product as themselves, not as the user.

Impersonation ("act as user") and support view ("see as user, read-only") solve this by allowing authorized support staff to view the product from a specific user's perspective — with that user's permissions, data access, customizations, and configurations.

Critical design requirements:

**Persistent, unmissable indicator**: the banner showing "You are viewing as [User Name]" must be persistent and undismissable during the impersonation session. This prevents support agents from accidentally performing destructive actions while impersonating — a legal and operational concern.

**Full audit logging**: every action taken during impersonation must be logged to the audit trail with both the support agent's identity and the impersonated user's identity. Regulators and security auditors will ask for this.

**Read-only support view vs. full impersonation**: some products offer two levels. Read-only "support view" lets agents diagnose without any risk of data modification. Full impersonation is restricted to fewer staff and requires additional authorization.

**User notification**: best practice is to notify the user that support staff accessed their account, at minimum in the account's audit log visible to the account admin.

## How to Implement
1. **Build impersonation mode** — support staff selects a user account, system creates an authenticated session as that user. Log all actions during impersonation with the support agent identity and show a prominent visual banner.
2. **Render a persistent full-width banner** — "Viewing as [Name] ([email])" — fixed position, high-contrast, exit button. Store per user account so configurations survive across sessions, devices, and browser clears.
3. **Disable or warn on** — destructive actions during impersonation. Log all actions during impersonation with the support agent identity and show a prominent visual banner.
4. **Log all actions during impersonation** — `{action} performed by {support_agent} while impersonating {user}`. Include timestamp, user identity, action type, affected entity, and before/after values for every logged event.
5. **Add "Support view" (read-only)** — as a separate, less privileged option. Log all actions during impersonation with the support agent identity and show a prominent visual banner.
6. **Restrict impersonation to specific** — support roles with explicit permission. Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.
7. **Surface impersonation events in** — the tenant's admin audit log. Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.

## Sources
- Salesforce: Login As user functionality — salesforce.com/admin
- Nielsen Norman Group: Support and Admin UX — nngroup.com
- SOC 2: Access control requirements for support access
