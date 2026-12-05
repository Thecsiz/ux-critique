---
id: UX-552
title: "Error Message Writing — Problem, Cause, Solution"
category: Content Strategy & UX Writing
subcategory: Error Messages
tags: [error-messages, microcopy, error-recovery, plain-language, feedback]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Every product has error states — structured error messages are the single highest-leverage UX writing improvement"
---

# UX-552 — Error Message Writing — Problem, Cause, Solution

**Category:** Content Strategy & UX Writing · Error Messages
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
THE PROBLEM-CAUSE-SOLUTION STRUCTURE:
┌─────────────────────────────────────────────────┐
│ ⚠  [Problem]  What went wrong                   │
│    [Cause]    Why it happened                    │
│    [Solution] What to do next                    │
└─────────────────────────────────────────────────┘

APPLIED — FORM VALIDATION:
┌─────────────────────────────────────────────────┐
│ ✕  This phone number is incomplete.              │
│    US numbers need 10 digits.                    │
│    Format: (555) 123-4567                        │
└─────────────────────────────────────────────────┘

APPLIED — SYSTEM ERROR:
┌─────────────────────────────────────────────────┐
│ ⚠  We couldn't load your transactions.           │
│    Our server is temporarily unavailable.        │
│    [ Try Again ]  or check back in a few minutes │
└─────────────────────────────────────────────────┘

APPLIED — PERMISSION ERROR:
┌─────────────────────────────────────────────────┐
│ 🔒 You can't edit this report.                   │
│    Only account admins have edit access.         │
│    [ Request Access ] from your admin            │
└─────────────────────────────────────────────────┘

SEVERITY SCALE:
  ℹ  Info    — FYI, no action needed
  ⚠  Warning — Action recommended
  ✕  Error   — Action required to continue
  🔴 Critical — Data loss or security risk
```

---

## Context

Error messages are the moment of truth in any user experience. When something goes wrong, the quality of the error message determines whether the user recovers in seconds or abandons in frustration. Despite this, most products treat error messages as an afterthought — written by engineers in the final moments of implementation, using system-facing language that conveys nothing actionable.

The Problem-Cause-Solution framework gives every error message a consistent structure that answers the three questions users always have: "What happened? Why? What do I do now?" Not every error needs all three parts — a simple validation error might only need the problem and the fix — but the framework ensures that the most important element, the solution, is never forgotten.

Microsoft's writing style guide, NNG's error research, and Google's Material Design guidelines all converge on this structure. It works because it mirrors how humans naturally process unexpected events: identify the problem, understand the cause, take corrective action.

## What & Why

- **The solution is the most important part.** If you can only fit one element, it should be what the user should do next. "Try again in a few minutes" is more useful than a perfectly described problem with no path forward.
- **Match severity to presentation.** A missing optional field and a failed payment are not the same thing. Use distinct visual treatments — icon, color, placement, and language intensity — to signal how serious the error is and how urgently the user needs to act.
- **Never blame the user.** "You entered an invalid email" is accusatory. "That email address doesn't look right" attributes the problem to the input, not the person. The distinction is subtle but significant for emotional tone.
- **Avoid technical jargon in the cause.** "Connection timeout after 30s" is for logs. "Our server took too long to respond" is for humans. The cause should help the user understand whether the issue is on their end or yours.
- **Provide an escape hatch for system errors.** When the user can't fix the problem themselves, give them a next step: a support link, a reference number, or a "Try Again" button. Never leave users at a dead end.
- **Use progressive disclosure for technical details.** For users who want more information (or for support conversations), include an expandable section with error codes, timestamps, or request IDs — but keep this secondary to the plain-language message.

## How to Implement

1. **Audit every error message in your product.** Export or screenshot every error state. Categorize each by type: validation, permission, system, network, business logic. Score each on whether it includes a problem statement, cause, and solution.

2. **Write a template for each error category:**

```
Validation:  "[Field] needs to be [requirement]. [Format hint or example]."
Permission:  "You don't have access to [resource]. [How to get access]."
Network:     "We couldn't reach [service]. Check your connection and [try again]."
System:      "Something went wrong on our end. [Try again] or [contact support]."
Not found:   "[Resource] wasn't found. It may have been [moved/deleted]. [Alternative action]."
```

3. **Place error messages in direct proximity to the source.** Inline validation errors go beneath the field. System errors go at the top of the affected area. Never show errors in a location the user might not see.

4. **Include error codes only as metadata.** Show them in a collapsed "Details" section or copy-to-clipboard for support, not in the primary message.

5. **Test error messages with real users.** Ask users to read an error message and explain what they would do next. If they can't answer, the message needs rewriting.

## Sources

- Nielsen Norman Group — "Error Message Guidelines" (nngroup.com)
- Microsoft Writing Style Guide — "Error Messages" (docs.microsoft.com)
- Google Material Design — "Communication: Error Messages" (material.io)
- Jakob Nielsen — "Error Message Usability" (nngroup.com)
