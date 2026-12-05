---
id: UX-392
title: Affordances — Make Interaction Cues Visible
category: Interaction Patterns
subcategory: Selection & Input
tags: [affordance, discoverability]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard interaction convention — users expect this behavior in all interactive interfaces"
---

# UX-392 — Affordances — Make Interaction Cues Visible

**Category:** Interaction Patterns · Affordances & Signifiers
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ No affordance (mystery):          ✓ Clear affordance:
┌──────────────────┐               ┌──────────────────┐
│  Project Name    │               │  Project Name  ✎ │
│  Acme Corp       │               │  Acme Corp       │
│                  │               │  ─────────────── │
│  (click to edit?)│               │  (underline + pen│
└──────────────────┘               │   icon = editable)│
                                   └──────────────────┘
[1] Edit icon appears on hover to signal editability
```

---

## Context

Don Norman's concept of affordances distinguishes between what an object can do (affordance) and the cues that communicate that (signifier). In digital UI, the gap between hidden interactivity and user discovery is a direct source of frustration.

## What & Why

An affordance in UI design is a visual or behavioral cue that suggests an element is interactive and how to interact with it. Without affordances:
- Users don't click things that could be clicked
- Users click things that can't be clicked
- Power features go undiscovered
- Users feel the product is broken or unintuitive

Examples of strong affordances:
- Underlined blue text → clickable link
- Button-shaped element with shadow/border → pressable
- Drag handle (⠿) → draggable
- Pencil icon → editable
- Cursor changes → interaction type signal

## How to Implement

1. **Use conventional signals** — don't reinvent what blue underline, button shape, or cursor means. Violations of this rule should be flagged in design reviews as high-priority issues.
2. **Hover states** — reveal edit icons, action buttons, or drag handles on hover. Always pair icons with text labels for accessibility and clarity.
3. **Cursor changes** — `cursor: pointer` for clickable, `cursor: grab` for draggable. Apply this consistently across all instances in the interface to build user expectations.
4. **Structural signifiers** — form field appearance (border/background) signals "type here.". Default to the sort order that serves the most common use case and allow user override.
5. **Consistent treatment** — all editable fields look the same; all clickable items look the same. Apply this consistently across all instances in the interface to build user expectations.
6. **Test with users** — ask "which of these can you click?" to identify missing affordances.

## Sources

- Don Norman — The Design of Everyday Things
- Nielsen Norman Group — Affordances: Signifiers, Not Just Affordances (nngroup.com)
