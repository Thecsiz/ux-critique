---
id: UX-356
title: "Uniform Connectedness: Use Visual Links to Define Object Identity"
category: Gestalt Principles
subcategory: Connectedness
tags: [element-connectedness, consistency, proximity, design-systems]
practicality: 4
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Uniform connectedness is the strongest grouping cue after enclosure — applies to linked elements"
---

# UX-356 — Uniform Connectedness: Use Visual Links to Define Object Identity

**Category:** Gestalt Principles · Element Connectedness
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
UNIFORM CONNECTEDNESS — shared visual properties define object identity

LIST ITEM as single object:
  ┌───────────────────────────────────────────┐
  │ [Avatar]  Name           Role    [Action] │  ← All on same background
  │           email@co.com                    │    = one object
  └───────────────────────────────────────────┘

WITHOUT connectedness — elements feel separate:
  [Avatar]  Name           Role    [Action]
            email@co.com
  ← No enclosure, inconsistent line breaks, unclear what's one "row"

CONNECTED MULTI-PART COMPONENT:
  Label ──────────── Field ──────────── [Helper text]
    All share a connecting line or background:
  ┌─────────────────────────────────────────────┐
  │ Password  [●●●●●●●●●●●]  Must be 8+ chars  │  ← One input object
  └─────────────────────────────────────────────┘

BREADCRUMB — connectedness via consistent separator:
  Home  ›  Products  ›  Laptops  ›  MacBook Pro
         ↑ same separator style = uniform connection between breadcrumb nodes
```

---

## Context

Uniform Connectedness is Palmer and Rock's extension of Gestalt — elements that share a uniform visual property (same background, connected by a line, same border) are perceived as a single object. This is one of the most powerful perceptual grouping principles for defining the boundaries of complex UI components.

Unlike Common Region (which uses enclosure), Uniform Connectedness works through shared surface or connecting element rather than bounding box.

---

## What & Why

Complex UI components (list items, form fields, cards with metadata) consist of multiple elements that must be perceived as a single interactive unit. Uniform Connectedness achieves this through:

1. **Shared background** — All sub-elements sit on the same colored or tinted surface
2. **Connecting line** — An underline, border, or edge connects the disparate parts
3. **Uniform property** — All parts share the same border-radius, shadow, or visual treatment

This makes the component feel like one "thing" rather than a collection of nearby elements — critical for interactive components where the hit area and identity must be clear.

---

## How to Implement

1. **Background-based connectedness** — Apply a shared background to all elements of a component:
```css
.list-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: var(--color-surface); /* Shared = one object */
  border-radius: 8px;
}
/* Avatar, name, role, action all sit on this background */
```

2. **Input field connectedness** — Connect label, input, and helper text as one object:
```css
.field-group {
  border: 1px solid var(--color-border);
  border-radius: 6px;
  padding: 12px;
}
/* All sub-elements inside share this enclosure */
```

3. **Separator-based connectedness** — In breadcrumbs, navigation, and segmented controls, consistent separators (›, |, /) create a visual chain that defines the set as one connected thing.

4. **Hover state confirmation** — The hover state of a component should highlight ALL connected sub-elements simultaneously — confirming to the user that they constitute one interactive unit.

5. **Focus indication** — When a component receives keyboard focus, the focus ring should surround the entire component (all connected elements), not just one sub-element.

---

## Sources

- S. E. Palmer and I. Rock — "Rethinking perceptual organization" (1994) — Uniform Connectedness
- Don Norman — The Design of Everyday Things (object identity)
- WCAG 2.1 SC 2.4.7 — Focus Visible (w3.org/WAI)
- Nielsen Norman Group — "List Components" (nngroup.com)
