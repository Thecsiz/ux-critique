---
id: UX-081
title: "Affordance Clarity: Make Interactivity Self-Evident"
category: Cognitive Load
subcategory: Perceptual Processing
tags: [affordance, engagement, visual-hierarchy, discoverability, simplicity]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Perceptual processing constraints affect every user scanning any visual interface"
related:
  - id: UX-117
    type: complements
---

# UX-081 — Affordance Clarity: Make Interactivity Self-Evident

**Category:** Cognitive Load · Perception
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Flat design — unclear affordances     ✓ Clear affordances
┌───────────────────────────────┐       ┌───────────────────────────────┐
│  Name                         │       │  Name                         │
│  John Smith                   │ [1]   │  ┌─────────────────────────┐ │
│                               │       │  │ John Smith              │ │ [2]
│  Save Changes                 │ [3]   │  └─────────────────────────┘ │
│                               │       │                               │
│  (Is "Name" editable?         │       │  ╔═══════════════════════╗   │
│   Is "Save" clickable?        │       │  ║   Save Changes        ║   │ [4]
│   No visual cues.)            │       │  ╚═══════════════════════╝   │
└───────────────────────────────┘       └───────────────────────────────┘

[1] Plain text — looks like a label, not an input
[2] Input field with border — clearly editable
[3] Plain text — looks like a label, not a button
[4] Raised/bordered button — clearly interactive
```

---

## Context
Apply to every interactive element in a UI: buttons, links, inputs, toggles, dropdowns, draggable items, and expandable sections. Affordance clarity is foundational — if users can't identify what's interactive, nothing else in the design matters.

## What & Why
An **affordance** (Don Norman, The Design of Everyday Things, 1988) is a property of an object that suggests how it should be used. A door handle affords pulling; a flat plate affords pushing. In UI design, visual affordances are the design cues that communicate "this is clickable," "this is editable," "this is draggable."

**Perceived affordances** are what matter in UI: the visual signals that cause users to correctly identify what's interactive. A button that looks like a button will be clicked. Text that looks like text will be read, not clicked.

**The cognitive load connection:** When affordances are unclear, users must consciously evaluate every element: "Can I click this? Is this a link? Is this field editable?" This deliberate evaluation is System 2 processing — effortful and fatiguing. Clear affordances allow System 1 recognition — instant and effortless.

**The flat design problem:** The visual design trend toward "flat" UI eliminated many affordance signals (drop shadows, bevels, gradients) that had previously distinguished interactive from non-interactive elements. This increased the cognitive load of identifying what's clickable, contributing to what Nielsen Norman Group called "the death of affordances."

**Key affordance signals:**
- Buttons: visible border, background fill, or raised appearance
- Links: blue color, underline (or both), underline on hover
- Input fields: visible border or underline, background differentiation from surrounding content
- Toggles: switch shape, on/off state differentiation
- Draggable: drag handle icon (⠿), cursor change to grab
- Expandable: chevron/arrow indicator

## How to Implement
1. **Ensure buttons look like buttons.** Minimum: visible border or background fill. Best: sufficient contrast, consistent visual treatment across all buttons. Test by removing color — buttons should still look like buttons in grayscale.
2. **Ensure links look like links.** Underline links in body text at minimum. Pure color-differentiated links in text fail for color-blind users and can be missed by fast scanners. Hover state should provide clear feedback.
3. **Ensure inputs look like inputs.** Borders or filled backgrounds differentiate input fields from static text. Placeholder text alone is insufficient — it can look like completed content.
4. **Ghost buttons require careful context.** A button with only an outline (no fill) has weaker affordance than a filled button. Use filled buttons for primary actions; ghost buttons for secondary actions in contexts where the interactive nature is already established.
5. **Hover and focus states.** Interactive elements should visibly change state on hover (cursor change, color shift, underline) to provide confirmation that the element is interactive.
6. **Text links in tables and lists.** When an entire row or card is clickable, the affordance is easy to miss. Add a visible indicator: an arrow icon, a chevron, or a visible link color on the primary text.
7. **Cursor changes.** `cursor: pointer` on interactive elements signals clickability. `cursor: grab` on draggable elements. These are low-cost, high-value affordance reinforcements.
8. **Testing affordance clarity:** The "first click" test — show users a screenshot and ask where they would click to accomplish a task. If the correct element isn't immediately obvious, affordance is insufficient.

## Sources
- Don Norman — The Design of Everyday Things (2013)
- Nielsen Norman Group — Flat Design Best Practices (nngroup.com)
- Nielsen Norman Group — Affordances and Design (nngroup.com)
- Google Material Design — Interaction States (m3.material.io)
