---
id: UX-506
title: Filter Categories — Appropriate, Predictable, and Prioritized
category: Search, Filter & Sort
subcategory: Filter Design
tags: [filtering, categorization, prioritization, discoverability]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Filter design applies to any product where users narrow results from a large collection"
---

# UX-506 — Filter Categories — Appropriate, Predictable, and Prioritized

**Category:** Search, Filter & Sort · Filter Design
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
✗ Inappropriate filters:
  Filter by: Created by (internal) | UUID | Last modified milliseconds

✓ User-meaningful filters (sorted by usefulness):
  Status    (most frequently used — top)
  Date range
  Assigned to
  Priority
  Tags
  ─────────
  Department (less frequently used — bottom)
  Source     (rarely needed)
```

---

## Context

Filter categories must be chosen and ordered based on how users actually think about and seek data — not based on what's easy to implement or what fields exist in the database. The wrong filter categories are invisible to users who can't predict what they'll find there.

## What & Why

Filter design principles:
1. **Appropriate**: filter dimensions should match how users mentally categorize the data
2. **Predictable**: users should be able to correctly predict what results a filter will return
3. **Prioritized**: most-used filters first; rarely-used filters last or hidden

Common mistakes:
- Technical fields (UUIDs, system timestamps) that mean nothing to users
- Missing obvious user-facing attributes (Status, Priority, Date)
- Over-filtering (20+ categories overwhelms)
- Under-filtering (no way to narrow large datasets)

## How to Implement

1. **Research user filtering behavior** — observe or survey users about how they search for records. Recruit 5-8 representative users for sufficient coverage of common patterns.
2. **Prioritize by usage** — put most-used filter categories at the top. Show the number of matching results updating in real-time as the user types or selects filters.
3. **Use user vocabulary** — "Status" not "record_state"; "Due date" not "deadline_timestamp.". Apply this consistently across all instances in the interface to build user expectations.
4. **Limit to 5–8 primary filter categories** — more can be hidden under "More filters.". Validate this threshold with real usage data and adjust based on observed behavior.
5. **Each filter value must be predictable** — "Active" should only return records that are active by the user's definition. Show the number of matching results updating in real-time as the user types or selects filters.
6. **Test with user tasks**: give users specific tasks ("find all overdue invoices for Acme") and observe which filters they try.

## Sources

- Nielsen Norman Group — Faceted Navigation (nngroup.com)
- Baymard Institute — Filtering UX (baymard.com)
