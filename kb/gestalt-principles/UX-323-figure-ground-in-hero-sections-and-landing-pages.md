---
id: UX-323
title: "Figure-Ground in Hero Sections and Landing Pages"
category: Gestalt Principles
subcategory: Figure-Ground
tags: [figure-ground, layout, contrast, engagement]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Figure-ground separation underlies all modal, overlay, and layered UI compositions"
---

# UX-323 — Figure-Ground in Hero Sections and Landing Pages

**Category:** Gestalt Principles · Figure-Ground
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
❌ Figure-Ground FAILURE — text lost in image
┌────────────────────────────────────────┐
│ [BUSY BACKGROUND PHOTO — mountains,   │
│  trees, sky, birds, complex texture]  │
│                                        │
│  Welcome to Our Platform              │  ← Text competes with
│  Subtitle text here                   │    image at same level.
│  [CTA Button]                         │    No clear figure.
└────────────────────────────────────────┘

✅ Figure-Ground ESTABLISHED — text clearly floats above
┌────────────────────────────────────────┐
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│ ← Dark overlay
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│   on image
│▓▓                                  ▓▓│
│▓▓   Welcome to Our Platform        ▓▓│  ← Text is FIGURE
│▓▓   Subtitle text here             ▓▓│    against dark ground
│▓▓   [CTA Button]                   ▓▓│
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
└────────────────────────────────────────┘
```

---

## Context

Hero sections are the most competitive figure-ground battleground in web design. A background image and overlaid text compete for the same visual space. Without deliberate Figure-Ground separation, text dissolves into the image and the primary message fails.

This pattern is ubiquitous on landing pages, marketing sites, and app home screens.

---

## What & Why

Figure-Ground separation in hero sections requires creating sufficient contrast between the text/CTA (figure) and the background image (ground). The image must function as *ground* — recessive, supporting — rather than an attention-competing figure of its own.

Techniques for establishing this separation:
1. **Dark overlay** — Semi-transparent dark layer between image and text
2. **Blur** — Defocus the image so it reads as background texture
3. **Color wash** — Overlay a brand color at 40–60% opacity
4. **Constrained image** — Place image in a defined region (right half) so text has a clean background on the left
5. **Gradient overlay** — Gradient from opaque dark (bottom) to transparent (top) — image visible at top, text readable at bottom

---

## How to Implement

1. **Overlay technique (most common):**
```css
.hero {
  position: relative;
}
.hero-image {
  position: absolute; inset: 0;
  background-image: url('hero.jpg');
  background-size: cover;
}
.hero-overlay {
  position: absolute; inset: 0;
  background: rgba(0, 0, 0, 0.5); /* 50% dark overlay */
}
.hero-content {
  position: relative; /* above overlay */
  z-index: 1;
  color: white;
}
```

2. **Test WCAG contrast** — Even with an overlay, text must achieve 4.5:1 contrast ratio. Use a tool (WebAIM Contrast Checker) against the darkest overlay area.

3. **Choose low-complexity hero images** — Images with clear sky, water, or other low-detail backgrounds need less overlay. Busy images need more.

4. **CTA button as figure** — The CTA must be the highest-contrast element in the hero. Don't let the overlay color match the button color.

5. **Test on mobile** — Overlays that work at desktop often fail on mobile where image crops differently. Test at all breakpoints.

---

## Sources

- WCAG 2.1 SC 1.4.3 — Contrast Minimum (w3.org/WAI)
- Nielsen Norman Group — "Images as Page Backgrounds" (nngroup.com)
- Don Norman — The Design of Everyday Things
