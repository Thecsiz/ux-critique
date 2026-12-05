---
id: UX-429
title: Design for Scanning — Leverage F-Pattern and Layer-Cake Patterns
category: Layout & Visual Hierarchy
subcategory: Scanning Patterns
tags: [scanning, visual-hierarchy]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Users scan before they read — F-pattern and Z-pattern awareness applies to every content layout"
related:
  - id: UX-481
    type: complements
  - id: UX-501
    type: complements
---

# UX-429 — Design for Scanning — Leverage F-Pattern and Layer-Cake Patterns

**Category:** Layout & Visual Hierarchy · Scanning Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
F-Pattern (dense text/lists):
  ████████████████████  ← heavy read (top)
  █████████████         ← second scan line
  ████                  ← left-edge scan only
  ██
  ██

Layer-Cake (headings-driven):
  ████████████████████  ← heading 1 (scanned)
  ──────────────────    ← content (skipped)
  ████████████████████  ← heading 2 (scanned)
  ──────────────────    ← content (skipped)
```

---

## Context

Eye-tracking research by NNGroup identified that users don't read web content linearly — they scan. Two dominant patterns emerge: the F-pattern (horizontal sweeps left-to-right that narrow progressively) and the layer-cake pattern (users scan headings, skip body text unless headings are compelling).

## What & Why

Understanding scan patterns lets designers place critical information where eyes actually go:

**F-Pattern** characteristics:
- Users read the first 1–2 lines in full
- Subsequent lines are read less fully, starting from the left
- The left edge is consistently scanned

**Layer-Cake** characteristics:
- Users scan headings to decide whether body text is worth reading
- If headings aren't compelling, body text is skipped entirely

Design for scanning means: **put the most critical information where scanners look first**.

## How to Implement

1. **Front-load critical words** — put the most important word first in labels, headings, and list items. Test labels with 5 representative users — if any misinterpret the meaning, revise.
2. **Use meaningful headings** — "Invoices Due This Week" beats "Summary.". Apply this consistently across all instances in the interface to build user expectations.
3. **Left-align primary information** — right-aligned or centered text breaks the F-scan. Test labels with 5 representative users — if any misinterpret the meaning, revise.
4. **Break up long paragraphs** — with headings, bullets, or numbers. Apply this consistently across all instances in the interface to build user expectations.
5. **Use bold for key phrases** — gives scanners anchors in body text. Test labels with 5 representative users — if any misinterpret the meaning, revise.
6. **Don't hide key information in the middle** — of paragraphs. Violations of this rule should be flagged in design reviews as high-priority issues.
7. **Test with a 5-second test** — can users identify the primary message in 5 seconds?.

## Sources

- Nielsen Norman Group — F-Pattern Reading (nngroup.com)
- Nielsen Norman Group — Layer Cake Pattern (nngroup.com)
- Nielsen Norman Group — How People Read Online (nngroup.com)

---

## See Also

- [[UX-013-f-pattern-and-z-pattern-dashboard-visual-hierarchy|UX-013 — F-Pattern and Z-Pattern Dashboard Visual Hierarchy (Dashboard Design)]]
- [[UX-481-f-pattern-scanning-design-for-the-left-edge-and-first-lines|UX-481 — F-Pattern Scanning: Design for the Left Edge (Reading Psychology)]]
- [[UX-501-z-pattern-layout-guide-attention-on-low-text-pages|UX-501 — Z-Pattern Layout: Guide Attention on Low-Text Pages (Reading Psychology)]]
