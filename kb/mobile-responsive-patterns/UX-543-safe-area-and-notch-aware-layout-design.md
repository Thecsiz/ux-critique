---
id: UX-543
title: "Safe Area and Notch-Aware Layout Design"
category: Mobile & Responsive Patterns
subcategory: Layout Adaptation
tags: [mobile, layout, accessibility, responsive]
practicality: 4
wireframe: true
implementation_type: code
verifiability: checkable
practicality_reason: "Every modern phone has hardware intrusions — ignoring safe areas causes content to be hidden behind notches, islands, and home bars"
---

# UX-543 — Safe Area and Notch-Aware Layout Design

**Category:** Mobile & Responsive Patterns · Layout Adaptation
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Device with notch/Dynamic Island
┌─────────────────────────────┐
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│ ← Status bar area
│▓▓▓▓▓▓┌───────┐▓▓▓▓▓▓▓▓▓▓▓▓│ ← Notch / Dynamic Island
│▓▓▓▓▓▓└───────┘▓▓▓▓▓▓▓▓▓▓▓▓│
│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│ ← Safe area top
│                             │
│   Your content lives here   │ ← Safe area (usable)
│                             │
│                             │
│                             │
│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│ ← Safe area bottom
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│ ← Home indicator area
└─────────────────────────────┘

Landscape with side notch
┌──────────────────────────────────────────────┐
│▓▓│                                       │▓▓│
│▓▓│     Safe area content                 │▓▓│
│▓▓│                                       │▓▓│
│▓▓│                                       │▓▓│
│▓▓│                                       │▓▓│
└──────────────────────────────────────────────┘
  ↑ Left inset                    Right inset ↑
```

---

## Context

Starting with the iPhone X in 2017, smartphone screens began featuring hardware intrusions — notches, camera cutouts, rounded corners, and home indicator bars — that overlap the display area. Android followed with display cutouts of various shapes and positions. These intrusions mean that content placed at the very edge of the screen may be hidden behind hardware or obscured by system UI.

Apple introduced the concept of "safe areas" — the portion of the screen guaranteed to be visible and not overlapped by device hardware or system chrome. CSS followed with the `env()` function and four safe-area-inset variables: `safe-area-inset-top`, `safe-area-inset-right`, `safe-area-inset-bottom`, and `safe-area-inset-left`. Android provides similar APIs through `WindowInsets`.

The most common mistakes are: (1) fixed bottom navigation that sits behind the home indicator bar, (2) text or buttons in the top corners that disappear behind the notch in landscape, and (3) full-width backgrounds that don't extend into the inset areas (causing ugly white strips). The solution is to extend backgrounds edge-to-edge while keeping interactive content within the safe area.

## What & Why

- **Always use `env(safe-area-inset-*)` for fixed elements** — Bottom navigation, floating action buttons, fixed headers, and sticky footers must account for safe area insets.
- **Extend backgrounds, constrain content** — The background color or image should extend edge-to-edge (including behind the notch and home bar). Only interactive and readable content should be constrained to the safe area.
- **Set the viewport meta tag correctly** — Use `viewport-fit=cover` to enable edge-to-edge rendering. Without it, the browser adds its own padding and `env()` values return 0.
- **Test in landscape** — Notch-aware design is especially critical in landscape orientation, where the notch creates a significant side inset that can hide content or make buttons unreachable.
- **Account for both iOS and Android** — iOS safe areas are well-defined. Android display cutouts vary by manufacturer — use `display-cutout` API and test on multiple devices.
- **Dynamic Island (iPhone 14 Pro+)** — The island is interactive and can expand. Don't place tappable elements too close to it; the system will claim touches in that area.

## How to Implement

**Step 1: Enable edge-to-edge rendering**

```html
<meta name="viewport"
  content="width=device-width, initial-scale=1, viewport-fit=cover">
```

**Step 2: Apply safe area padding to your layout**

```css
/* Root layout — extend background, constrain content */
body {
  background-color: #f5f5f5;
  /* Background extends edge-to-edge */
}

.page-content {
  padding-top: env(safe-area-inset-top);
  padding-right: env(safe-area-inset-right);
  padding-bottom: env(safe-area-inset-bottom);
  padding-left: env(safe-area-inset-left);
}
```

**Step 3: Fixed elements with safe area awareness**

```css
/* Bottom navigation */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding-bottom: env(safe-area-inset-bottom);
  /* The nav bar itself is 56px tall; total height = 56px + inset */
  height: calc(56px + env(safe-area-inset-bottom));
}

/* Fixed header */
.top-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  padding-top: env(safe-area-inset-top);
}
```

**Step 4: Tailwind shorthand**

```html
<!-- Bottom nav with safe area -->
<nav class="fixed bottom-0 inset-x-0 h-14 pb-[env(safe-area-inset-bottom)]">
  <!-- nav items -->
</nav>

<!-- Content area accounting for both fixed header and bottom nav -->
<main class="pt-[calc(56px+env(safe-area-inset-top))]
             pb-[calc(56px+env(safe-area-inset-bottom))]">
  <!-- scrollable content -->
</main>
```

**Step 5: Fallback for older browsers**

```css
.bottom-nav {
  padding-bottom: 20px; /* Fallback */
  padding-bottom: env(safe-area-inset-bottom, 20px);
}
```

## Sources

- Apple Human Interface Guidelines — "Safe Areas" (developer.apple.com/design/human-interface-guidelines/layout)
- Android Developers — "Display Cutout Support" (developer.android.com/develop/ui/views/layout/display-cutout)
- W3C CSS — "Round Display" and `env()` specification (drafts.csswg.org/css-env-1)
- WebKit — "Designing Websites for iPhone X" (webkit.org/blog/7929)
