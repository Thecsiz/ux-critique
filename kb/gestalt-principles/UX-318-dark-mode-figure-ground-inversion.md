---
id: UX-318
title: "Dark Mode Figure-Ground Inversion"
category: Gestalt Principles
subcategory: Figure-Ground
tags: [figure-ground, color, contrast, accessibility, design-tokens]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Figure-ground separation underlies all modal, overlay, and layered UI compositions"
related:
  - id: UX-340
    type: complements
  - id: UX-193
    type: complements
---

# UX-318 — Dark Mode Figure-Ground Inversion

**Category:** Gestalt Principles · Figure-Ground
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
LIGHT MODE — Traditional figure-ground
┌────────────────────────────────┐
│ ░░░░░ (light background)       │ ← Ground
│  ┌──────────────────────────┐  │
│  │ ■■■ Card (white/light)   │  │ ← Figure (light on light — needs border/shadow)
│  │ Dark text on light card  │  │
│  └──────────────────────────┘  │
└────────────────────────────────┘

DARK MODE — Inverted figure-ground
┌────────────────────────────────┐
│ ▓▓▓▓▓ (dark background ~#121212)│ ← Ground (darker)
│  ┌──────────────────────────┐  │
│  │ ░░░ Card (slightly       │  │ ← Figure (lighter than bg)
│  │     lighter ~#1E1E1E)    │  │   No border/shadow needed —
│  │ Light text on dark card  │  │   tonal elevation creates separation
│  └──────────────────────────┘  │
└────────────────────────────────┘

COMMON DARK MODE MISTAKE:
  ▓▓ background #121212
  ▓▓ card #121212         ← Same tone = no figure-ground!
  white text reads, but card has no spatial presence
```

---

## Context

Figure-Ground is the perceptual principle by which viewers separate a visual scene into objects (figures) they focus on and a background (ground). In light mode, cards and containers typically use shadow or border to separate figure from ground. In dark mode, **tonal elevation** replaces these light-mode techniques — lighter dark tones float in front of darker ones.

Dark mode is not simply a color inversion. It requires a complete rethinking of how figure-ground relationships are established.

---

## What & Why

In dark mode, shadows become nearly invisible (dark shadow on dark background has no contrast). This means the primary figure-ground tool of light mode (drop shadows) fails. The correct dark mode technique uses **tonal elevation** — surfaces that are "higher" in the interface are lighter:

| Elevation Level | Material Dark | Apple Dark |
|---|---|---|
| Background | #121212 | #000000 |
| Surface (card) | #1E1E1E | #1C1C1E |
| Elevated surface | #252525 | #2C2C2E |

This creates a figure-ground relationship where interactive and primary surfaces "float" above the background without shadows.

---

## How to Implement

1. **Map your surface hierarchy** — Identify all elevation levels: page background, card, modal, tooltip, popover. Assign distinct dark tones to each.

2. **Use tonal elevation, not shadows:**
```css
/* Dark mode surface hierarchy */
:root[data-theme="dark"] {
  --color-bg: #121212;
  --color-surface: #1e1e1e;      /* +8% lightness */
  --color-surface-elevated: #252525; /* +12% lightness */
  --color-overlay: #2c2c2c;      /* modals, popovers */
}
```

3. **Check all border/shadow uses** — Borders that relied on contrast against a white background may need to be brightened or removed in dark mode. `rgba(255,255,255,0.12)` borders work well.

4. **Verify WCAG text contrast** — Tonal elevation changes affect text contrast ratios. Re-audit all color combos in dark mode for 4.5:1 minimum (AA).

5. **Test under real dark room conditions** — Dark mode is typically used in low-light environments. Test in dim lighting to validate figure-ground clarity.

---

## Sources

- WCAG 2.1 SC 1.4.3 — Contrast (Minimum) (w3.org/WAI)
- Material Design 3 — Dark Theme (m3.material.io)
- Apple Human Interface Guidelines — Dark Mode (developer.apple.com)
- Nielsen Norman Group — "Dark Mode" (nngroup.com)
