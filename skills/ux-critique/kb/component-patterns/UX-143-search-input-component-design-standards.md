---
id: UX-143
title: Search Input Component Design Standards
category: Component Patterns
subcategory: Form Controls
tags: [search, input-types, filtering, feedback, autocomplete]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Foundational UI component pattern present in nearly every digital product"
---

# UX-143 — Search Input Component Design Standards

**Category:** Component Patterns · Form Controls
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Standard search input anatomy:
┌──────────────────────────────────────────────────────────────┐
│  🔍  Search projects...                          [×] [⌘K]   │
│  [1]  [2]                                        [3]  [4]   │
└──────────────────────────────────────────────────────────────┘

Expanded state with results:
┌──────────────────────────────────────────────────────────────┐
│  🔍  acme                                               [×]  │
│  ──────────────────────────────────────────────────────────  │
│  PROJECTS                                                    │[5]
│   📁 Acme Redesign             Last edited 2h ago            │
│   📁 Acme Brand Guidelines     Last edited 3d ago            │
│  ──────────────────────────────────────────────────────────  │
│  FILES                                                       │[5]
│   📄 acme-logo-final.fig       In: Acme Redesign             │
│   📄 acme-color-tokens.json    In: Acme Brand                │
│  ──────────────────────────────────────────────────────────  │
│  Press ↵ to see all results                                  │[6]
└──────────────────────────────────────────────────────────────┘
[1] Search icon: universally recognized affordance signal
[2] Placeholder text: tells users what can be searched
[3] Clear button: appears when input has value — removes entry
[4] Keyboard shortcut: surfaces discoverability for power users
[5] Results grouped by type with category labels
[6] Footer hint: shows keyboard navigation affordance
```

---

## Context
Apply to any product with searchable content: app-wide command palettes, list-level search/filters, data table search bars, file search, knowledge base search. Every product beyond a single screen benefits from a well-designed search input.

## What & Why
Search is the interaction pattern with the highest return on investment in complex products. When users can find what they need through search, they bypass navigation friction entirely. Poor search design means users abandon the search and navigate manually — or abandon the product.

Nielsen's heuristic for "Recognition Rather Than Recall" (UX-127) is circumvented by search: if the user knows what they want but can't navigate to it, search converts recall of the item into a simpler interaction. But only if the search is discoverable, responsive, and accurate.

Key design standards:
1. **Discoverability:** The magnifying glass icon is the universal search affordance. Place it on the left of the input. Don't substitute novel icons.
2. **Placeholder copy:** "Search projects" tells users scope. "Search…" is too vague. "Find anything…" is slightly better but still vague.
3. **Real-time filtering:** Results should update as the user types, with a debounce of 150-300ms. Requiring an Enter press to search creates unnecessary friction for filtering use cases.
4. **Clear button:** Appears when input has content. Removes text and resets results to default state. Must be keyboard-accessible.
5. **Grouped results:** When search spans multiple content types, group results by type with category labels. Ungrouped mixed results are disorienting.
6. **Empty state:** When search returns no results, show an explanation and suggest alternatives. Never show a blank panel.

## How to Implement
1. **Position search consistently.** Global search belongs in the header, typically top-center or top-right. List-level search/filter belongs above the list. Don't bury search in secondary navigation.
2. **Show results while typing** (typeahead). Debounce API calls at 200-300ms. Show a loading indicator if results take >200ms.
3. **Highlight matched query terms in results.** Bold the matching substring in result labels — confirms the query was understood and helps users scan results.
4. **Group results by content type.** "Projects" / "Files" / "People" / "Actions" — grouped results are dramatically more scannable than flat mixed lists.
5. **Provide an empty state with suggestions.** "No results for 'acme redesn' — did you mean 'acme redesign'?" Or: "Try searching by project name, file name, or team member."
6. **Handle keyboard navigation.** Arrow keys to navigate results, Enter to open, Escape to close/clear. Required for accessibility and power user efficiency.
7. **Add keyboard shortcut discoverability.** Show the shortcut (⌘K, /) in or next to the search input. Power users will adopt it; it signals that the product respects efficiency.

## Sources
- Nielsen Norman Group — "Search: Visible and Simple" (nngroup.com)
- Nielsen, J. — "10 Usability Heuristics" (nngroup.com)
- Google Material Design — "Search" (m3.material.io/components/search)
- Apple Human Interface Guidelines — "Search Fields" (developer.apple.com/design)
- Nielsen, J. — *Usability Engineering* (1993), Academic Press
