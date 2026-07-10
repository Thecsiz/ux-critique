---
id: UX-229
title: Inline Tooltips and Contextual Help for Admin UIs
category: Enterprise & B2B Patterns
subcategory: Onboarding & Help
tags: [tooltip, enterprise, configuration]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Onboarding and help patterns apply to any product where initial guidance drives user activation"
---

# UX-229 — Inline Tooltips and Contextual Help for Admin UIs

**Category:** Enterprise & B2B Patterns · Help & Documentation
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
ADMIN SETTINGS WITH CONTEXTUAL HELP
┌───────────────────────────────────────────────────────────────────┐
│ SAML SSO Configuration                              [? Help]      │
│ ─────────────────────────────────────────────────────────────────  │
│ Identity Provider URL    [_________________________] [?]          │
│                          ╭──────────────────────────────────────╮ │
│                          │ The URL of your SAML identity        │ │
│                          │ provider (IdP). For Okta, find this  │ │
│                          │ in your Okta app's Sign On tab.      │ │
│                          │ [Okta setup guide →] [Ping →]        │ │
│                          ╰──────────────────────────────────────╯ │
│ SP Entity ID             [_________________________] [?]          │
│ (Read-only — your unique identifier for this integration)         │
│                                                                   │
│ Certificate (PEM)        [Upload file] [Paste...]                 │
│                          ↑ Accepted: .pem, .cer, .crt files      │
└───────────────────────────────────────────────────────────────────┘
```

---

## Context
Admin configuration UIs for complex enterprise features — SSO setup, webhook configuration, API key management, billing configuration, integration setup. These are low-frequency, high-stakes configurations where mistakes are costly.

## What & Why
Admin configuration is among the highest-stakes UI in any enterprise product. A misconfigured SSO connection locks out the entire organization. A wrong webhook URL silently drops all events. These are expensive mistakes.

The users configuring these features are often IT administrators — technical, but not necessarily experts in *your specific product's* implementation. They know SAML in general; they don't know exactly which URL you're asking for or what format your SP Entity ID uses.

Contextual help in admin UIs does several jobs:
1. **Defines the field**: what exactly are we asking for here?
2. **Shows the format**: expected format, example value, character limits
3. **Links to specific documentation**: not the help center home — the exact doc page for this configuration
4. **Provides vendor-specific guidance**: for integration configs, link directly to "how to find this in Okta/Ping/Azure AD"

The investment pays off: every unclear field in an admin UI generates support tickets. A clear tooltip + doc link reduces tickets and enables self-service configuration.

Always-visible inline help (subtext below a label) is preferred over on-demand tooltips for complex fields. Complex fields should show subtext always; simpler fields can use [?] hover/click tooltips.

## How to Implement
1. **Audit all admin configuration fields for clarity** — any field that could be interpreted multiple ways needs help text. Test with at least 3 permission levels (admin, editor, viewer) to verify the UI adapts correctly for each.
2. **Add `[?]` tooltip triggers** — to all non-obvious fields. Keep content to 1-2 sentences with a concrete example; link to full documentation for complex topics.
3. **Tooltip content** — definition, format, example, link to documentation. Keep content to 1-2 sentences with a concrete example; link to full documentation for complex topics.
4. **For very complex fields** — add always-visible helper text below the input. Allow user to choose preferred position and persist that preference across sessions.
5. **Integration-specific help** — link to the specific section of Okta/AD/Ping documentation for each field. Target 3-5 items per group to align with working memory capacity limits (Miller's Law).
6. **Provide inline examples** — placeholder text showing expected format. Detect user locale automatically from browser settings and allow manual override in account preferences.
7. **For read-only generated fields** — (SP Entity ID, webhook secret): add explicit "Copy" button + "This is generated for you". Front-load the most important keyword in the first 2-3 words for effective F-pattern scanning.

## Sources
- Nielsen Norman Group: Tooltip Guidelines — nngroup.com/articles/tooltip-guidelines
- Nielsen Norman Group: Contextual Help — nngroup.com/articles/contextual-help
- Atlassian Design System: Inline help — atlassian.design/components/inline-message
