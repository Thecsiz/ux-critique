---
id: UX-399
title: Dirty State Indicators and Unsaved Change Warnings
category: Interaction Patterns
subcategory: State & Feedback
tags: [feedback, safety, forms]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard interaction convention — users expect this behavior in all interactive interfaces"
---

# UX-399 — Dirty State Indicators and Unsaved Change Warnings

**Category:** Interaction Patterns · State Management
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌────────────────────────────────────────────────────┐
│  Project Settings            ● Unsaved changes     │ ← [1]
├────────────────────────────────────────────────────┤
│  Name: [Acme Corp Redesign____________]            │
│  Status: [Active ▾]                                │
├────────────────────────────────────────────────────┤
│                            [Discard] [Save Changes]│
└────────────────────────────────────────────────────┘

Navigate away → "You have unsaved changes. Leave?"
[Stay on Page]  [Leave Without Saving]              [2]
```

---

## Context

Users edit forms, navigate away accidentally, or close browser tabs without saving. Losing work is one of the most frustrating UX experiences. Dirty state indicators and navigation warnings prevent data loss.

## What & Why

A **dirty state** exists when the user has made changes that haven't been saved. Two communication needs:
1. **While editing**: show the user there are unsaved changes (indicator in the UI)
2. **On navigate-away**: warn before discarding those changes

Without these patterns, users:
- Accidentally lose work by navigating away
- Are uncertain whether their changes were saved
- Re-enter data that was silently discarded

The alternative to explicit save+warning patterns is **autosave** (see UX-414 Optimistic UI), which eliminates the dirty state entirely by persisting changes in real-time.

## How to Implement

1. **Dirty state indicator**: subtle visual cue near the save button ("● Unsaved changes") when any field has been modified.
2. **Enable Save button** — only when changes exist (disabled when clean). Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
3. **Navigation warning** — `beforeunload` browser event + custom in-app interception. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
4. **Warning dialog** — two clear options: "Stay and Save" and "Leave Without Saving" (not "OK"/"Cancel"). Apply this consistently across all instances in the interface to build user expectations.
5. **Don't overuse** — only show warning when meaningful work would be lost. Violations of this rule should be flagged in design reviews as high-priority issues.
6. **Autosave as alternative**: if you implement autosave, remove the dirty state indicator and navigation warning — they're no longer needed.

## Sources

- Nielsen Norman Group — Preventing User Errors (nngroup.com)
- Nielsen Norman Group — Visibility of System Status (nngroup.com)
