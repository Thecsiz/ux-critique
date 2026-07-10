---
id: UX-316
title: "Continuation-Based Gestalt in Infinite Scroll and Implied Content"
category: Gestalt Principles
subcategory: Continuation
tags: [continuity, infinite-scroll, scanning, affordance]
practicality: 4
wireframe: true
implementation_type: mixed
verifiability: mixed
practicality_reason: "Continuation guides eye flow along lines and curves — relevant for any directional layout"
---

# UX-316 — Continuation-Based Gestalt in Infinite Scroll and Implied Content

**Category:** Gestalt Principles · Continuation
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
INFINITE SCROLL — Continuation implied by partial last item

┌──────────────────────┐  ─── viewport top
│  ┌────────────────┐  │
│  │  Post / Card 1 │  │
│  └────────────────┘  │
│  ┌────────────────┐  │
│  │  Post / Card 2 │  │
│  └────────────────┘  │
│  ┌────────────────┐  │
│  │  Post / Card   │  │  ← Partially visible
│  │  (cut off)     │  │    card = implicit
└──│────────────────┘──┘  ─── viewport bottom
   │  ...more content  │  ← Implied continuation
                           
  ↑ The cut-off card signals: "scroll down to see more"
    This is Continuation — the eye follows the path downward

HORIZONTAL CAROUSEL — same principle applied sideways
  [Card 1] [Card 2] [Card 3] [Car...]  ← Partial card = scroll right
```

---

## Context

Continuation in infinite scroll and carousels works differently from linear progress indicators: instead of showing the user a defined path, it uses **partial visibility** to imply an ongoing path. A card or item that is cut off at the viewport edge signals that the content continues beyond view — inviting the user to scroll.

This pattern is foundational to social feeds (Instagram, Twitter/X, LinkedIn), content carousels, and any horizontally or vertically scrollable container.

---

## What & Why

The Gestalt law of Continuation causes the eye to complete implied paths. A partially visible card at the scroll edge triggers the viewer's perceptual system to assume the card continues — and by extension, that more content follows. This is the visual basis of the infinite scroll "pull" that makes social feeds so engaging.

Designers deliberately crop the last visible item to create this pull. Fully visible final items communicate "this is the end" — which is the opposite of what infinite scroll needs.

Ethical note: This principle is also a mechanism of addictive design. Recognizing its power is important for both using it responsibly and applying it intentionally.

---

## How to Implement

1. **Size the container to always partially reveal the next item:**
   - Vertical scroll: Container height should not be a multiple of card height
   - Horizontal carousel: `overflow-x: hidden` with card widths that don't evenly divide container width

2. **CSS for horizontal partial visibility:**
```css
.carousel {
  display: flex;
  overflow-x: hidden; /* clip at boundary */
}
.carousel-item {
  min-width: 280px; /* ensure partial crop at typical widths */
  flex-shrink: 0;
}
```

3. **Avoid the "flush end" problem** — If content can end, show a clear "End of feed" or "You're all caught up" state. The Continuation signal should not persist when content has genuinely ended.

4. **Pair with scroll affordances** — For low-literacy scroll environments, add a subtle shadow gradient at the scroll edge to reinforce the continuation signal.

5. **Accessibility** — Screen readers don't perceive partial visibility. Ensure the scroll region has an accessible label ("Scrollable content, 24 items").

---

## Sources

- Max Wertheimer — Gestalt continuation
- Nielsen Norman Group — "Infinite Scrolling Best Practices" (nngroup.com)
- Aza Raskin — "Infinite Scroll: The Web's Slot Machine" (on ethical implications)
