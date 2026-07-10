---
id: UX-443
title: Learnability Through Concrete Examples
category: Onboarding & Empty States
subcategory: Learning Design
tags: [design-thinking, familiarity, onboarding, mental-model]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Learning design patterns apply to any product with onboarding, tutorials, or skill development"
---

# UX-443 — Learnability Through Concrete Examples

**Category:** Onboarding & Empty States · Learning Design
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
✗ Abstract description:
  "Rules let you automate actions based on conditions."

✓ Concrete example:
  "Rules let you automate actions based on conditions.
   Example: When an invoice becomes overdue,
            automatically send a reminder email to the client."

  ┌────────────────────────────────────────────────┐
  │  When: Invoice status changes to Overdue       │
  │  Then: Send email to Client (from template)    │
  │  [Try this example]  [Build your own]          │
  └────────────────────────────────────────────────┘
```

---

## Context

Abstract descriptions of features leave users uncertain how to apply them. Concrete, realistic examples in context do two things simultaneously: explain what a feature does AND show what it looks like in practice.

## What & Why

Research in cognitive psychology (dual coding theory) shows that concrete examples are processed and retained more effectively than abstract descriptions. In UI design:

- Concrete examples create **recognition over recall** — users recognize the example as similar to their situation
- Examples **reduce the mental work** of translating abstract to concrete
- Working examples can be **directly adapted** rather than created from scratch

Applications:
- Empty state first-run: show an example of what the section looks like populated
- Feature descriptions: "e.g., " in every complex field description
- Onboarding flows: use the user's actual context as examples

## How to Implement

1. **Replace abstract descriptions with concrete examples everywhere** — "Enter your cost center" becomes "Enter your cost center (e.g., CC-4010 Engineering, CC-5020 Marketing)." Every field description, tooltip, and onboarding message should include at least one concrete example. Abstract instructions require users to translate concepts into their context; examples eliminate that cognitive step entirely.
2. **Use "e.g." liberally in field labels and help text** — append example values directly to field helper text. For a "Project name" field: "e.g., Q4 Website Redesign, Mobile App v2.1." For a date format field: "e.g., 2024-03-15 or March 15, 2024." Aim for at least one example per complex input field. Simple fields (email, phone) don't need examples.
3. **Tailor examples to the user's known context** — if you know the user's industry (from signup or account settings), use industry-specific examples. A healthcare user should see "Patient intake form" not "Customer survey." A SaaS company should see "Monthly Recurring Revenue" not "Sales figures." Contextual examples increase recognition and reduce the "this isn't for me" reaction.
4. **Create "try this" starter configurations users can accept or modify** — pre-fill complex forms or configuration screens with working example values. Label them clearly: "We've pre-filled this with a common setup. Edit to match your needs." This is especially effective for report builders, dashboard layouts, and workflow automations where starting from blank is intimidating.
5. **Use placeholder text as examples, not labels** — placeholder content in form fields should show example values in the expected format: "john.smith@company.com" not "Enter email address." Never use placeholder text as a replacement for labels (it disappears on focus). Gray placeholder text should be distinguishable from user-entered text.
6. **Provide video or screenshot examples for complex features** — a 15-30 second GIF showing someone using the feature is more effective than any written description. Annotate screenshots with callouts highlighting key interaction points. Place these examples inline in the UI near the feature, not buried in a help center article the user will never find.

## Sources

- Nielsen Norman Group — Concrete Examples in UX Writing (nngroup.com)
- Nielsen Norman Group — Learnability (nngroup.com)
