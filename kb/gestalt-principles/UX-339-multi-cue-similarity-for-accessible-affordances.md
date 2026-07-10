---
id: UX-339
title: "Multi-Cue Similarity for Accessible Affordances"
category: Gestalt Principles
subcategory: Similarity
tags: [similarity, accessibility, affordance, color-blindness, data-visualization]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Visual similarity signals category membership in every list, grid, or repeated-element layout"
related:
  - id: UX-117
    type: deepens
---

# UX-339 — Multi-Cue Similarity for Accessible Affordances

**Category:** Gestalt Principles · Similarity
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌─────────────────────────────────────────────────────────────────────────┐
│ SINGLE-CUE SIMILARITY (color only) — FAILS without color                │
│   [Blue text link] [Regular text]                                       │
│   ↑ Identical except for color. Color-blind users: indistinguishable.   │
│                                                                         │
│ MULTI-CUE SIMILARITY — accessible affordance                            │
│   [Underlined blue text link] [Regular text]                            │
│   ↑ Color + underline = two cues.                                       │
│     Remove color: [Underlined text] = still distinguishable.            │
│                                                                         │
│ BUTTON AFFORDANCES:                                                     │
│   Single cue (color only):                                              │
│   [■ Blue box "Submit"] [■ Blue box "Cancel"]                           │
│   ← Both blue rectangles. Only label differentiates.                    │
│                                                                         │
│   Multi-cue:                                                            │
│   [■ Solid blue "Submit"] [□ Outlined "Cancel"]                         │
│   ← Shape + fill + color. Remove color: still distinct.                 │
│                                                                         │
│ FORM VALIDATION:                                                        │
│   Single cue: Red text "Error message"                                  │
│   Multi-cue:  ⚠ Red text "Error message" + red border on field          │
│   ← Icon + color + border = three cues. Any one survives.               │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Context

The Gestalt principle of Similarity groups elements that share visual attributes. In UI, Similarity creates affordances — visual signals about what elements are interactive and what they do. Multi-cue Similarity ensures these affordance signals are accessible: if color is unavailable (color blindness, high contrast mode, print), shape, texture, position, or other cues still convey the same information.

This is a direct implementation of WCAG 1.4.1 (Use of Color) via Gestalt design.

---

## What & Why

Single-cue affordances (color only) fail for users with:
- Color vision deficiency (8% of men, 0.5% of women)
- High contrast mode users (Windows, macOS)
- Users in bright sunlight reducing screen color accuracy
- Printed materials

Multi-cue affordances build redundancy: each cue can independently convey the affordance information, so removing any single cue (including color) doesn't break the signal.

Key affordance dimensions:
1. **Color** (primary, but not sufficient alone)
2. **Shape** (filled vs. outlined button; underlined vs. plain link)
3. **Texture/pattern** (border style, background fill)
4. **Position** (links always appear in the content body; nav links always at top)
5. **Iconography** (error icon, success icon, info icon paired with color)

---

## How to Implement

1. **Links: always use underlines in body text** — Color alone is WCAG 1.4.1 failure for inline links. Exception: navigation links where context makes them unambiguous.

2. **Buttons: use shape + color** — Primary button = filled + colored; Secondary = outlined; Tertiary = text-only link. Remove color: the shape hierarchy remains.

3. **Form validation: icon + color + border:**
```css
.input-error {
  border-color: #d32f2f; /* Color cue */
  border-width: 2px;     /* Weight cue */
}
.error-message::before {
  content: '⚠ '; /* Icon cue */
}
```

4. **Status indicators: icon + text + color** — Never use color alone to indicate status (success/error/warning). Always pair with an icon and, when possible, with a text label.

5. **Test with WCAG Contrast Analyzer** — Simulated deuteranopia, protanopia, and monochromacy. Verify all affordances remain distinct without color.

---

## Sources

- WCAG 2.1 SC 1.4.1 — Use of Color (w3.org/WAI)
- Nielsen Norman Group — "Color in UI Design" (nngroup.com)
- Max Wertheimer — Gestalt similarity
- WebAIM — Color Contrast Checker (webaim.org/resources/contrastchecker)
