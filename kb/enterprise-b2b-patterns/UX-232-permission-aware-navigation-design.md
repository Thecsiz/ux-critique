---
id: UX-232
title: Permission-Aware Navigation Design
category: Enterprise & B2B Patterns
subcategory: Permissions & Access
tags: [navigation, permissions, enterprise]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Role-based access control is mandatory for any multi-user or team-based B2B product"
related:
  - id: UX-225
    type: complements
---

# UX-232 — Permission-Aware Navigation Design

**Category:** Enterprise & B2B Patterns · Permissions & Access
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
NAVIGATION: PERMISSION-AWARE DISPLAY
┌──────────────────────────────────────────────────────────────────┐
│ Sidebar Navigation                                               │
│ ─────────────────────────────────────────────────────────────── │
│  📊 Dashboard                  ← accessible                     │
│  📋 Pipeline                   ← accessible                     │
│  👥 Contacts                   ← accessible                     │
│  ─────────────────────────────────────────────────────────────  │
│  📈 Reports                    ← accessible                     │
│  🔒 Billing Settings           ← locked (different role needed) │
│     ↑ visible but disabled, lock icon, tooltip on hover         │
│  ─────────────────────────────────────────────────────────────  │
│  ⚙  Admin                      ← hidden entirely (different tier)│
│     ↑ not shown to users without Admin role                     │
└──────────────────────────────────────────────────────────────────┘
```

---

## Context
Multi-role enterprise applications where different users see different navigation items based on their role and permissions. The navigation must reflect what's actually accessible without confusing or misleading users.

## What & Why
Navigation is a map of the application. For permission-aware navigation, the question is: should restricted areas appear on the map (as locked/inaccessible) or be omitted entirely?

The answer depends on the nature of the restriction:

**Show as locked** (visible but disabled): when the feature is universally known to exist and the user might need to request access or upgrade. Examples: "Billing Settings" locked behind Admin role, "Advanced Analytics" requiring a paid tier. Users who don't know a feature exists can't request it. Showing it as locked communicates "this exists, you just don't have access yet" — enabling upgrade paths and access requests.

**Hide entirely**: when the feature is genuinely irrelevant to this user type, or when revealing its existence would be a security concern. An "Admin" menu item doesn't need to appear in navigation for non-admin users — it's not a feature they'd ever use or request.

The practical test: would a user in this role ever benefit from knowing this nav item exists? If yes (potential to request access, upgrade, or inform their admin) → show as locked with explanation. If no → hide.

When showing locked items:
- Use a lock icon or padlock indicator
- Tooltip on hover: "This requires [Role Name]. Contact your admin to request access."
- Don't make locked items appear to be bugs — the disabled state should be clearly intentional

## How to Implement
1. **Classify all navigation items** — accessible, restricted-but-visible, or hidden-for-role. Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.
2. **Accessible items** — render normally. Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.
3. **Restricted-visible items** — render with lock icon, disabled interaction, hover tooltip explaining requirement. Keep content to 1-2 sentences with a concrete example; link to full documentation for complex topics.
4. **Hidden items** — render nothing — do not include in DOM. Apply this consistently across all similar interfaces in the application to build predictable user expectations.
5. **Lock tooltip** — "Requires [Role]. [Request access →]" with a link to the access request flow. Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.
6. **Permission data should come from the server** — never rely solely on client-side permission checks for hiding nav items (security through obscurity is not security). Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.
7. **Handle URL access** — if a user navigates directly to a restricted URL, show graceful permission denial (UX-225). Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.

## Sources
- Nielsen Norman Group: Navigation Design — nngroup.com/articles/navigation-cognitive-strain
- Salesforce Lightning Design System: Navigation — lightningdesignsystem.com
- Microsoft Fluent Design: Navigation — fluent2.microsoft.design/components/nav
