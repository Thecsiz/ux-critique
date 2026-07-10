---
id: UX-218
title: Comprehensive Audit Trail Architecture
category: Enterprise & B2B Patterns
subcategory: Audit & History
tags: [enterprise, permissions]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Audit trails are required for compliance and trust in most enterprise software"
---

# UX-218 — Comprehensive Audit Trail Architecture

**Category:** Enterprise & B2B Patterns · Audit & History
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌─────────────────────────────────────────────────────────────────┐
│  Audit Log                     [Date Range ▼] [Export CSV]      │
│                                                                 │
│  [___Search by user, action, or resource___]                    │
│  [All Actions ▼]  [All Users ▼]  [All Resources ▼]             │
│                                                                 │
│  ┌──────────────┬──────────┬────────┬──────────────┬──────────┐ │
│  │ Timestamp    │ User     │ Action │ Resource     │ Detail   │ │
│  ├──────────────┼──────────┼────────┼──────────────┼──────────┤ │
│  │ Mar 25 14:32 │ Jane D.  │ UPDATE │ Invoice #42  │ [View]   │ │
│  │ Mar 25 14:30 │ Jane D.  │ READ   │ Invoice #42  │ [View]   │ │
│  │ Mar 25 13:15 │ Admin    │ UPDATE │ Role: Bob    │ [View]   │ │
│  │ Mar 25 12:01 │ Bob K.   │ CREATE │ Report Q1    │ [View]   │ │
│  └──────────────┴──────────┴────────┴──────────────┴──────────┘ │
│                                                                 │
│  ┌─ Detail Drawer (expanded) ──────────────────────────────────┐│
│  │ Action: UPDATE on Invoice #42                               ││
│  │ User: Jane D. (jane@acme.com) · IP: 10.0.1.42              ││
│  │ Field: status  Before: "Draft"  After: "Sent"              ││
│  │ Session: abc-123 · Mar 25, 2026 14:32:07.412 UTC           ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
[1] Filters allow narrowing by user, action type, resource, date range
[2] Detail view shows field-level before/after values
[3] Export enables compliance reporting
```

## Context
Enterprise B2B products in regulated industries (financial services, healthcare, legal, HR) or any product where enterprise customers require accountability and change tracking for compliance, security review, or internal governance.

## What & Why
Enterprise customers — especially in regulated industries — have non-negotiable requirements for audit trails. They need to answer: Who accessed what? Who changed what, and to what value? When did these changes occur? These are requirements for SOC 2, HIPAA, GDPR, and many sector-specific compliance frameworks.

An audit trail is not just a log file — it is a user-accessible, searchable, exportable record of system activity at the right level of granularity.

**What must be logged**:
- Authentication events: login, logout, failed login, password reset, MFA events
- Data access: any access to sensitive records (viewed, searched)
- Data modification: field-level changes with before/after values
- Admin operations: user invitations, role changes, permission changes, configuration changes
- Integration events: data synced, webhooks triggered, API calls made

**What audit data must contain**:
- Timestamp (UTC, millisecond precision)
- Actor (user ID, name, IP address, user agent)
- Action type (read/create/update/delete)
- Resource type and ID
- Before/after values (for updates)
- Session ID (to group related actions)

**UI requirements**: The audit log must be searchable (by actor, date range, action type, resource), filterable, sortable, and exportable. It must be accessible to admins without requiring a support ticket or API call.

**Retention**: Enterprise customers expect 90-day minimum retention at the application layer, with longer retention available (1 year+) for compliance tiers.

## How to Implement
1. **Build an immutable event log** — append-only storage (events are never modified or deleted). Include timestamp, user identity, action type, affected entity, and before/after values for every logged event.
2. **Log at the right granularity** — field-level changes with before/after, not just "record updated". Include timestamp, user identity, action type, affected entity, and before/after values for every logged event.
3. **Capture full actor context** — user ID, IP, user agent, session ID on every event. Save form state automatically every 30 seconds and on visibility change events to protect against browser crashes and interruptions.
4. **Build admin UI** — searchable, filterable audit log view with date range controls and export. Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.
5. **Implement retention policy** — 90-day standard, 1+ year for compliance customers. Provide sensible defaults for 80% of users and let the remaining 20% customize via progressive disclosure.
6. **Export** — CSV and JSON formats for bulk analysis or external ingestion. Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.
7. **Consider real-time alerting** — notify security/admin team of suspicious patterns (many failed logins, bulk exports, after-hours access). Include all visible columns, respect active filters and sort order, and offer both CSV and Excel format options.

## Sources
- SOC 2 Trust Services Criteria: CC7 (audit logging requirements)
- Nielsen Norman Group: Enterprise Security UX — nngroup.com
- Salesforce: Shield Platform Encryption and Event Monitoring — salesforce.com
- SAP Fiori Design Guidelines: Audit and Compliance — experience.sap.com/fiori-design-web
