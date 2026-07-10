---
id: UX-378
title: Breadcrumbs for Deep Navigation Hierarchies
category: Information Architecture
subcategory: Wayfinding
tags: [navigation, visual-hierarchy]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Wayfinding cues apply to any product where users navigate between sections or depth levels"
related:
  - id: UX-383
    type: complements
---

# UX-378 — Breadcrumbs for Deep Navigation Hierarchies

**Category:** Information Architecture · Wayfinding
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌──────────────────────────────────────────────────────┐
│  Home › Projects › Acme Corp › Invoices › INV-1042  │
│  [1]   [2]          [3]          [4]       [current] │
├──────────────────────────────────────────────────────┤
│  Invoice #INV-1042                                   │
│  ...                                                 │
└──────────────────────────────────────────────────────┘

[1] Each ancestor is a clickable link
[2] Current page label is plain text (not a link)
```

---

## Context

When applications have 3+ levels of hierarchy — organizations → projects → records → details — users lose track of where they are and how to get back. Breadcrumbs provide persistent wayfinding with minimal screen real estate.

## What & Why

Breadcrumbs answer two user questions: "Where am I?" and "How do I get back?" They are especially valuable when:
- Users arrive via deep links or search results, bypassing normal navigation paths.
- The app has 3+ hierarchy levels.
- Users frequently move between sibling records or parent contexts.

NNGroup research shows breadcrumbs are rarely the primary navigation mechanism, but they significantly reduce back-button dependency and help users build a correct mental model of the app's structure.

## How to Implement

1. **Show the full path**, not just the immediate parent. Each ancestor should be a clickable link.
2. **Last item (current page) is not a link** — it's plain text, visually differentiated.
3. **Use › or / as separators** — avoid ">" which may be read as "greater than" by screen readers.
4. **Place below the primary nav bar** and above the page title.
5. **Truncate long paths** on narrow viewports: show first + last items with ellipsis in between.
6. **Don't use breadcrumbs for flat architectures** (1–2 levels) — they add clutter without benefit.
7. **Supplement, don't replace** the primary navigation.

## Sources

- Nielsen Norman Group — Breadcrumb Navigation Increasingly Useful (nngroup.com)
- Nielsen Norman Group — Breadcrumbs: 11 Design Guidelines (nngroup.com)
