---
id: UX-183
title: 8pt Grid Spatial System
category: Design Systems & Tokens
subcategory: Spacing & Layout
tags: [grid, layout, design-tokens]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Consistent spacing is the foundation of visual order — affects readability of every screen"
---

# UX-183 — 8pt Grid Spatial System

**Category:** Design Systems & Tokens · Spacing & Layout
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
SPACING SCALE (8pt base)
├─ space-1 =  4px  (0.5×) — tight inline gaps, icon padding        ████
├─ space-2 =  8px  (1×)   — base unit, small gaps                  ████████
├─ space-3 = 12px  (1.5×) — compact component padding              ████████████
├─ space-4 = 16px  (2×)   — standard component padding             ████████████████
├─ space-6 = 24px  (3×)   — section spacing                        ████████████████████████
├─ space-8 = 32px  (4×)   — layout regions                         ████████████████████████████████
└─ space-12= 48px  (6×)   — page-level sections

COMPONENT EXAMPLE                    [1] consistent multiples of 8
┌──────────────────────────────────┐
│ ← 16px →  Label text   ← 16px → │  height = 40px (5×8)
└──────────────────────────────────┘
```

---

## Context
Any design system that needs to communicate spatial decisions across design and engineering without constant negotiation. The moment a designer specifies `margin: 13px` and an engineer asks "why not 12 or 16?" — that's the problem this solves.

## What & Why
The 8pt grid system establishes a base unit of 8px (or 4px for a sub-grid) and restricts all spacing, sizing, and layout values to multiples of that unit. The result is a system where all spatial decisions are derivable from a shared vocabulary: 8, 16, 24, 32, 40, 48, 64...

Why 8? Most modern screens (and all retina/HiDPI displays) scale content at factors of 2×. A 4px base unit divides evenly across all common display densities. 8px is a large enough unit that the scale doesn't become unwieldy, and small enough that the increments feel fine-grained where needed.

The human perceptual benefit: spacing relationships that follow a consistent multiplier system feel intentionally rhythmic rather than arbitrary. Designs that violate the grid feel "off" even when viewers can't articulate why. Studies in visual perception (Gestalt principles) show that proximity relationships are interpreted as meaning — elements 8px apart feel more related than elements 24px apart. Consistent use of these steps ensures the visual hierarchy communicates correctly.

Material Design 3, Apple HIG, Atlassian, and Salesforce Lightning all use 8pt-based spatial systems. The consistency across industry creates cross-team legibility: engineers trained on any of these systems understand the spacing vocabulary immediately.

## How to Implement
1. Define your base unit: 8px standard, with 4px allowed for sub-unit cases (icon-to-label gaps, tight badge padding)
2. Create a spacing scale as named tokens: `space-1=4`, `space-2=8`, `space-3=12`, `space-4=16`, `space-5=20`, `space-6=24`, `space-8=32`, `space-10=40`, `space-12=48`, `space-16=64`
3. Document which steps are for which purposes: inner padding (4–16), component gaps (8–24), section spacing (24–48), page layout (32–64+)
4. Update all components to use spacing tokens — no raw pixel values except where aliased through tokens
5. Create a Figma nudge preset: set Figma's nudge amount to 8px (shift+arrow) for grid-aligned dragging
6. Run a spacing audit: find all non-8pt values and either justify or migrate them

## Sources
- Google Material Design: Spacing system — m3.material.io/foundations/layout/understanding-layout
- Apple Human Interface Guidelines: Layout — developer.apple.com/design/human-interface-guidelines/layout
- Salesforce Lightning Design System: Spacing — lightningdesignsystem.com/design-tokens
