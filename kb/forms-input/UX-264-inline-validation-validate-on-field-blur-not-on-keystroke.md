---
id: UX-264
title: Inline Validation — Validate on Field Blur, Not on Keystroke
category: Forms & Input
subcategory: Validation
tags: [validation, feedback, animation]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Input validation is required in every form — bad data breaks downstream systems and user trust"
---

# UX-264 — Inline Validation — Validate on Field Blur, Not on Keystroke

**Category:** Forms & Input · Validation
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
VALIDATION TIMING COMPARISON:

ON KEYSTROKE (annoying):
  User types: "j"
  → ✕ Invalid email   (too early!)

ON BLUR (correct — fires when user leaves field):
  User types: "jason@example.com"
  User presses Tab ───────────────→  [field loses focus]
                                     → ✓ Valid  (checkmark appears)

  User types: "jason@"
  User presses Tab ───────────────→  [field loses focus]
                                     → ✕ Enter a complete email
                                          (e.g., name@domain.com)

CORRECTION CLEARS ON KEYSTROKE (exception):
  After a blur error is shown:
  User types a corrected value → ✓ error clears immediately
  (Keystroke validation is acceptable for clearing errors only)

SUBMIT FALLBACK:
  On form submit → validate ALL fields regardless of blur state
```

---

## Context

Timing of inline validation is one of the most impactful micro-decisions in form design. Validate too early (on each keystroke) and users are flooded with errors before they've finished typing. Validate too late (only on submit) and users get a jarring error summary with no progressive guidance. Validate on blur (when focus leaves the field) is the Goldilocks approach: the user has had time to complete their input, and the feedback appears at the right moment.

## What & Why

Keystroke validation errors trigger before the user has a chance to complete their input. Typing "jason@" immediately shows "Invalid email" — but the user is still typing. This is adversarial UX: the system is flagging an error the user is in the process of resolving. It creates anxiety and annoyance without adding value.

Blur validation fires after the user has committed their input and moved on. At that point, feedback is appropriate: they've expressed an intent, and the system can evaluate it.

The one exception: **clearing errors on keystroke is correct.** Once an error is shown, removing it as soon as the input becomes valid provides immediate positive feedback.

## How to Implement

1. **Validate on `blur` event** — Attach validation to `onBlur` / `focusout` events, not `onChange` / `onInput`.
2. **Clear errors on `change`** — After an error is displayed, clear it as soon as the input is valid (live correction feedback).
3. **Validate all fields on submit** — Fields the user skipped (tabbed past without entering) should validate on form submit.
4. **Password fields: validate on blur** — Don't show password strength errors while the user is still typing. Show on blur or after a short debounce.
5. **Avoid debounced keystroke validation** — Even with a 500ms debounce, keystroke validation is prone to premature errors. Blur is more reliable.
6. **Positive confirmation on blur** — For email, URL, and other formatted fields, showing a green checkmark on valid blur input is acceptable and reassuring.
7. **Server-side validation on blur** — For fields that require server checks (email uniqueness, username availability), fire async validation on blur.

## Sources

- Baymard Institute — "Inline Validation in Web Forms" (baymard.com)
- Luke Wroblewski — *Web Form Design: Filling in the Blanks*
- Nielsen Norman Group — "Errors" (nngroup.com)
