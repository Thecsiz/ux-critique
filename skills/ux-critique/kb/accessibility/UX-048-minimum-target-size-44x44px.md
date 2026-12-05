---
id: UX-048
title: Minimum Target Size — 44x44px
category: Accessibility
subcategory: Touch Targets
tags: [touch-targets, mobile, accessibility, wcag]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Minimum touch target sizing affects all mobile and touch-capable interfaces"
---

# UX-048 — Minimum Target Size — 44x44px

**Category:** Accessibility · Touch Targets
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT — Too small                 ✓ CORRECT — Adequate target
┌─────────────────────┐                 ┌─────────────────────┐
│                     │                 │                     │
│  [×] 16×16px  [1]   │                 │  ┌─────────────┐    │
│                     │                 │  │  ×  Close   │ [2]│
│  Hard to tap,       │                 │  └─────────────┘    │
│  causes errors      │                 │  44px tall min      │
│                     │                 │                     │
│  ● ● ●  [3]         │                 │  ●   ●   ●    [4]   │
│  (crowded, 8px gap) │                 │  (spaced 44px apart)│
└─────────────────────┘                 └─────────────────────┘

[1] 16×16px icon button — common in desktop-first designs ported to mobile
[2] 44×44px minimum. Visual element can be smaller; tap area is padded
[3] Tightly packed targets cause accidental activations
[4] Sufficient spacing between targets reduces errors
```

---

## Context
Apply to all interactive elements on touchscreen interfaces: mobile apps, mobile web, tablet UIs. Also important for desktop: users with tremor or limited fine motor control struggle with small click targets. WCAG 2.2 SC 2.5.8 (Target Size — Minimum) sets a 24×24px minimum with exceptions; Apple HIG and Google Material Design recommend 44×44dp/pt minimum.

## What & Why
The human fingertip's contact area averages 10–14mm in diameter. Tap targets smaller than 9mm (~34px at 96dpi, ~44pt at standard iOS resolution) produce significantly elevated error rates — users miss and activate adjacent elements.

**Platform recommendations:**
- **Apple HIG:** Minimum 44×44pt (physical points, not pixels). At standard resolution this is 44px; on 2x retina it's 88 physical pixels.
- **Google Material Design 3:** Minimum 48×48dp with adequate spacing.
- **WCAG 2.2 SC 2.5.8:** Minimum 24×24 CSS pixels, OR sufficient spacing around smaller targets (offset the target so no other target intersects a 24px circle centered on it).
- **WCAG 2.2 SC 2.5.5 (AAA):** Minimum 44×44 CSS pixels.

**The visual vs. tap area distinction:** The visual appearance of a component can be smaller than its tap target. This is the canonical solution — use CSS padding to expand the tappable/clickable area without changing the visual size. A 16×16px icon can have 14px padding on all sides to achieve a 44×44px target.

**Who is impacted beyond mobile users:**
- Users with essential tremor (Parkinson's, other motor conditions) — small targets require precision they cannot achieve
- Users with arthritis — limited joint mobility reduces pointing precision
- Children — larger, less precise motor movements
- Elderly users — motor precision decreases with age
- Users in motion (on transit, walking) — vibration reduces precision

**Error cascade:** A missed tap activates an unintended element, which may require undoing an action, navigating back, or recovering from an error. Each correction attempt is another opportunity for another miss. Small targets create compounding UX failures.

## How to Implement
1. **Set minimum hit area in CSS:** For icon buttons and small interactive elements:
   ```css
   .icon-btn {
     padding: 12px; /* visual icon 20px + 12px = 44px */
     min-width: 44px;
     min-height: 44px;
   }
   ```
2. **Use negative margins or pseudo-elements** when padding would break layout:
   ```css
   .small-link::before {
     content: '';
     position: absolute;
     top: -12px; bottom: -12px;
     left: -12px; right: -12px;
   }
   ```
3. **Spacing between adjacent targets.** Even with 44×44 targets, adjacent elements at 0px gap will cause accidental activations. Maintain at least 8–12px between interactive elements.
4. **Audit mobile designs systematically.** In Figma, draw 44×44px rectangles over small interactive elements to visualize compliance. Tools like Spark, Accessibility Checker Figma plugin can automate this.
5. **Common failures to check:**
   - Close (×) buttons on chips, modals, and notification banners
   - Pagination arrows
   - Social share icons
   - Table row action icons (edit, delete)
   - Inline link text in dense lists
   - Checkbox visual size vs. tap area
6. **Checkboxes and radio buttons:** The native checkbox is visually small but the label text next to it should also be tappable (wrap label and input, use `for` attribute association).
7. **Desktop consideration:** While 44px is primarily a mobile requirement, sizing desktop clickable elements to at least 32×32px and leaving adequate click margins benefits pointer-based users with motor difficulties.

## Sources
- Apple — Human Interface Guidelines — Layout (developer.apple.com/design)
- Google — Material Design 3 — Accessibility (m3.material.io)
- W3C/WAI — WCAG 2.2 SC 2.5.5, 2.5.8 Target Size (w3.org/WAI)
- Nielsen Norman Group — Touch Target Sizes (nngroup.com)
