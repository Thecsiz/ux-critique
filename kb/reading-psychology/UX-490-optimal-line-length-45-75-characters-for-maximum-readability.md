---
id: UX-490
title: "Optimal Line Length: 45-75 Characters for Maximum Readability"
category: Reading Psychology
subcategory: Typography
tags: [readability, typography, layout]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Typography and reading pattern applicable to most content-heavy or text-centric interfaces"
---

# UX-490 — Optimal Line Length: 45-75 Characters for Maximum Readability

**Category:** Reading Psychology · Typography
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ Too short (< 45 chars):              Too long (> 90 chars):                                                                                                                                                         │
│ Line breaks feel choppy              This sentence goes on and on because there is no column constraint making the user's eyes have to travel very far from the end of one line to find the beginning of the next   │
│                                                                                                                                                                                                                     │
│ Optimal (45–75 chars):                                                                                                                                                                                              │
│ This is an example of optimal line length — it allows                                                                                                                                                               │
│ comfortable reading without requiring excessive eye                                                                                                                                                                 │
│ movement to find the next line start.                                                                                                                                                                               │
└─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## Context

Typography research establishes that optimal line length for body text is 45–75 characters (with 65 as a common ideal). Too short creates choppy line breaks and disrupts reading rhythm; too long makes it hard for the eye to find the start of the next line.

## What & Why

The line length principle originates in print typography and has been confirmed for screen reading:
- **Too short (<45 chars)**: too many line breaks disrupt reading flow; feels fragmented
- **Too long (>90 chars)**: the eye must travel too far to find the next line; tracking errors increase
- **Optimal (45–75 chars)**: comfortable saccade distance; smooth reading rhythm

In practice: 600–750px wide text containers at typical body font sizes (16px) approximate this range.

## How to Implement

1. **Set max-width on text containers** — `max-width: 65ch` or `max-width: 720px` for body text. Validate this threshold with real usage data and adjust based on observed behavior.
2. **Don't let text stretch full width** — on large screens without a constraint. Violations of this rule should be flagged in design reviews as high-priority issues.
3. **Multi-column layouts** — for very wide viewports: two 65-character columns beat one 130-character column. Test across at least 3 viewport widths: 375px (mobile), 768px (tablet), and 1440px (desktop).
4. **The `ch` CSS unit** = width of "0" character in the current font — use `max-width: 65ch` for typographic precision.
5. **Exception** — data tables and dashboards aren't reading experiences — line length doesn't apply. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Matthew Butterick — Practical Typography (practicaltypography.com)
- Nielsen Norman Group — Line Length (nngroup.com)
