---
id: UX-135
title: Combobox / Autocomplete for Long-List Dropdowns
category: Component Patterns
subcategory: Form Controls
tags: [modal, autocomplete, search, forms]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Foundational UI component pattern present in nearly every digital product"
---

# UX-135 — Combobox / Autocomplete for Long-List Dropdowns

**Category:** Component Patterns · Form Controls
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT — Standard dropdown for long list
┌──────────────────────────────────────────────────────────────┐
│  Country [United States                              ▾]      │
│           ┌──────────────────────────────────────┐          │
│           │ Afghanistan                           │          │
│           │ Albania                               │          │
│           │ Algeria                               │          │
│           │ ...195 more countries...              │          │
│           └──────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘

✓ CORRECT — Combobox with type-to-filter
┌──────────────────────────────────────────────────────────────┐
│  Country [🔍 Type to search...                    ▾]   [1]  │
│           ┌──────────────────────────────────────┐          │
│           │ Recently used                         │   [2]   │
│           │  🕐 United States                     │          │
│           │  🕐 Canada                            │          │
│           │ ─────────────────────────────────     │          │
│           │ Showing 195 options — type to filter  │   [3]   │
│           └──────────────────────────────────────┘          │
│                                                              │
│  Country [🔍 Uni                                  ▾]        │
│           ┌──────────────────────────────────────┐          │
│           │ United Arab Emirates                  │   [4]   │
│           │ United Kingdom                        │          │
│           │ United States        ← selected       │          │
│           └──────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
[1] Text input + dropdown trigger — the combobox pattern
[2] Recent selections surfaced first — reduces scan time
[3] Item count shown — manages expectation before filtering
[4] Type-ahead filtering — reduces 195 items to relevant 3
```

---

## Context
Use whenever a dropdown list contains more than 7-10 items. Country selectors, timezone selectors, user assignment fields, category selectors, product lookups — any selection from a large, known set of values. Also applicable to multi-select fields where searching the option space is necessary.

## What & Why
Standard `<select>` dropdowns become unusable at scale. A dropdown with 195 country options requires users to scroll through a long list, memorize visual position, and re-scroll when wrong. The cognitive and motor cost is high.

The combobox (combining a text input with a dropdown list) solves this by enabling filtering. Users type any substring of the desired item and the list narrows instantly. The cognitive model shifts from "scroll and find" to "type and confirm" — a much more efficient retrieval strategy.

Nielsen Norman Group research on form usability consistently identifies long dropdown lists as a significant interaction cost. Comboboxes reduce task completion time for large-set selections by 50-80% compared to standard dropdowns.

Key design decisions:
- **Trigger behavior:** Should the list open on focus, or only when the user types? Open on focus for short lists; type-to-open for long lists with no natural browsing value.
- **Filter strategy:** Should filtering match from the start of the string or anywhere in the string? Contains-matching is almost always preferable for user flexibility.
- **Recent/popular items:** Surfacing recently used or frequently selected items at the top reduces the need to type for common choices.
- **Free input permission:** Some comboboxes allow values not in the list (free entry); others constrain to list items only. Document this clearly in the component.

## How to Implement
1. **Apply combobox to any dropdown with 8+ options.** This is not a strict threshold, but lists over 7 items benefit from search.
2. **Implement contains-filtering** (not prefix-only). "tates" should match "United States." Prefix-only filtering punishes users who don't know the exact beginning of the item name.
3. **Surface recently used items at the top.** Persist recent selections in localStorage or user profile. Most users repeatedly select the same values.
4. **Show the full list on empty state** (before typing). This allows browsing for users who don't know what they're looking for.
5. **Display a loading state for async options.** If options are fetched remotely, show a spinner in the dropdown while loading. Don't show an empty list.
6. **Handle keyboard navigation fully.** Arrow keys to navigate list items, Enter to select, Escape to close. Required for accessibility (WCAG 2.1 AA).
7. **Show item count when helpful.** "195 countries" before filtering, "3 matches" after, sets expectation and confirms filtering is working.

## Sources
- Nielsen Norman Group — "Drop-Down Menus vs. Select Menus" (nngroup.com)
- Nielsen Norman Group — "Combobox Pattern" (nngroup.com)
- Google Material Design — "Autocomplete" (m3.material.io/components/text-fields)
- W3C WAI — "Combobox Pattern" (w3.org/WAI/ARIA/apg/patterns/combobox)
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
