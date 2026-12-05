---
id: UX-389
title: Reducing Distance Between Intent and Action
category: Information Architecture
subcategory: Navigation Patterns
tags: [simplicity, navigation, progress-indicator]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Navigation is the skeleton of every multi-screen product — users must always know where they are"
---

# UX-389 — Reducing Distance Between Intent and Action

**Category:** Information Architecture · Navigation Efficiency
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌──────────────────────────────────────────────────────────────┐
│ ✗ Long path (high distance):                                 │
│   Home → Projects → Acme → Invoices → [+ New Invoice]        │
│   (4 clicks to reach the action)                             │
│                                                              │
│ ✓ Short path (low distance):                                 │
│   Global search: "new invoice" → [Create Invoice] ← direct   │
│   Context action: on Acme project page → [+ Invoice]         │
│   Quick-add: global [+ New] button → pick type               │
└──────────────────────────────────────────────────────────────┘
```

---

## Context

Every additional step between a user's intent and the completion of their goal adds friction, increases abandonment probability, and reduces user satisfaction. Navigation design should minimize this distance for the most frequent actions.

## What & Why

**Distance** in UX is the cognitive and mechanical effort between forming an intention and completing it. It includes:
- Click count
- Page loads / transitions
- Cognitive effort to navigate to the right location
- Required data entry before reaching the action

Reducing distance is the core promise of good information architecture. It applies to navigation structure, quick-action affordances, keyboard shortcuts, and contextual access.

Alan Cooper's principle of **excise elimination** (UX-401) is closely related: excise is work that serves the system's structure, not the user's goal.

## How to Implement

1. **Global "New" button** — universal quick-create action in the top nav or header ("+New" dropdown). Count the total navigation items visible at any level — more than 7 creates cognitive overload.
2. **Contextual action buttons**: "Add Invoice" appears on the Acme project page — not just on the Invoices list.
3. **Command palette / keyboard shortcuts** — power users jump directly to any action (⌘K). Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
4. **Search-driven navigation** — global search surfaces actions ("Create report…") not just records. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
5. **Shortcuts in empty states** — empty Invoices view shows "Create your first invoice" — not blank. Apply this consistently across all instances in the interface to build user expectations.
6. **Avoid mandatory navigation flows** — don't require visiting a settings page to configure something needed inline. Violations of this rule should be flagged in design reviews as high-priority issues.

## Sources

- Nielsen Norman Group — Reducing Interaction Cost (nngroup.com)
- Alan Cooper — About Face (indirect: excise elimination)
- Laws of UX — Fitts's Law (lawsofux.com)

---

## See Also

- [[UX-482-fittss-law-make-interactive-text-targets-large-and|UX-482 — Fitts's Law: Make Interactive Text Targets Large and Accessible (Reading Psychology)]]
- [[UX-403-fittss-law-size-and-proximity-of-action-targets|UX-403 — Fitts's Law: Size and Proximity of Action Targets (Interaction Patterns)]]
