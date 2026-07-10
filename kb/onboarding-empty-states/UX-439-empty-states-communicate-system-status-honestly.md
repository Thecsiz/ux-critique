---
id: UX-439
title: Empty States — Communicate System Status Honestly
category: Onboarding & Empty States
subcategory: Empty States
tags: [empty-state, feedback, transparency, onboarding]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Empty states are the first thing new users see — they set expectations and drive first actions"
---

# UX-439 — Empty States — Communicate System Status Honestly

**Category:** Onboarding & Empty States · Empty States
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Ambiguous empty state:
  ┌─────────────────────────────┐
  │  Reports                    │
  │                             │  ← user thinks: bug? no data? wrong filter?
  └─────────────────────────────┘

✓ Honest empty state:
  ┌────────────────────────────────────────────┐
  │  Reports                                   │
  │                                            │
  │    📄 No reports yet                       │
  │    Create your first report to start       │
  │    tracking performance.                   │
  │                                            │
  │    [Create Report]                         │
  └────────────────────────────────────────────┘
```

---

## Context

Blank views are confusing. Users can't tell whether they're looking at an empty state, a loading failure, a filter with no results, or a permissions issue. Every empty view needs to clearly communicate what state the system is in.

## What & Why

Empty states should answer:
1. **Why is it empty?** (No data yet / No results for filter / You don't have access)
2. **Is this normal?** (First-run vs. unexpected)
3. **What should I do?** (Create first item / Change filter / Contact admin)

Types of empty states to differentiate:
- **First-run** (nothing created yet): encouraging, with a clear first action
- **Filtered empty** (filter returned nothing): explain the filter, offer to clear it
- **Search empty** (no matches): show the search term, suggest alternatives
- **Error empty** (failed to load): show error and retry

Honest communication about state is Nielsen's heuristic #1: visibility of system status.

## How to Implement

1. **Use a relevant illustration or icon** — choose imagery specific to the content type: an empty folder for documents, a blank chart for analytics, a person icon for contacts. Avoid generic "empty box" illustrations that say nothing about context. Size the illustration at 120-200px to be visible without dominating the space.
2. **Write a heading that states what is empty in 3-5 words** — "No reports yet," "No matching contacts," "No pending approvals." The heading should immediately tell the user what content this area normally contains. Avoid vague headings like "Nothing here" or "It's empty" that don't communicate the content type.
3. **Add supporting text explaining why it is empty and what to do** — "Create your first report to see it here" for first-run states. "Try adjusting your search terms" for no-results states. "You don't have permission to view these records — contact your admin" for access-restricted states. Every empty state should answer: why is it empty, and what should I do next?
4. **Include one primary CTA for the most likely next step** — a single, prominent button: "Create report," "Import contacts," "Clear filters." Avoid offering 3+ actions — the empty state should guide, not overwhelm. The CTA should be the same action the user would take from the populated view's primary action button.
5. **Make search and filter empty states context-specific** — include the user's search term in the message: "No results for 'Q4 Budget'" so they can verify their query. For filtered views, show which filters are active and how many total records exist unfiltered: "0 of 1,247 contacts match your filters."
6. **Offer filter recovery actions** — when empty state results from active filters, include "Clear all filters" as a secondary action next to the primary CTA. Show the active filter count and allow removing individual filters directly from the empty state view. This prevents users from feeling trapped by their own filter selections.

## Sources

- Nielsen Norman Group — Empty States (nngroup.com)
- Nielsen Norman Group — Visibility of System Status (nngroup.com)
