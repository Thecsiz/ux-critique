---
id: UX-263
title: Group Related Form Fields With Section Headings
category: Forms & Input
subcategory: Form Layout
tags: [form-layout, proximity, information-architecture, chunking]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Form layout affects completion rates in any product with multi-field data entry"
related:
  - id: UX-086
    type: implements
---

# UX-263 — Group Related Form Fields With Section Headings

**Category:** Forms & Input · Form Layout
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
POOR — Ungrouped flat form:
┌──────────────────────────────────┐
│  First Name: [__________]        │
│  Last Name:  [__________]        │
│  Address:    [__________]        │
│  City:       [__________]        │
│  Credit Card:[__________]        │
│  Expiry:     [__________]        │
│  CVV:        [___]               │
└──────────────────────────────────┘

BETTER — Grouped with section headings:
┌──────────────────────────────────┐
│  Personal Information            │  ← section heading
│  ──────────────────────────────  │
│  First Name: [__________]        │
│  Last Name:  [__________]        │
│                                  │
│  Shipping Address                │  ← section heading
│  ──────────────────────────────  │
│  Address:    [__________]        │
│  City:       [__________]        │
│                                  │
│  Payment                         │  ← section heading
│  ──────────────────────────────  │
│  Card Number:[__________]        │
│  Expiry:     [____] CVV: [___]   │
└──────────────────────────────────┘
```

---

## Context

Miller's Law tells us working memory can hold roughly 7 ± 2 items. Long forms violate this limit. Chunking — grouping related items together — is the cognitive science basis for form section design. When users can see that "these 3 fields go together," they process them as a unit rather than as isolated tasks.

## What & Why

Section headings serve two functions: they reduce cognitive load by chunking related fields, and they create a table of contents that lets users navigate to the section they need. A form with 12 fields feels very different when organized into 3 named sections of 4 fields each.

Additionally, section headings communicate which fields are required together — users understand that "Payment" fields belong to one logical unit, making completion feel structured and achievable.

## How to Implement

1. **Group by information type** — Personal info, contact info, address, payment, preferences. Groupings should be logical, not arbitrary.
2. **Section heading hierarchy** — Use a heading level (H3 or H4) for section titles. Bold + larger than field labels, smaller than page title.
3. **Visual separator** — A divider line, extra vertical space, or a subtle background shift between sections reinforces grouping.
4. **4–6 fields per section** — If a section has more than 6–7 fields, consider splitting it.
5. **Don't over-section** — A form with 4 fields doesn't need section headings. This pattern applies to medium-to-long forms (6+ fields).
6. **Optional: accordion sections** — For very long forms, sections can collapse/expand. Only collapse by default if the section is optional or conditionally shown.
7. **Section progress** — For multi-section long forms, consider a completion indicator per section ("3/4 complete").

## Sources

- Baymard Institute — "Form Design Best Practices" (baymard.com)
- Luke Wroblewski — *Web Form Design: Filling in the Blanks*
