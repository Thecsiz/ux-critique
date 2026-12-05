---
id: UX-270
title: Prioritized Multi-Error Display
category: Forms & Input
subcategory: Validation
tags: [error-messages, validation, content-priority]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Applies to most products with form-based data entry, registration, or configuration flows"
---

# UX-270 — Prioritized Multi-Error Display

**Category:** Forms & Input · Validation
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
SUBMIT WITH MULTIPLE ERRORS — BEST PRACTICE:

Error summary at top (scrolls into view, linked):
┌────────────────────────────────────────┐
│ ✕ Please fix 3 errors before           │
│   continuing:                          │
│   • Email address is required          │  ← anchor link to field
│   • Password must be 8+ characters     │
│   • You must accept the terms          │
└────────────────────────────────────────┘

+ Inline errors at each field:
  Email *
  [________________________]
  ✕ Email address is required     ← proximity error (UX-253)

  Password *
  [________________________]
  ✕ Must be at least 8 characters

PRIORITIZATION ORDER (top to bottom in summary):
  1. Missing required fields (highest impact)
  2. Invalid format errors
  3. Business rule violations
  4. Optional field guidance

SINGLE ERROR — summary optional, inline sufficient:
  ✕ Enter your email address     ← inline only, no summary needed
```

---

## Context

When a user submits a form with multiple validation errors, they need both a scannable overview and precise inline guidance. Showing only a summary list (remote from fields) leaves users hunting for the offending inputs. Showing only inline errors with no summary leaves users uncertain about how many errors remain. The combination — prioritized summary linked to fields, plus inline errors — is the most usable pattern.

## What & Why

Multi-error scenarios are high-frustration moments. The user thought they were done; the form tells them otherwise. How errors are presented at this moment determines whether the user corrects and completes, or abandons.

Prioritized display means:
- **Error count** in the summary heading so users know the scope ("3 errors")
- **Prioritization** — required field errors first, format errors second, business logic last
- **Anchor links** from summary items to the corresponding field
- **Inline errors** at each field as the user scrolls and corrects

## How to Implement

1. **Error summary on submit** — When submit fires with errors, show a summary at the top of the form (or top of the first section with errors). Include error count.
2. **Link summary items to fields** — Each item in the summary should be an anchor tag that scrolls to and focuses the offending field.
3. **Focus the summary** — Move keyboard focus to the summary div (with `tabindex="-1"` and `.focus()`) so screen readers announce it.
4. **Inline errors remain** — The summary supplements inline errors; it doesn't replace them.
5. **Prioritize** — Required fields first, then format errors, then business rules.
6. **Clear individually** — As the user corrects each field, remove its inline error. Update the summary count.
7. **Remove summary on full resolution** — When all errors are fixed, remove the summary div or update it to a success state.
8. **Single error: skip summary** — If only one field has an error, the summary adds noise. Inline error only.

## Sources

- Baymard Institute — "Form Validation UX — Error Summary" (baymard.com)
- Nielsen Norman Group — "Error Message Guidelines" (nngroup.com)
