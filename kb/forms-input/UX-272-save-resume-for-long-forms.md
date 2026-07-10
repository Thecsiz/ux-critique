---
id: UX-272
title: Save & Resume for Long Forms
category: Forms & Input
subcategory: Multi-Step Forms
tags: [forms, cognitive-load]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Form pattern relevant for complex multi-field or multi-step input scenarios"
---

# UX-272 — Save & Resume for Long Forms

**Category:** Forms & Input · Multi-Step Forms
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
AUTO-SAVE INDICATOR:
┌──────────────────────────────────────────┐
│  Step 3 of 6 — Financial Information     │
│                          ✓ Draft saved   │  ← top right, subtle
├──────────────────────────────────────────┤
│  Annual income: [$85,000            ]    │
│  ...                                     │
└──────────────────────────────────────────┘

RESUME PROMPT (returning user):
┌──────────────────────────────────────────┐
│  Welcome back, Jason                     │
│                                          │
│  You started a loan application on       │
│  Feb 28. You were on Step 3 of 6.        │
│                                          │
│  [Resume Application]  [Start Over]      │
└──────────────────────────────────────────┘

EMAIL RESUME LINK:
┌──────────────────────────────────────────┐
│  Save your progress?                     │
│                                          │
│  Email: [jason@example.com         ]     │
│  We'll send you a link to resume later.  │
│                                          │
│  [Send Link]  or  [Continue Without]     │
└──────────────────────────────────────────┘
```

---

## Context

Long forms — loan applications, insurance quotes, grant applications, job applications — often take more time than a user has in a single sitting. They may need to gather documents, look up account numbers, or simply be interrupted. Without save & resume, any interruption means starting over — a critical cause of abandonment for high-value forms.

## What & Why

Save & resume reduces abandonment for complex, data-intensive forms by removing the all-or-nothing constraint. Users can stop, return with additional information, and pick up where they left off. The investment the user has already made is preserved.

This pattern is most valuable for:
- Forms requiring external documents (ID, tax returns, account statements)
- Forms with 6+ steps or 15+ fields
- Forms that require information the user may not have immediately available
- High-intent, high-value flows (mortgage applications, visa applications, enterprise onboarding)

## How to Implement

1. **Auto-save as the default** — Save progress to the server (or localStorage) automatically, not only when the user clicks "Save Draft."
2. **Show save status** — A small "Draft saved" indicator (see UX-244) after each auto-save. Not intrusive, just visible.
3. **Resume detection** — When a user returns (via link or logged-in session), detect the in-progress application and offer to resume.
4. **Resume prompt clarity** — Show what step they were on and when they last saved. "Step 3 of 6 — saved Feb 28."
5. **Start over option** — Always offer a way to discard and start fresh. Some users will want to.
6. **Email resume link** — For anonymous or unauthenticated forms, offer to send a magic-link email so they can resume on another device.
7. **Data expiration** — Communicate when saved data expires ("Available for 30 days"). Don't silently delete and show a blank form.
8. **Step-level restore** — Restore the user to the exact step they left, not the beginning of the form.

## Sources

- Baymard Institute — "Application Form Design" (baymard.com)
- Nielsen Norman Group — "Long Forms Best Practices" (nngroup.com)
