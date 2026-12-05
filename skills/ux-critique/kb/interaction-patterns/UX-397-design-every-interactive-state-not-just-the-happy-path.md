---
id: UX-397
title: Design Every Interactive State — Not Just the Happy Path
category: Interaction Patterns
subcategory: State & Feedback
tags: [feedback, design-thinking, error-messages, loading-states, empty-state]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard interaction convention — users expect this behavior in all interactive interfaces"
---

# UX-397 — Design Every Interactive State — Not Just the Happy Path

**Category:** Interaction Patterns · State Design
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Button states:
┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐
│  Default │  │  Hover   │  │ Pressed  │  │ Disabled │
└──────────┘  └──────────┘  └──────────┘  └──────────┘

┌──────────┐  ┌──────────┐  ┌──────────┐
│ Loading  │  │ Success  │  │  Error   │
│  ◌ Save  │  │ ✓ Saved  │  │ ✗ Failed │
└──────────┘  └──────────┘  └──────────┘

[1] Design and spec all 7 states before implementation
```

---

## Context

UI components don't live in a single state. Every interactive element has multiple states, and undesigned states either fall through to browser defaults (ugly, inconsistent) or to empty rendering (broken). Comprehensive state design is a prerequisite for polished products.

## What & Why

The **7 interactive states** every component needs:
1. **Default** — normal resting state
2. **Hover** — cursor over the element
3. **Focus** — keyboard/tab focus
4. **Active/Pressed** — being clicked
5. **Disabled** — not interactable
6. **Loading** — async operation in progress
7. **Error** — validation or system error

Most teams design the default state and forget the rest. This produces:
- Visual jarring when users tab through a form
- No feedback during async operations
- No explanation why a button is disabled
- Generic browser error styling

## How to Implement

1. **Create a state inventory** — at the start of each component: list every state it can occupy. Apply this consistently across all instances in the interface to build user expectations.
2. **Design disabled states with visual explanation** — (see UX-400 — tooltip on hover). Always pair icons with text labels for accessibility and clarity.
3. **Loading state on buttons** — replace label with spinner + "Saving…" to prevent double-submit. Test labels with 5 representative users — if any misinterpret the meaning, revise.
4. **Focus state** — must be visible for keyboard accessibility (high-contrast outline). Verify all color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for text.
5. **Error state** — inline, near the source, with a clear message and recovery path. Display error messages inline next to the relevant field, not in a generic banner at the top.
6. **Success state** — confirm the action completed; auto-dismiss after 2–3 seconds. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
7. **Document in Figma/Storybook** — each component should have all states visible. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Indicators, Validations, and Notifications (nngroup.com)
- Google Material Design — Interaction States (m3.material.io)
- Apple HIG — Visual Design (developer.apple.com/design)
