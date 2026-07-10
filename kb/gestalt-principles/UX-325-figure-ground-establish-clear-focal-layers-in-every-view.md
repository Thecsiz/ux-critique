---
id: UX-325
title: "Figure-Ground: Establish Clear Focal Layers in Every View"
category: Gestalt Principles
subcategory: Figure-Ground
tags: [figure-ground, visual-hierarchy, elevation, attention, layout]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Figure-ground separation underlies all modal, overlay, and layered UI compositions"
related:
  - id: UX-322
    type: complements
---

# UX-325 — Figure-Ground: Establish Clear Focal Layers in Every View

**Category:** Gestalt Principles · Figure-Ground
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
THREE-LAYER FIGURE-GROUND MODEL

Layer 3 — Foreground (Figure): Interactive, highest contrast
  ┌──────────────────────┐
  │  PRIMARY CTA  ←─────────── Highest contrast, most prominent
  │  Modal dialog         │
  └──────────────────────┘

Layer 2 — Midground (Content): Readable, medium contrast  
  ┌──────────────────────────────────────┐
  │  Body text, card content, form fields │ ← Standard text contrast
  │  Navigation items                     │   Clear, not dominant
  └──────────────────────────────────────┘

Layer 1 — Background (Ground): Recessive, lowest contrast
  ┌─────────────────────────────────────────────────────┐
  │  Page background, decorative images, patterns        │ ← Recessive
  │  Supporting textures                                  │   doesn't compete
  └─────────────────────────────────────────────────────┘

↑ CLEAR LAYER SEPARATION = user knows exactly where to look
```

---

## Context

Every screen should have a clear, three-layer figure-ground structure: a recessive background, a readable content midground, and a prominent foreground with primary interactive elements. When these layers are well-defined, users navigate the UI with ease. When layers merge or compete, visual complexity increases and cognitive load follows.

This is the foundational Figure-Ground entry — the organizing principle that all other figure-ground entries elaborate.

---

## What & Why

Figure-Ground is the perceptual foundation of all visual hierarchy. It's not just about modals and hero images — it's about every layer of every screen. Well-designed UI has:

1. A clear **ground** that provides neutral context (page background, section fills)
2. A clear **content layer** where most interaction happens (readable, accessible, not dominant)
3. A clear **figure layer** where primary actions and critical information live (most prominent, highest contrast)

Without this three-layer structure, the UI is "flat" — not in the modern design aesthetic sense, but in the perceptual sense: everything is at the same visual altitude, nothing stands out, no one knows where to look.

---

## How to Implement

1. **Define your layer system explicitly:**
   - Background: `--color-bg` (page, panels)
   - Surface: `--color-surface` (cards, containers)
   - Elevated: `--color-elevated` (dropdowns, modals)
   - Overlay: `--color-overlay` (modal backdrops)

2. **Use elevation metaphors consistently** — Elements with higher z-index should also be visually "higher" (lighter in light mode, lighter in dark mode via tonal elevation).

3. **Reserve the highest contrast for primary actions** — If the most high-contrast element is a decorative illustration, you've inverted the hierarchy.

4. **Test with squint test** — Squint until the design blurs. Can you still see three distinct layers? If everything merges into one plane, the layers are not defined enough.

5. **Audit decorative elements** — Background illustrations, patterns, and images must be visually subservient (lower contrast, smaller scale) to content. If they compete, mute them.

---

## Sources

- Wolfgang Köhler — Gestalt Psychology (1929)
- Don Norman — The Design of Everyday Things
- Material Design 3 — Elevation system (m3.material.io)
- Nielsen Norman Group — "Visual Hierarchy and Layers" (nngroup.com)
