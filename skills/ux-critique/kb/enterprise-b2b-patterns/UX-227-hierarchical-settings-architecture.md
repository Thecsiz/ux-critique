---
id: UX-227
title: Hierarchical Settings Architecture
category: Enterprise & B2B Patterns
subcategory: Admin & Configuration
tags: [configuration, visual-hierarchy, enterprise]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Admin configuration patterns apply to most SaaS products with organizational settings"
---

# UX-227 — Hierarchical Settings Architecture

**Category:** Enterprise & B2B Patterns · Admin & Configuration
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
SETTINGS HIERARCHY
┌─────────────────────────────────────────────────────────────────┐
│ PLATFORM ADMIN                                                  │
│  └── Tenant A Settings (org-level, overrides platform defaults) │
│       └── Team Settings (team-level, overrides org defaults)    │
│            └── User Settings (user-level, overrides team)       │
└─────────────────────────────────────────────────────────────────┘

UI: SETTINGS INHERITANCE INDICATOR
┌───────────────────────────────────────────────────────────────┐
│ Notification Preferences                                      │
│                                                               │
│ Email on new assignment     [●────] On                        │
│                             ↑ Set by: You  [Reset to org default]│
│                                                               │
│ Slack digest frequency      [○────] Off                       │
│                             ↑ Inherited from: Organization    │
│                               [Override for this team]        │
└───────────────────────────────────────────────────────────────┘
```

---

## Context
Multi-tenant B2B SaaS products with organizations, teams, and individual users — each level may have different configuration needs that must coexist with platform defaults and organizational policy.

## What & Why
Enterprise products serve organizations, teams, and individuals simultaneously. A large enterprise may have:
- Platform-level defaults (set by the SaaS vendor)
- Tenant/organization-level settings (set by the IT admin or Org Admin)
- Team-level settings (set by team managers)
- User-level settings (set by individual users)

Settings at each level should inherit from the level above unless explicitly overridden. An organization sets "email notifications: daily digest" — individual users see daily digest by default, but can override to "real-time" if they prefer. The organization can lock down some settings ("SSO required") so they cannot be overridden.

The UX must make this hierarchy understandable:
- Where is this setting currently set? (you / your team / your organization / platform default)
- Can you change it at your level? (or is it locked by a higher level)
- What's the default if you reset?

This visibility is critical for both administrators (who need to understand their policy's impact) and users (who need to understand why a setting behaves a certain way and whether they can change it).

Salesforce's hierarchical settings, Google Workspace admin controls, and Microsoft 365 admin center all implement variants of this model.

## How to Implement
1. Define the settings hierarchy: Platform → Org → Team → User (adjust levels for your product)
2. Build settings inheritance: each level inherits from its parent unless explicitly set
3. UI: show each setting's current source ("Set by Organization") with a link to reset to parent default
4. Locked settings: settings locked by a higher level appear grayed out with explanation ("Controlled by your organization")
5. Admin UI: org admins see an "impact preview" when changing org-level settings — "This will affect 340 users"
6. Override UI: "Override for this [team/user]" action creates a local exception to the inherited setting
7. Audit: log all settings changes with actor, level, and previous value

## Sources
- Salesforce: Hierarchical settings model — salesforce.com/admin
- Google Workspace: Admin hierarchy — workspace.google.com
- Nielsen Norman Group: Settings and Preferences — nngroup.com/articles/preferences
