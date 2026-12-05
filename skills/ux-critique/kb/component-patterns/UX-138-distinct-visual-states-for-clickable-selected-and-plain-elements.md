---
id: UX-138
title: Distinct Visual States for Clickable, Selected, and Plain Elements
category: Component Patterns
subcategory: Interaction States
tags: [feedback, affordance]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Interactive elements need visible state changes (hover, active, disabled) in every clickable UI"
---

# UX-138 — Distinct Visual States for Clickable, Selected, and Plain Elements

**Category:** Component Patterns · Interaction States
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Complete state vocabulary for a nav item:
┌──────────────────────────────────────────────────────────────┐
│  State         Visual Treatment                Example       │
│  ──────────────────────────────────────────────────────────  │
│  Default       Normal weight, muted text       Dashboard     │[1]
│  Hover         Background fill, pointer cur    Dashboard ◀   │[2]
│  Active/Press  Darker fill, slight scale       Dashboard ▐   │[3]
│  Selected/On   Brand color fill, bold text   ▌ Dashboard     │[4]
│  Disabled      Reduced opacity, no pointer    Dashboard      │[5]
│  Focus         Visible ring (keyboard nav)   [Dashboard]     │[6]
└──────────────────────────────────────────────────────────────┘

List with mixed element types — affordance clarity:
┌──────────────────────────────────────────────────────────────┐
│  Project Name     Status     Actions                         │
│  ────────────────────────────────────────────────────────    │
│  Acme Redesign    ● Active   [Edit] [Archive] [···]         │[7]
│  Beta Launch      ○ Draft    [Edit] [Archive] [···]         │
└──────────────────────────────────────────────────────────────┘
[1] Default: readable but not demanding attention
[2] Hover: subtle fill confirms clickability preemptively
[3] Active: physical press feedback
[4] Selected: persistent brand color — "you are here"
[5] Disabled: grayed, cursor changes
[6] Focus: ring visible only for keyboard users
[7] Buttons clearly interactive; text/status clearly non-interactive
```

---

## Context
Apply when building any interactive component: buttons, links, navigation items, list rows, cards, checkboxes, radio buttons, toggles. The full state vocabulary must be designed for every interactive element — missing states leave users uncertain and without feedback.

## What & Why
Interactive elements must communicate several distinct things through visual states:
1. **I am interactive** (affordance signal — default state)
2. **You are hovering over me** (hover state — confirms interactivity)
3. **I am being pressed** (active state — physical feedback)
4. **I am currently selected/on** (selected state — persistent status)
5. **I am unavailable** (disabled state — unavailability signal)
6. **I have keyboard focus** (focus state — accessibility requirement)

Don Norman's affordance concept (*The Design of Everyday Things*, 1988) establishes that visual properties must communicate action possibilities. Each state communicates a different aspect of the element's current interaction affordance.

Missing states create specific failure modes:
- **Missing hover state:** Users can't tell if an element is interactive before clicking
- **Missing selected state:** Users can't tell what is currently selected/active
- **Missing active state:** Clicks feel unresponsive — no feedback during press
- **Missing focus state:** Keyboard users are navigating blind (accessibility failure — WCAG 2.1 Level AA violation)
- **Missing disabled state:** Users don't understand why an action isn't working

The states must be visually distinct from each other. The common design failure is states that are too similar: hover and selected both use the same light blue fill, so users can't tell current selection from current hover position.

## How to Implement
1. **Design all 6 states for every interactive component.** Default, hover, active, selected/checked, disabled, focused. Don't ship components with missing states.
2. **Make hover and selected visually distinct.** Hover should be subtle (light fill); selected should be persistent and stronger (brand color fill, bold text, or indicator element). Users need to distinguish "I'm hovering here" from "this is currently selected."
3. **Implement the focus ring for all interactive elements.** It must be visible (min 3:1 contrast against adjacent colors per WCAG 2.1). Don't suppress `:focus-visible` without providing an alternative.
4. **Use CSS custom properties (tokens) for all states.** State colors should come from a design token system — changing "hover-fill" in one place updates all components.
5. **Test states in isolation and in combinations.** Hover + selected (hovering over the currently selected item) is a state that designers often miss.
6. **Keep disabled states visually consistent.** 38% opacity on the element, no pointer cursor, no hover state. Don't use different disabled treatments for different components.

## Sources
- Norman, D. — *The Design of Everyday Things* (1988/2013), Basic Books
- Google Material Design — "Interaction States" (m3.material.io/foundations/interaction/states)
- Apple Human Interface Guidelines — "Buttons" (developer.apple.com/design)
- W3C WCAG 2.1 — Success Criterion 2.4.7: Focus Visible
- Nielsen Norman Group — "Disabled Buttons" (nngroup.com)
