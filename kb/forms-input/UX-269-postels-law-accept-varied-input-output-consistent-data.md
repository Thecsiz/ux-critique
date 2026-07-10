---
id: UX-269
title: Postel's Law — Accept Varied Input, Output Consistent Data
category: Forms & Input
subcategory: Input Controls
tags: [postels-law, typography]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Input control selection directly impacts form usability in any product collecting user data"
---

# UX-269 — Postel's Law — Accept Varied Input, Output Consistent Data

**Category:** Forms & Input · Input Handling
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│ POSTEL'S LAW: "Be liberal in what you accept, conservative in what you send."   │
│                                                                                 │
│ PHONE NUMBER EXAMPLE:                                                           │
│   User inputs:     (415) 555-1234                                               │
│                    415-555-1234                                                 │
│                    4155551234                                                   │
│                    +1 415 555 1234                                              │
│   All accepted → stored/displayed as: (415) 555-1234                            │
│                                                                                 │
│ CREDIT CARD EXAMPLE:                                                            │
│   User inputs:  4111 1111 1111 1111  (with spaces)                              │
│                 4111111111111111     (no spaces)                                │
│   Both accepted → spaces stripped for processing                                │
│   Displayed as: •••• •••• •••• 1111  (formatted for UX)                         │
│                                                                                 │
│ DATE EXAMPLE:                                                                   │
│   User inputs:  3/15/2026                                                       │
│                 03-15-2026                                                      │
│                 March 15, 2026                                                  │
│   All accepted → stored as ISO 8601: 2026-03-15                                 │
│   Displayed as: March 15, 2026                                                  │
│                                                                                 │
│ NORMALIZATION PIPELINE:                                                         │
│   Input → Accept broadly → Normalize → Store canonically → Display formatted    │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

## Context

Postel's Law, from RFC 793 (TCP/IP specification), states: "Be liberal in what you accept from others, and conservative in what you send to others." Applied to form design, it means: don't force users into a rigid input format. Accept variations in how they enter data, then normalize and store it consistently.

## What & Why

Users format phone numbers differently. Some write dates as MM/DD/YYYY, others as DD/MM/YYYY, others spell out the month. Credit card numbers may be entered with or without spaces. If a form only accepts "4155551234" and rejects "(415) 555-1234," the user gets an error that is entirely the system's problem — they provided valid information in a slightly different format.

Applying Postel's Law:
- Reduces user errors (by accepting their natural input format)
- Eliminates formatting instructions ("Enter phone without dashes")
- Improves completion rates
- Normalizes data on the backend without burdening users

## How to Implement

1. **Phone numbers** — Strip all non-numeric characters, validate length and format, then store in E.164 or a consistent format. Display in locale-appropriate format.
2. **Credit card numbers** — Auto-insert spaces as the user types (e.g., groups of 4). Strip spaces before processing.
3. **Dates** — Use a date picker where possible. If accepting text, parse multiple formats. Store as ISO 8601 (`YYYY-MM-DD`).
4. **Email addresses** — Trim whitespace and lowercase before validation. "Jason@Example.Com " → "jason@example.com".
5. **ZIP/postal codes** — Accept with or without spaces/dashes. Normalize to canonical format.
6. **Names** — Accept mixed case, trim whitespace. Don't force all-caps or title-case on input.
7. **Auto-format as the user types** — For phone and credit card, real-time formatting (adding dashes or spaces) confirms the system is accepting the input.
8. **Never reject with "wrong format"** — If a value is fundamentally parseable, parse it. Only reject truly invalid input.

## Sources

- Nielsen Norman Group — "Error Prevention" (nngroup.com)
- Baymard Institute — "Phone Number Field Design" (baymard.com)
