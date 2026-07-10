---
id: UX-345
title: "Proximity: Group Related Elements with Consistent Spatial Density"
category: Gestalt Principles
subcategory: Proximity
tags: [proximity, density, layout, whitespace]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: mixed
practicality_reason: "Proximity is the strongest grouping cue — every layout with related elements relies on spacing"
related:
  - id: UX-432
    type: complements
  - id: UX-304
    type: contradicts
  - id: UX-343
    type: contradicts
  - id: UX-403
    type: complements
  - id: UX-344
    type: contradicts
---

# UX-345 — Proximity: Group Related Elements with Consistent Spatial Density

**Category:** Gestalt Principles · Proximity
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
SPATIAL DENSITY — proximity through consistent internal spacing

INCONSISTENT density (confusing):
  Title A        ← starts a group?
  
  Item 1         ← belongs to A?
  Item 2
  
  Title B        ← starts a new group?
  Item 3
  Item 4         ← spacing isn't clearly different from above

CONSISTENT density (clear grouping):
  Title A
  Item 1         ← dense (8px gaps within group)
  Item 2         ← dense
                 
  ←── spacer (32px) ───►
  
  Title B
  Item 3         ← dense (8px gaps — same as above)
  Item 4         ← dense

  The contrast between within-group density (8px)
  and between-group space (32px) = ratio 4:1 = clear grouping
```

---

## Context

Proximity's grouping power depends not on absolute spacing but on the **ratio** of within-group spacing to between-group spacing. Elements feel grouped when they are significantly closer to each other than to elements in other groups. "Consistent spatial density" means applying uniform spacing within groups and uniform (larger) gaps between groups — creating a legible rhythm.

This is the foundational proximity entry — the general principle from which all specific applications derive.

---

## What & Why

Proximity fails when:
- Within-group and between-group spacings are similar (the eye can't distinguish groups)
- Inconsistent within-group spacings create sub-groups that weren't intended
- Large gaps within a group (broken proximity) suggest items don't belong together

A consistent spatial density system:
1. Defines within-group spacing (e.g., 8px)
2. Defines between-group spacing (e.g., 32px)
3. Applies these consistently throughout the layout

The ratio between these two values creates the grouping signal strength. Minimum recommended ratio: 2:1. Strong grouping: 3:1 or 4:1.

---

## How to Implement

1. **Define a spacing scale** — Use a defined spacing scale (4px base: 4, 8, 12, 16, 24, 32, 48, 64) and map each level to a semantic role:
   - 4–8px: within-component (icon to label)
   - 12–16px: within-group (field to field in a form)
   - 24–32px: between-groups (section to section)
   - 48–64px: between-page-sections

2. **Enforce via design tokens:**
```css
:root {
  --space-within-component: 8px;
  --space-within-group: 16px;
  --space-between-groups: 32px;
  --space-between-sections: 64px;
}
```

3. **Audit spacing ratios** — Measure the smallest gap between unrelated elements and the largest gap within a related group. If they're close, the grouping signal is weak.

4. **Whitespace is not decoration** — Every space in a layout is a grouping signal. Treat it as a design decision, not the gap left over after placing elements.

5. **Responsive density** — Mobile layouts can use smaller spacings but must maintain the ratio. If mobile uses 12px between-group, within-group should be ≤ 6px.

---

## Sources

- Max Wertheimer — Gestalt proximity law (1923)
- Don Norman — The Design of Everyday Things
- Nielsen Norman Group — "White Space in Design" (nngroup.com)
