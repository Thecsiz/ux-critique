---
id: UX-335
title: "Glassmorphism as Layered Figure-Ground"
category: Gestalt Principles
subcategory: Figure-Ground
tags: [figure-ground, elevation, visual-hierarchy, validation]
practicality: 3
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Gestalt principle relevant for specific visual compositions or advanced layout decisions"
---

# UX-335 — Glassmorphism as Layered Figure-Ground

**Category:** Gestalt Principles · Figure-Ground
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
GLASSMORPHISM — Multi-layer Figure-Ground via frosted glass

  [Colorful/complex background — Layer 0: Ground]
       ↓ blur + overlay
  ┌────────────────────────────────────┐
  │░░ Frosted glass panel ░░░░░░░░░░░░│  ← Layer 1: Mid-figure
  │░░  (blurred bg visible through)  ░│    Semi-transparent,
  │░░  Title                          │    blurred background
  │░░  Content text here...           │    shows through
  │░░  [CTA]                          │
  └────────────────────────────────────┘

LAYER STACK:
  z=3  [Tooltip / popover]         ← Clearest glass (most blur)
  z=2  [Modal / dialog]            ← Medium glass
  z=1  [Card / panel]              ← Lightest glass treatment
  z=0  [Background gradient/image] ← Ground layer

PROBLEM: Blur + transparency reduces text contrast
  White text on blurred colorful bg ≠ reliable 4.5:1 contrast
```

---

## Context

Glassmorphism uses backdrop blur and semi-transparent surfaces to create a frosted-glass effect — conveying depth and layering through partial transparency. This is a multi-layer Figure-Ground application where the blurred background simultaneously serves as ground (it recedes behind the glass panel) while remaining partially visible (preserving spatial context).

iOS 7+ popularized this; it's now common in macOS, Windows 11, and modern web UIs.

---

## What & Why

Glassmorphism's depth effect works because:
1. The blurred background is clearly less sharp and therefore perceptually further away (ground)
2. The glass panel is sharp, bounded, and interactive (figure)
3. The transparency preserves the user's spatial context — they can still see what's "behind" without it competing with the foreground content

The perceptual risk: if the background is too colorful or busy, the glass panel's content can become unreadable. The blur must be strong enough to sufficiently reduce the background's detail while preserving enough to signal layering.

---

## How to Implement

1. **CSS backdrop-filter (modern):**
```css
.glass-panel {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
}
```

2. **Text contrast is non-negotiable** — Glassmorphism's variable background makes text contrast unpredictable. Add a stronger semi-transparent white layer behind text areas, or use text shadows.
```css
.glass-panel h2 {
  text-shadow: 0 1px 3px rgba(0,0,0,0.4);
}
```

3. **Performance** — `backdrop-filter` is GPU-heavy. Test on lower-end devices. Avoid applying to many elements simultaneously.

4. **Provide a fallback** — For browsers without backdrop-filter support, use a solid background:
```css
@supports not (backdrop-filter: blur(1px)) {
  .glass-panel { background: rgba(255,255,255,0.9); }
}
```

5. **Audit WCAG contrast** — Test text contrast against multiple background positions (the bg shifts during scroll). Use the minimum contrast reading.

---

## Sources

- WCAG 2.1 SC 1.4.3 — Contrast Minimum (w3.org/WAI)
- Apple Human Interface Guidelines — Materials (developer.apple.com)
- Nielsen Norman Group — "Visual Design Trends" (nngroup.com)
