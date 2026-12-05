---
id: UX-426
title: Avoid False Bottoms — Visual Continuity in Scrollable Views
category: Layout & Visual Hierarchy
subcategory: Page Composition
tags: [scanning, infinite-scroll, continuity, discoverability, layout]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Page composition principles apply to most content pages, landing pages, and feature screens"
---

# UX-426 — Avoid False Bottoms — Visual Continuity in Scrollable Views

**Category:** Layout & Visual Hierarchy · Scroll Design
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
✗ False bottom (content cut off at fold):
  ┌──────────────────────────────┐  ↑ viewport
  │  Section 1                   │
  │  ...content...               │
  │  Section 2                   │
  ├──────────────────────────────┤  ← looks like the end
  │  Section 3 (hidden below)    │  ↓ below fold
  └──────────────────────────────┘

✓ Visual signal to scroll:
  ┌──────────────────────────────┐
  │  Section 1                   │
  │  Section 2                   │
  │  Section 3 — top visib▓▓▓▓▓  │ ← partially visible [1]
  └──────────────────────────────┘
[1] Section 3 partially visible = "there's more below"
```

---

## Context

A "false bottom" occurs when the visible portion of a page looks visually complete, giving users no indication that more content exists below. Users stop scrolling, missing content they needed.

## What & Why

Common causes of false bottoms:
- Section ends exactly at the viewport bottom with a visual boundary (border, background change, whitespace)
- Content ends with a "footer-like" element that signals completion
- Grid layouts where the last visible row appears complete

The fix: ensure the content doesn't create a complete visual unit at the viewport boundary. Leave partial content visible to signal continuation.

This is especially critical for:
- Dashboard sections with more charts below
- Filter panels where lower filters are hidden
- Search results with additional items below

## How to Implement

1. **Show partial content** — ensure the last visible item is cut off at 30–50% to signal more content. Apply this consistently across all instances in the interface to build user expectations.
2. **Scroll indicator** — subtle chevron or gradient fade at the bottom of scrollable containers. Apply this consistently across all instances in the interface to build user expectations.
3. **Avoid horizontal rules at the viewport edge** — they look like page terminators. Violations of this rule should be flagged in design reviews as high-priority issues.
4. **Test at common viewport heights** — what looks fine at 1080px may create a false bottom at 768px.
5. **Don't use background color changes at fold boundaries** — they create visual "floors.". Violations of this rule should be flagged in design reviews as high-priority issues.
6. **Card grids** — leave the bottom row incomplete (odd number of cards) to signal continuation. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Scrolling and Attention (nngroup.com)
- Baymard Institute — Page Layout (baymard.com)
