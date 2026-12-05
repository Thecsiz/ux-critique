---
id: UX-051
title: Visible Focus Indicators
category: Accessibility
subcategory: Keyboard & Focus
tags: [focus-management, keyboard, accessibility, wcag]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Keyboard access is a baseline requirement — all interactive elements must be operable without a mouse"
related:
  - id: UX-043
    type: complements
---

# UX-051 — Visible Focus Indicators

**Category:** Accessibility · Keyboard
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT — No focus indicator        ✓ CORRECT — Clear focus indicator
┌────────────────────────────────┐      ┌────────────────────────────────┐
│                                │      │                                │
│  [Submit]   [Cancel]           │      │  ╔══════════╗  [Cancel]        │
│                                │      │  ║ Submit   ║ ← 3px offset     │
│  (keyboard user: WHERE AM I?)  │      │  ╚══════════╝   outline [1]   │
└────────────────────────────────┘      └────────────────────────────────┘

Focus ring styles:

✗ Thin outline:  ───────────                ✓ Thick offset ring:
                 │ Button │                              ╔═════════╗
                 ─────────────                           ║ Button  ║
                                                         ╚═════════╝
                                                    (3px ring, 3px offset)

[1] High-contrast focus ring: 3px solid, 3px offset, 3:1 contrast ratio minimum
```

---

## Context
Required on every focusable element in every product. WCAG 2.1 SC 2.4.7 (Focus Visible) requires keyboard focus to be visible. WCAG 2.2 SC 2.4.11 (Focus Appearance — minimum) and 2.4.12 (Focus Appearance — enhanced) add specific size and contrast requirements. This affects all web and hybrid apps.

## What & Why
A focus indicator is the visual outline or highlight that shows which element currently has keyboard focus. When a user navigates with Tab, they need to see where they are — without a focus indicator, keyboard navigation is like navigating with your eyes closed.

**WCAG history:**
- WCAG 2.1 SC 2.4.7 (AA): Focus must be visible — no specific size requirement
- WCAG 2.2 SC 2.4.11 (AA): Focus indicator must have minimum area (perimeter × 2px) and 3:1 contrast against adjacent colors
- WCAG 2.2 SC 2.4.12 (AAA): Stricter — full perimeter, 4.5:1 contrast

**The industry failure:** In the 2010s, designers began removing the browser default focus ring (`outline: none`) globally because it "looked ugly." This eliminated keyboard accessibility entirely for keyboard-dependent users. The `:focus-visible` CSS pseudo-class (introduced to address this) allows showing focus only for keyboard navigation while suppressing it for mouse/touch interactions — enabling better design without harming accessibility.

**What makes a good focus indicator:**
1. **High contrast:** At least 3:1 contrast ratio between the focus ring color and adjacent colors
2. **Sufficient size:** At least 2px thick, surrounding the component
3. **Offset:** 2–3px offset from the element allows the ring to be visible on any background
4. **Consistent appearance:** Reuse the same focus style across all components — creates muscle memory

**The `:focus-visible` solution:** Modern CSS and browsers support `:focus-visible`, which only applies focus styles when the browser determines focus was received via keyboard (not mouse click). This allows:
```css
:focus { outline: none; }             /* Remove ugly default */
:focus-visible { outline: 3px solid blue; outline-offset: 3px; }
```

**Browser default is insufficient:** Default browser focus rings vary by browser/OS and often have poor contrast on colored backgrounds. Always provide custom focus styles.

## How to Implement
1. **Never use `outline: none` or `outline: 0`** on globally focused elements without a replacement. Search your codebase for these patterns and audit each.
2. **Use `:focus-visible` for custom focus styles:**
   ```css
   *:focus-visible {
     outline: 3px solid #005fcc;
     outline-offset: 3px;
     border-radius: 2px; /* optional, matches element shape */
   }
   ```
3. **Ensure 3:1 contrast.** The focus indicator color must contrast 3:1 against both the focused element background AND the surrounding background. Blue (#005fcc) on white = high contrast; white on light gray = fail.
4. **Component-specific styles.** Components with complex shapes or dark backgrounds may need custom focus treatment. Override globally at the component level rather than globally removing focus.
5. **Design system token.** Create a `--focus-ring-color` token and a `--focus-ring-width` token. Apply the focus style mixin to all interactive components. This ensures consistency and makes global updates (e.g., for high contrast mode) trivial.
6. **Dark mode and high contrast mode.** In Windows High Contrast Mode, the browser overrides custom outlines with system colors — usually fine. In dark mode, ensure your focus ring color maintains 3:1 contrast on dark backgrounds. Consider using `outline: 3px solid ButtonText` which respects system color preferences.
7. **Custom components:** For elements styled as cards, chips, or tiles that are interactive, the focus ring should appear as a border or shadow on the element itself, with sufficient contrast and size.
8. **Test keyboard visibility.** Tab through every page and verify you can always see where focus is. Ask: "If I close my eyes and tab, will I know where I am when I open them?"

## Sources
- W3C/WAI — WCAG 2.1 SC 2.4.7 Focus Visible (w3.org/WAI)
- W3C/WAI — WCAG 2.2 SC 2.4.11, 2.4.12 Focus Appearance (w3.org/WAI)
- Nielsen Norman Group — Focus Indicators in UX Design (nngroup.com)
- MDN Web Docs — :focus-visible (developer.mozilla.org)
- WebAIM — Keyboard Accessibility — Focus (webaim.org)
