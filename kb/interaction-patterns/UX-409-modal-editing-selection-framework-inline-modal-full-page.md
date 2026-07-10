---
id: UX-409
title: Modal Editing Selection Framework (Inline / Modal / Full Page)
category: Interaction Patterns
subcategory: Selection & Input
tags: [affordance, modal, layout, forms]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard interaction convention — users expect this behavior in all interactive interfaces"
---

# UX-409 — Modal Editing Selection Framework (Inline / Modal / Full Page)

**Category:** Interaction Patterns · Editing Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Inline edit (1–2 fields):
  ┌────────────────────────────┐
  │ Name: [Acme Corp_________] │ ← click field → edit in place
  └────────────────────────────┘

Modal (3–6 fields, quick task):
  ╔══════════════════════════╗
  ║ Edit Contact             ║
  ║ Name: [______________]   ║
  ║ Email: [______________]  ║
  ║ Phone: [______________]  ║
  ║ [Cancel]  [Save]         ║
  ╚══════════════════════════╝

Full page (complex, many fields):
  /contacts/123/edit  → full edit form
```

---

## Context

The choice between inline editing, modal editing, and full-page editing is one of the most consequential UI pattern decisions. The wrong choice creates friction for the most common editing scenarios.

## What & Why

**Use inline editing when**:
- 1–2 fields being updated
- The edit is quick and the context (surrounding page) should remain visible
- The change is obvious (rename, status toggle)

**Use a modal when**:
- 3–6 fields, grouped into a logical task
- The user doesn't need the page context during editing
- The action is focused (add contact, set dates)

**Use a full page when**:
- Many fields (7+)
- Complex relationships between fields
- Long forms with sections, tabs, or conditional fields
- The record is the primary object of work

**Never**: nest modals (modal inside modal). Use full page instead.

## How to Implement

1. **Map editing tasks to field count and complexity** — before choosing the pattern. Apply this consistently across all instances in the interface to build user expectations.
2. **Inline**: click to activate, Enter to save, Escape to cancel. Show a save button for clarity.
3. **Modal** — centered overlay, 400–600px wide. Dismiss on Escape or overlay click (with dirty state check). Apply this consistently across all instances in the interface to build user expectations.
4. **Full page** — dedicated route with URL, breadcrumb back navigation, full form layout. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
5. **Consistency** — the same type of edit should use the same pattern throughout the app. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Modals (nngroup.com)
- Nielsen Norman Group — Inline Editing (nngroup.com)
- Baymard Institute — Form UX (baymard.com)
