---
id: UX-253
title: Inline Error Messages — Proximity to Source Field
category: Feedback & Error Handling
subcategory: Form Feedback
tags: [validation, proximity, error-messages, microcopy]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Form feedback (success, error, progress) is expected in every submit interaction"
related:
  - id: UX-345
    type: implements
  - id: UX-095
    type: complements
---

# UX-253 — Inline Error Messages — Proximity to Source Field

**Category:** Feedback & Error Handling · Form Feedback
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
POOR — Error at top of form (remote from source):
┌─────────────────────────────────────┐
│ ✕ Please fix the errors below:      │  ← far from fields
│   • Email is invalid                │
│   • Password too short              │
│                                     │
│  First name: [Jason              ]  │
│  Email:      [jason@             ]  │
│  Password:   [•••••              ]  │
└─────────────────────────────────────┘

BETTER — Inline, adjacent to source:
┌─────────────────────────────────────┐
│  First name: [Jason              ]  │
│                                     │
│  Email:      [jason@             ]  │
│              ✕ Enter a valid email  │  ← directly below field
│                e.g. name@domain.com │
│                                     │
│  Password:   [•••••              ]  │
│              ✕ At least 8 chars     │  ← directly below field
└─────────────────────────────────────┘

FIELD ERROR ANATOMY:
  ┌────────────────────────────────┐
  │  Label                         │
  │  ┌──────────────────────────┐  │
  │  │ Field (red border)       │  │
  │  └──────────────────────────┘  │
  │  ✕ Error message (red, 12px)   │  ← 4–8px below field
  └────────────────────────────────┘
```

---

## Context

Gestalt's law of proximity states that elements close together are perceived as related. Error messages for form fields must appear immediately adjacent to the field they describe — not at the top of the form, not in a sidebar, not in a toast notification. Proximity is the primary factor in whether users associate an error with its source.

## What & Why

Baymard Institute research shows that remotely placed error messages significantly increase form abandonment and task completion time. Users must visually trace back from a remote error list to find the offending field. With inline errors, the error message is co-located with the field — users see both at the same time.

Additionally, inline errors replace the need for error summary lists in most cases. They're more efficient, more scannable, and more immediately actionable.

## How to Implement

1. **Place errors directly below the field** — 4–8px below the input, left-aligned with the label. Never above or to the side.
2. **Red border on the field** — The field itself should also change state (red border) to provide a second visual cue alongside the message.
3. **Red text for error messages** — Use a red that meets WCAG 4.5:1 contrast against the background. Pair with an icon (✕) for accessibility.
4. **Don't use field-level toasts** — Toasts are for system-level feedback. Field errors belong inline.
5. **Include the fix** — "Invalid email" is insufficient. "Enter a valid email address (e.g. name@domain.com)" is actionable.
6. **Validate on blur, not submit-only** — Show inline errors when the user leaves the field (see UX-264), not only on submit.
7. **Clear error on correction** — As soon as the user's input becomes valid, remove the error immediately (live validation for clearance is acceptable even if initial validation fires on blur).

## Sources

- Baymard Institute — "Inline Validation in Web Forms" (baymard.com)
- Luke Wroblewski — *Web Form Design: Filling in the Blanks*
- Nielsen Norman Group — "Errors" (nngroup.com)
