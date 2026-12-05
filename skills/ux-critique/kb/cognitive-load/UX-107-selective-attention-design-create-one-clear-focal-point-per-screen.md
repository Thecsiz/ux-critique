---
id: UX-107
title: "Selective Attention Design: Create One Clear Focal Point Per Screen"
category: Cognitive Load
subcategory: Attention Management
tags: [attention, visual-hierarchy, emphasis, simplicity]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Cognitive limits are universal — reducing processing burden improves task success on every screen"
related:
  - id: UX-111
    type: complements
---

# UX-107 — Selective Attention Design: Create One Clear Focal Point Per Screen

**Category:** Cognitive Load · Attention
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ No focal point — all competing       ✓ Clear focal point hierarchy
┌──────────────────────────────────┐   ┌──────────────────────────────────┐
│ ██████████████████████████████   │   │                                  │
│ ██ FEATURE ██ OFFER ██ LEARN ██  │   │    Transform your workflow       │
│ ██████████████████████████████   │   │    ─────────────────────         │
│                                  │   │    The all-in-one platform for   │
│ Save 50%!  Join 10,000+!  Beta!  │   │    modern teams.                 │
│                                  │   │                                  │
│ [Sign up] [Learn more] [Demo]    │   │         [Get started free]       │
│                                  │   │                                  │
│ (everything is equally           │   │    ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─       │
│  emphasized = nothing is         │   │    See it in action  Learn more  │
│  emphasized)                     │   └──────────────────────────────────┘
└──────────────────────────────────┘
Attention diffused everywhere          Headline → value prop → CTA
                                       Secondary CTAs clearly secondary
```

---

## Context
Apply on landing pages, key conversion screens, onboarding steps, dashboard layouts, and any screen with a primary action or message. The "one focal point" principle is most critical at high-stakes, low-time-investment moments where users make quick pass/fail decisions about whether to engage.

## What & Why
**Selective attention** (Treisman, 1964): The brain's ability to focus on a specific subset of available sensory information while filtering out the rest. The visual attention system can be guided by design.

**The problem with competing focal points:** When everything on a screen demands equal attention, users must consciously evaluate each element to determine what to focus on first. This is effortful System 2 processing. When one element is clearly more prominent, attention is guided automatically — System 1 processing.

**Pre-attentive processing:** Certain visual properties are processed before conscious attention: color, size, contrast, motion, orientation, and shape. Elements that differ from their surroundings on these dimensions "pop out" and capture attention automatically. This is how focal points work — they exploit pre-attentive processing to guide attention without requiring deliberate evaluation.

**Factors that create focal points:**
- **Size:** Larger = more prominent
- **Contrast:** High contrast against surroundings
- **Color:** Especially isolated color in a low-saturation context
- **Position:** Top-left in LTR languages; center of the viewport
- **Whitespace:** Surrounded by more space → more prominent
- **Motion:** Any animation in a static field
- **F-pattern and Z-pattern:** Eye naturally starts top-left; use this

**The visual hierarchy principle:** Good design creates a clear hierarchy of emphasis: primary element → secondary elements → tertiary elements. Users unconsciously follow this hierarchy in their scan sequence.

**Landing page attention management:** Research shows users spend approximately 80% of their attention above the fold. The primary value proposition and call to action must compete for attention in this space — and one must clearly win.

## How to Implement
1. **Identify the one thing you want users to do or understand on each screen.** This is the focal point. Everything else is secondary.
2. **Make the primary element the highest contrast, largest, or most spatially isolated element.** It should be visually dominant without relying on color alone.
3. **Reduce competing emphasis.** If your design has three large, bold, high-contrast elements, you have no focal point — you have three competing elements. Reduce secondary and tertiary elements in size, weight, or contrast.
4. **One primary CTA per screen.** Multiple equally-emphasized CTAs ("Sign up" + "Learn more" + "Watch demo" at the same size and color) dilute conversion. One primary action (filled button); secondary actions smaller or outlined.
5. **Whitespace as focus enhancer.** Surrounding the focal point with more whitespace than its surroundings increases its visual prominence. The empty space draws attention to what occupies it.
6. **Test with the squint test.** Squint at your design until everything blurs. What's still visible? That's your focal point. If nothing is clearly dominant, you don't have a focal point.
7. **Above the fold prioritization.** The first viewport height is where attention is highest. Primary message + primary CTA must both appear above the fold. Secondary content below.

## Sources
- Treisman, A. — Selective Attention in Man (1964)
- Nielsen Norman Group — Visual Hierarchy (nngroup.com)
- Nielsen Norman Group — F-Pattern Reading (nngroup.com)
- Don Norman — The Design of Everyday Things (2013)
