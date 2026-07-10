---
id: UX-438
title: Contextual Tooltip Help System
category: Onboarding & Empty States
subcategory: Help Design
tags: [tooltip, enterprise, onboarding, progressive-disclosure, product-tour]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Help design patterns apply to any product where users may need guidance to complete tasks"
related:
  - id: UX-191
    type: complements
---

# UX-438 — Contextual Tooltip Help System

**Category:** Onboarding & Empty States · Contextual Help
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Field with help tooltip:
  ┌──────────────────────────────────────┐
  │  Billing Rate  ⓘ                    │
  │  [$________]                         │
  └──────────────────────────────────────┘
  Hover ⓘ:
  ╭────────────────────────────────────╮
  │ The hourly rate billed to clients  │
  │ for work on this project.          │
  │ Overrides the default client rate. │
  ╰────────────────────────────────────╯
```

---

## Context

Not every user needs help with every field, but some fields (billing codes, GL accounts, technical settings) require clarification for users unfamiliar with the domain. Contextual tooltip help provides just-in-time information without cluttering the interface for users who don't need it.

## What & Why

Tooltip help systems:
- Explain unusual or technical fields inline
- Answer "What does this mean?" without leaving the form
- Are invisible until triggered (no clutter for experienced users)
- Reduce support contacts for confusing fields

The ⓘ icon is the conventional trigger. It signals "more information available" without demanding attention.

Distinguish from action tooltips (which describe what a button does) — help tooltips explain domain concepts or field semantics.

## How to Implement

1. **Place an ⓘ icon next to field labels requiring explanation** — the icon should be 14-16px, subtle gray (#6B7280), and positioned immediately after the label text. Only add tooltips where the field name alone is insufficient — avoid cluttering simple fields like "Name" or "Email" with unnecessary help icons.
2. **Trigger on both hover and keyboard focus** — mouse users hover the icon; keyboard users Tab to it and receive the tooltip via `aria-describedby`. Ensure the tooltip remains visible while the user's pointer is over it (don't dismiss on slight mouse movement). Dismiss on Escape key, click outside, or when focus moves away.
3. **Keep tooltip content to 1-3 sentences explaining the concept** — explain what the field means in the user's domain, not how to interact with the input. "The GL code identifies which budget line this expense is charged to" is better than "Type a value in this field." If the explanation exceeds 3 sentences, it belongs in documentation, not a tooltip.
4. **Include concrete examples in every tooltip** — "e.g., GL-4010 for operating expenses, GL-5020 for travel" is immediately actionable. Abstract descriptions like "Enter the appropriate general ledger code" force users to seek help elsewhere. Examples reduce support tickets for confusing fields by 30-50%.
5. **Position tooltips above or to the right of the trigger** — never let a tooltip cover the input field the user needs to fill. On narrow viewports, reposition dynamically. The tooltip should have a visible arrow/caret pointing to its trigger element to maintain spatial association.
6. **Link to full documentation for complex topics** — add a "Learn more" link at the bottom of tooltips that cover concepts requiring deeper explanation (tax rules, compliance requirements, integration setup). The link should open in a side panel or new tab, not navigate away from the form.
7. **Prioritize tooltips by support ticket volume** — audit which fields generate the most support tickets, chat inquiries, or form abandonment. Those are the highest-priority tooltip candidates. After deploying tooltips, measure whether ticket volume for those fields decreases — target a 25%+ reduction within 30 days.

## Sources

- Nielsen Norman Group — Tooltip Guidelines (nngroup.com)
- Nielsen Norman Group — Contextual Help (nngroup.com)
