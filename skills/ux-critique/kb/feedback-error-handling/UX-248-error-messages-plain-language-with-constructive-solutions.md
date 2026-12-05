---
id: UX-248
title: Error Messages — Plain Language with Constructive Solutions
category: Feedback & Error Handling
subcategory: Error Messaging
tags: [error-messages, plain-language, microcopy]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Clear error messages are required whenever user actions can fail — applies to every interactive product"
related:
  - id: UX-250
    type: complements
  - id: UX-249
    type: complements
---

# UX-248 — Error Messages — Plain Language with Constructive Solutions

**Category:** Feedback & Error Handling · Error Messaging
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
POOR ERROR MESSAGE:
┌─────────────────────────────────────┐
│ ✕  Error 422: Validation failed.    │
│    Request could not be processed.  │
└─────────────────────────────────────┘

BETTER:
┌─────────────────────────────────────┐
│ ✕  That email address isn't valid.  │
│    Try: name@example.com            │
└─────────────────────────────────────┘

ERROR MESSAGE FORMULA:
  [What happened] + [Why] + [How to fix]

EXAMPLES:
  ✕  Bad:   "Invalid input"
  ✓  Good:  "Password must be at least 8 characters.
             Add more characters to continue."

  ✕  Bad:   "Unable to complete request"
  ✓  Good:  "We couldn't save your changes.
             Check your connection and try again."

  ✕  Bad:   "Access denied"
  ✓  Good:  "You don't have permission to view this page.
             Ask your admin to grant you access."
```

---

## Context

Error messages are the most important microcopy in any product. They appear at moments of friction and failure — when users are already frustrated. Jargon-laden, vague, or accusatory error messages amplify that frustration. Plain-language errors that explain what happened and what to do next recover the user's momentum and preserve trust.

## What & Why

Most error messages are written by engineers for engineers: "Error 422," "Invalid request body," "Null pointer exception." These are meaningless to users and provide no actionable guidance. Effective error messages treat the user as a capable adult who just needs clear information.

The three-part formula: **what happened + why + how to fix it.** Not all three parts are always needed, but the fix is the most critical. A user who understands what went wrong and what to do next can recover quickly. A user staring at "Something went wrong" cannot.

## How to Implement

1. **Eliminate error codes from user-facing messages** — Codes belong in logs, not UI. Users can't act on "Error 500."
2. **Be specific** — "Email is invalid" is better than "Invalid field." "Password must contain a number" is better than "Password requirements not met."
3. **Avoid blame** — Never write "You entered an invalid email." Prefer "That email address doesn't look right."
4. **Include the fix** — Every error that requires user action should tell the user what action to take.
5. **Use active, plain language** — No jargon, no passive voice, no technical terminology unless the audience is technical.
6. **Match tone to severity** — A missing field is different from a data loss event. Light tone for minor errors; clear, calm tone for serious ones.
7. **Don't apologize excessively** — "We're so sorry!" for a validation error is noise. Reserve apologies for genuine system failures.
8. **Test with real users** — What seems obvious to the team is often opaque to users.

## Sources

- Nielsen Norman Group — "Error Message Guidelines" (nngroup.com)
- Nielsen Norman Group — "How to Write Better Error Messages" (nngroup.com)
