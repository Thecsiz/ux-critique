---
id: UX-501
title: "Z-Pattern Layout: Guide Attention on Low-Text Pages"
category: Reading Psychology
subcategory: Scanning Patterns
tags: [scanning, layout, visual-hierarchy]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Reading optimization relevant for long-form content, documentation, or dense informational UIs"
related:
  - id: UX-429
    type: complements
---

# UX-501 — Z-Pattern Layout: Guide Attention on Low-Text Pages

**Category:** Reading Psychology · Scanning Patterns
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
Z-Pattern reading path:
  ┌──────────────────────────────────────────────┐
  │ [Logo]          [Nav Item] [Nav Item] [CTA]  │ ← 1. Scan left to right
  │         ╲                                    │
  │           ╲ diagonal                         │ ← 2. Diagonal down-left
  │             ╲                                │
  │ [Key Message]  ╲                             │ ← 3. Scan left to right
  │ [Description]  [Image/Value]   [CTA Button]  │ ← 4. End at CTA
  └──────────────────────────────────────────────┘
```

---

## Context

The Z-pattern describes how the eye scans pages with limited text: horizontally across the top, diagonally down to the left, then horizontally across the bottom. This is distinct from the F-pattern (which applies to text-dense pages) and guides layout of landing pages, sign-in screens, and other low-text UI.

## What & Why

The Z-pattern emerges on low-content pages because there's no text structure (headings, bullets) to guide scanning. The eye defaults to a zigzag pattern influenced by the overall layout.

Design application:
- **Top left**: logo and brand identity (first attention)
- **Top right**: primary action (sign in, CTA — captured in first sweep)
- **Bottom left**: secondary message or social proof
- **Bottom right**: primary CTA (captured at end of scan path)

The Z-pattern is most applicable to: landing pages, login screens, simple marketing pages, modal dialogs with limited content.

## How to Implement

1. **Apply to low-text, visual layouts** — not to data-dense application pages. Test labels with 5 representative users — if any misinterpret the meaning, revise.
2. **Top left** — brand/logo; top right: primary CTA or navigation action. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
3. **Bottom right** — the most important action or confirmation. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
4. **Diagonal center** — key visual or most compelling image. Always pair icons with text labels for accessibility and clarity.
5. **Don't force Z on text-heavy layouts** — F-pattern and layer-cake apply to those. Violations of this rule should be flagged in design reviews as high-priority issues.
6. **Test with eye-tracking or 5-second tests** — to validate the scan path matches intent.

## Sources

- Nielsen Norman Group — Z-Pattern Layout (nngroup.com)
- Nielsen Norman Group — Scanning Patterns (nngroup.com)

---

## See Also

- [[UX-013-f-pattern-and-z-pattern-dashboard-visual-hierarchy|UX-013 — F-Pattern and Z-Pattern Dashboard Visual Hierarchy (Dashboard Design)]]
- [[UX-481-f-pattern-scanning-design-for-the-left-edge-and-first-lines|UX-481 — F-Pattern Scanning: Design for the Left Edge (Reading Psychology)]]
- [[UX-429-design-for-scanning-leverage-f-pattern-and-layer-cake|UX-429 — Design for Scanning: F-Pattern and Layer-Cake (Layout & Visual Hierarchy)]]
