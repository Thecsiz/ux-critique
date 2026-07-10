---
id: UX-482
title: "Fitts's Law: Make Interactive Text Targets Large and Accessible"
category: Reading Psychology
subcategory: Text Formatting
tags: [fitts-law, scanning, touch-targets, accessibility, mobile]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Reading is the primary interaction mode on the web — text rendering affects every content screen"
---

# UX-482 — Fitts's Law: Make Interactive Text Targets Large and Accessible

**Category:** Reading Psychology · Text Interaction
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Tiny text link:
  "Click here to view the report"
   ─────────── (tiny hit area = 8px high)

✓ Large text link:
  [View the Q3 Report →]
   (44px minimum height on mobile; full text underlined)

✓ Inline link (proper size):
  "See the full Q3 Revenue Report for details"
             ─────────────────── 
  (underlined full phrase, not just "here")
```

---

## Context

Fitts's Law applied to text: interactive text elements (links, labels, clickable items) need sufficiently large click/tap targets to be usable. The common mistake is using tiny "click here" links with minimal hit areas, especially problematic on touch devices.

## What & Why

Text links in running copy are often small targets. On mobile devices with imprecise touch, links that span a few characters at 14px font size are nearly impossible to tap accurately.

Two dimensions of text target design:
1. **Visual area**: the visible underlined or linked text
2. **Hit area**: the interactive area users can click/tap (must be at least 44×44px on touch)

Expand the hit area beyond the visual area using padding, or make the entire text element (button, card) interactive rather than a small inline phrase.

## How to Implement

1. **Use full phrases as link text** — "View the Q3 Report" not "click here.". Test labels with 5 representative users — if any misinterpret the meaning, revise.
2. **Add padding to inline links** — `padding: 4px 0` increases hit area without visual change. Always pair icons with text labels for accessibility and clarity.
3. **Mobile touch targets** — 44×44px minimum for any touchable element. Test across at least 3 viewport widths: 375px (mobile), 768px (tablet), and 1440px (desktop).
4. **Card links** — make the entire card clickable rather than a small "View" link inside. Apply this consistently across all instances in the interface to build user expectations.
5. **Row links in tables**: make the row or row title clickable, not just a tiny link in a cell.
6. **Never "click here"** — it's both a poor link label and a tiny hit target. Violations of this rule should be flagged in design reviews as high-priority issues.

## Sources

- Laws of UX — Fitts's Law (lawsofux.com)
- Apple HIG — Touch Targets (developer.apple.com/design)
- Nielsen Norman Group — Writing Hyperlinks (nngroup.com)

---

## See Also

- [[UX-403-fittss-law-size-and-proximity-of-action-targets|UX-403 — Fitts's Law: Size and Proximity of Action Targets (Interaction Patterns)]]
- [[UX-389-reducing-distance-between-intent-and-action|UX-389 — Reducing Distance Between Intent and Action (Information Architecture)]]
