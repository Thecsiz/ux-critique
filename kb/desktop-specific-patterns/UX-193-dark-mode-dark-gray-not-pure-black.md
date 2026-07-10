---
id: UX-193
title: Dark Mode — Dark Gray, Not Pure Black
category: Desktop-Specific Patterns
subcategory: Visual Design
tags: [color, visual-hierarchy, accessibility, contrast]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard desktop interaction pattern — expected by all users of keyboard-and-mouse interfaces"
related:
  - id: UX-318
    type: complements
---

# UX-193 — Dark Mode — Dark Gray, Not Pure Black

**Category:** Desktop-Specific Patterns · Visual Design
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ PURE BLACK (bad)                 ✓ DARK GRAY (correct)
┌──────────────────────┐           ┌──────────────────────┐
│ bg:  #000000         │           │ bg:  #1a1a1a          │
│ card: #1a1a1a        │           │ card: #242424         │
│ text: #ffffff        │           │ text: #e8e8e8         │
│                      │           │                       │
│  ████ High contrast  │           │  ████ Softer, layered │
│  glare, eye strain   │           │  Depth visible [1]    │
│  no elevation cues   │           │  Elevation: lighter   │
└──────────────────────┘           └──────────────────────┘
[1] elevation expressed as lightness steps in dark mode
```

---

## Context
Any application implementing a dark color scheme. This applies to both dedicated dark-mode products and light/dark theme switchers.

## What & Why
The intuitive assumption is that dark mode means black backgrounds (#000000). This is wrong in practice. Pure black creates several problems:

**OLED halation**: On OLED displays, pure white text on pure black creates a "bloom" effect — text appears to glow or bleed at the edges. This is a rendering artifact caused by the extreme contrast differential.

**Contrast overload**: WCAG requires 4.5:1 contrast for body text. White (#ffffff) on black (#000000) is 21:1 — vastly exceeding the threshold. While technically "accessible," extreme contrast in prolonged reading causes eye fatigue. The optimal contrast ratio for extended reading is 7–12:1.

**No elevation expression**: In Material Design's dark mode theory, elevation is expressed through lightness — higher surfaces are lighter. If the base is #000000, the first elevation step (#1a1a1a) is near-invisible. The entire elevation system collapses.

The correct approach: use dark gray as the base (`#1a1a1a` to `#121212` range), with surfaces elevated through progressively lighter gray steps. Text color is off-white (`#e8e8e8` to `#f5f5f5`) rather than pure white. This is the approach used by macOS, Material Design 3, and all major design systems.

macOS uses `#1e1e1e` for the base window color. Material Design 3 specifies `#141218` as the dark mode surface. Neither is black.

## How to Implement
1. **Set base background to** — `#1a1a1a` (or in the `#111–#1e1e1e` range). Apply this consistently across all similar interfaces in the application to build predictable user expectations.
2. **Express elevation through lightness** — each surface layer up is `+0a0a0a` (approximately) lighter than the layer below. Allow user to choose preferred position and persist that preference across sessions.
3. **Set default body text to off-white** — `#e8e8e8` to `#f0f0f0` (target 10–14:1 contrast against base). Base defaults on analytics of the most common user selections, not team assumptions or edge cases.
4. **Avoid `#000000` and `#ffffff`** — in dark mode component values — use semantic tokens that map to the correct dark-mode primitives. Limit functional colors to 5-7 distinct hues and verify all meet WCAG AA contrast ratios of 4.5:1 for text.
5. **Test on OLED displays** — for bloom/halation artifacts — reduce contrast if visible. Apply this consistently across all similar interfaces in the application to build predictable user expectations.
6. **Validate minimum contrast** — all text must still meet WCAG AA (4.5:1 for body, 3:1 for large text). Detect user locale automatically from browser settings and allow manual override in account preferences.

## Sources
- Google Material Design 3: Dark theme — m3.material.io/styles/color/dark-theme
- Apple Human Interface Guidelines: Dark Mode — developer.apple.com/design/human-interface-guidelines/dark-mode
- Nielsen Norman Group: Dark Mode UX — nngroup.com/articles/dark-mode
