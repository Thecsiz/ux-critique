---
id: UX-514
title: Match Between System and the Real World
category: Usability Heuristics
subcategory: Language & Conventions
tags: [familiarity, plain-language, consistency, heuristic-evaluation]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Nielsen heuristic — baseline usability expectation that violations will degrade any product experience"
---

# UX-514 — Match Between System and the Real World

**Category:** Usability Heuristics · Language & Conventions
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌────────────────────────────────────────────────────────────┐
│ ✗ System language:                                         │
│   "Instantiate a new entity record"                        │
│   "Your auth token has expired"                            │
│   "NULL value in required field"                           │
│   "FK constraint violation"                                │
│                                                            │
│ ✓ Real-world language:                                     │
│   "Create a new contact"                                   │
│   "You've been signed out"                                 │
│   "Please fill in the required field"                      │
│   "This client already has an account — update instead?"   │
└────────────────────────────────────────────────────────────┘
```

---

## Context

Jakob Nielsen's Heuristic #2: "The system should speak the users' language, with words, phrases and concepts familiar to the user, rather than system-oriented terms. Follow real-world conventions, making information appear in a natural and logical order."

## What & Why

This heuristic addresses vocabulary, metaphor, and organization:

**Vocabulary**: use words users know from their domain. A finance user knows "invoice," "GL code," "cost center" — not "financial transaction entity" or "ledger record."

**Metaphors**: digital metaphors should map to real-world equivalents. "Trash" = recyclable bin. "File" = document. "Folder" = container.

**Logical order**: present information in the order users naturally encounter it, not in the order it's stored in the database.

## How to Implement

1. **Conduct user vocabulary research** — interview 5-8 users from the target domain and record the exact terms they use for key concepts. Build a glossary mapping system terms to user terms. For example, if finance users say "invoice" but the system says "billing document," every instance of "billing document" must be replaced. Aim for zero system-internal terminology visible to end users.
2. **Replace system terms with user-domain terms throughout** — search the entire UI for database column names, API field names, and engineering jargon that leaked into labels. Common violations: "entity" instead of "contact," "record" instead of "account," "instantiate" instead of "create," "null" instead of "empty." Flag any label that a non-technical user would need to Google.
3. **Write error messages in plain language** — no error codes, no technical terms, no stack traces. Every error message should answer three questions: what happened, why it happened, and what the user can do next. "FK constraint violation on account_id" becomes "This client already has an account — would you like to update it instead?"
4. **Use familiar metaphors over novel ones** — trash cans, folders, bookmarks, and shopping carts work because users already understand them. Inventing a new metaphor (e.g., "capsule" for a saved search) forces users to learn your vocabulary. Only introduce new metaphors when no existing one fits.
5. **Order information by natural encounter sequence** — present fields and data in the order users think about them, not the order the database stores them. On an invoice: date, vendor, line items, total. In a report: summary, then supporting detail. Test by asking users to describe the information they expect to see and in what order.
6. **Validate all UI copy with domain users** — have 3 representative users read every label, tooltip, and description aloud. If they pause, rephrase, or ask "what does this mean?", the copy fails the heuristic. Schedule this review at least once per release cycle.

## Sources

- Jakob Nielsen — 10 Usability Heuristics #2 (nngroup.com)
- Don Norman — The Design of Everyday Things
