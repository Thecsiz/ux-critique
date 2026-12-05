---
id: UX-267
title: Never Use Placeholder Text as a Substitute for Labels
category: Forms & Input
subcategory: Labels & Microcopy
tags: [forms, accessibility, microcopy]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Clear labels and microcopy reduce errors and support time in every form and input context"
---

# UX-267 — Never Use Placeholder Text as a Substitute for Labels

**Category:** Forms & Input · Labels & Microcopy
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
WRONG — Placeholder as label (disappears on type):
┌──────────────────────────────────┐
│  [First Name              ]       │  ← label vanishes when typing
│  [Email Address           ]       │
│  [Password                ]       │
└──────────────────────────────────┘
  Problem: User forgets which field is which mid-form

CORRECT — Persistent visible labels:
┌──────────────────────────────────┐
│  First Name                      │
│  [Jason                   ]      │
│                                  │
│  Email                           │
│  [jason@example.com       ]      │
│                                  │
│  Password                        │
│  [••••••••                ]      │
└──────────────────────────────────┘

CORRECT — Floating label (accessible compromise):
┌──────────────────────────────────┐
│  ┌──────────────────────────┐    │
│  │  First Name ↑ (floated)  │    │  ← floats up on focus/fill
│  │  Jason                   │    │
│  └──────────────────────────┘    │
└──────────────────────────────────┘

PLACEHOLDER OK AS SUPPLEMENT (not substitute):
  Email *                            ← label (persistent)
  [e.g., jason@company.com  ]       ← placeholder (hint only)
```

---

## Context

Placeholder text disappears the moment a user clicks into a field and begins typing. If placeholders are the only label, users who have already entered data cannot see what the field asked for — they must clear their input to read the placeholder again. This creates a memory burden that increases errors, especially in multi-field forms.

## What & Why

The pattern of using placeholder text as labels emerged from a misguided pursuit of visual minimalism. While it looks clean in empty-state mockups, it fails in actual use:

- Users forget what a field asked for while typing
- Short-term memory limitations mean users who scroll back up can't remember context
- Low contrast placeholder text is inaccessible to users with low vision
- Screen readers handle placeholder-only fields unreliably

WCAG 2.1 requires that form inputs have persistent labels. Placeholder-only forms fail accessibility compliance.

## How to Implement

1. **Always use a `<label>` element** — Visible, persistent, programmatically associated with the input via `for`/`id`.
2. **Place labels above the field** — This is the most scannable position and works in all screen widths (see UX-273).
3. **Use placeholders as hints only** — Placeholders can supplement labels with example input ("e.g., jason@company.com") but must never replace them.
4. **Floating labels as acceptable compromise** — Float labels move from inside the field to above it on focus/fill. Acceptable, but has subtle interaction issues (see caveats below).
5. **Floating label caveats** — Floated labels can be confused with input text; avoid for password fields and number inputs where font size of floated label can confuse.
6. **Contrast requirement** — Placeholder text must meet at least 4.5:1 contrast ratio for accessibility (WCAG AA). Most default grey placeholders fail this.
7. **Never use placeholder to explain format** — If format guidance is needed (date format, phone format), put it in helper text below the field, not in the placeholder.

## Sources

- Baymard Institute — "Placeholder Labels Are Problematic" (baymard.com)
- Nielsen Norman Group — "Placeholders in Form Fields Are Harmful" (nngroup.com)
- Luke Wroblewski — *Web Form Design: Filling in the Blanks*
