---
id: UX-219
title: Consistent Date and Number Formatting
category: Enterprise & B2B Patterns
subcategory: Data & Export
tags: [filtering, data-visualization, typography, accessibility, consistency]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Enterprise-critical pattern — required for any B2B product handling roles, data, or compliance"
---

# UX-219 — Consistent Date and Number Formatting

**Category:** Enterprise & B2B Patterns · Data Display
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
DATE FORMATTING RULES
┌─────────────────────────────────────────────────────────────────┐
│ Context              Format              Example                │
│ ─────────────────────────────────────────────────────────────── │
│ Relative (recent)    Relative            "2 minutes ago"        │
│ Same week            Day + time          "Tuesday at 2:30 PM"   │
│ Same year            Month day           "Mar 15 at 2:30 PM"    │
│ Different year       Full date           "Mar 15, 2024"         │
│ Tables (sortable)    ISO-like            "2024-03-15"  or       │
│                      Unambiguous         "Mar 15, 2024"         │
│ Form inputs          User locale         MM/DD/YYYY or picker   │
└─────────────────────────────────────────────────────────────────┘

NUMBER FORMATTING
│ Currency:   $1,234.56   (never: $1234.56 or $1,234.5)          │
│ Percentage: 87%  (in text) / 87.3% (in tables requiring detail)│
│ Large nums: 1.2M, 45K   (in dashboards) / full in exports      │
└─────────────────────────────────────────────────────────────────┘
```

---

## Context
Any enterprise application displaying dates, times, currency, or numeric data — which is essentially all of them. Inconsistent formatting is one of the most common data quality perception problems in enterprise software.

## What & Why
Date and number formatting errors erode trust in data. When "03/04/2024" appears in one view and "April 3" in another, users wonder if they're looking at the same date. When "$1234.56" appears next to "$1,234.56" in a table, users question data integrity.

Formatting inconsistency in enterprise products is extremely common because:
- Different engineers implement formatting independently
- Copy from external APIs often arrives in ISO format and is displayed raw
- Different screens were built by different teams with different conventions

The rules are not complex — the challenge is consistency:

**Dates**: Never use ambiguous formats (03/04 = March 4 in US, April 3 in Europe). Use either ISO 8601 (2024-03-15) for sortable/technical contexts, or unambiguous month names ("Mar 15, 2024") for display. Relative dates ("2 hours ago") humanize recent timestamps.

**Numbers**: Currency always includes currency symbol and exactly 2 decimal places. Large numbers use abbreviations (1.2M) in dashboards and headlines, full precision in data tables and exports. Percentages are integers unless precision is required.

**Locale awareness**: International enterprise teams need locale-appropriate formatting. Build formatting through a single utility (Intl.NumberFormat, Intl.DateTimeFormat) parameterized by user locale — never hardcode formatting.

## How to Implement
1. **Build formatting utilities** — `formatDate(date, context)`, `formatCurrency(amount, currency)`, `formatNumber(num, precision)` — one location, used everywhere. Detect user locale automatically from browser settings and allow manual override in account preferences.
2. **Use Intl.DateTimeFormat and Intl.NumberFormat** — for locale-aware output. Detect user locale automatically from browser settings and allow manual override in account preferences.
3. **Define context rules** — relative for recent, contextual for same-year, full for historical. Apply this consistently across all similar interfaces in the application to build predictable user expectations.
4. **Create a formatting style guide** — document every context and its format rule. Detect user locale automatically from browser settings and allow manual override in account preferences.
5. **Audit existing screens** — find and migrate all raw/inconsistent formatting. Include timestamp, user identity, action type, affected entity, and before/after values for every logged event.
6. **Add linting or a shared component** — date/number display components that enforce correct formatting. Detect user locale automatically from browser settings and allow manual override in account preferences.
7. **For tables** — right-align numbers, use monospace font for numeric columns if values need digit alignment. Allow users to resize, reorder, and toggle column visibility, persisting their layout preferences across sessions.

## Sources
- Nielsen Norman Group: Date Formats in UI — nngroup.com/articles/date-formats
- Apple Human Interface Guidelines: Dates and times — developer.apple.com/design/human-interface-guidelines/typography
- Atlassian Design System: Date and time formatting — atlassian.design/foundations/date-time
