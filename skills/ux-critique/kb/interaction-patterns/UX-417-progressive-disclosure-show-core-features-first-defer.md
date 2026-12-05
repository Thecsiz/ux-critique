---
id: UX-417
title: Progressive Disclosure — Show Core Features First, Defer Specialized Options
category: Interaction Patterns
subcategory: Progressive Disclosure
tags: [progressive-disclosure, cognitive-load, discoverability, power-users, simplicity]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Standard interaction convention — users expect this behavior in all interactive interfaces"
related:
  - id: UX-104
    type: implements
  - id: UX-387
    type: complements
---

# UX-417 — Progressive Disclosure — Show Core Features First, Defer Specialized Options

**Category:** Interaction Patterns · Progressive Disclosure
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Step 1: Core options visible
  ┌──────────────────────────────────────┐
  │ Send Report                          │
  │ To: [recipients___________________]  │
  │ Subject: [Q3 Report_________________]│
  │ Message: [____________________]      │
  │                  [+ Advanced options]│ ← [1] Collapsed by default
  └──────────────────────────────────────┘

Step 2: Advanced expanded (on click)
  ┌──────────────────────────────────────┐
  │ ... (core fields) ...                │
  │ ─── Advanced ──────────────────────  │
  │ Schedule: [Send now ▾]               │
  │ Reply-to: [___]  CC: [___]  BCC:[___]│
  │ Format: ○ HTML  ○ Plain text         │
  └──────────────────────────────────────┘
```

---

## Context

Features can be organized in a hierarchy of frequency of use. Core features are used every time; advanced features are used occasionally; power features are used rarely. Showing all levels simultaneously overwhelms frequent users with noise from options they never need.

## What & Why

Progressive disclosure in interaction patterns is specifically about **organizing feature access by usage frequency**:

- **Level 1 (always visible)**: the 5–10 options 80%+ of users need in every session
- **Level 2 (one click to reveal)**: less-common configuration options
- **Level 3 (settings/advanced mode)**: rarely-changed, expert-only options

This maps to the 80/20 rule (UX-469): design the surface for the majority case, then make the minority case accessible but not intrusive.

## How to Implement

1. **Audit feature usage** — data or conduct task analysis to identify frequency.
2. **Default surface** — shows Level 1 only. Document the rationale for the default so future designers understand the decision.
3. **"Advanced options" or "Show more"** — link/button reveals Level 2 inline. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
4. **Settings page** — contains Level 3 — rarely changed, doesn't clutter workflow views. Apply this consistently across all instances in the interface to build user expectations.
5. **Remember expansion state** — per user (localStorage) — power users don't want to keep expanding. Violations of this rule should be flagged in design reviews as high-priority issues.
6. **Never hide required fields** — if it's mandatory, it must be in Level 1. Violations of this rule should be flagged in design reviews as high-priority issues.
7. **Consider "Expert mode" toggle** — for tools with a sharp novice/expert split. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Progressive Disclosure (nngroup.com)
- Nielsen Norman Group — Simple ≠ Minimal (nngroup.com)

---

## See Also

- [[UX-104-progressive-disclosure-reveal-complexity-on-demand|UX-104 — Progressive Disclosure: Reveal Complexity on Demand (Cognitive Load)]]
- [[UX-492-progressive-disclosure-show-complexity-gradually|UX-492 — Progressive Disclosure: Show Complexity Gradually (Reading Psychology)]]
- [[UX-387-progressive-disclosure-for-complex-feature-sets|UX-387 — Progressive Disclosure for Complex Feature Sets (Information Architecture)]]
- [[UX-347-pragnanz-in-progressive-disclosure|UX-347 — Prägnanz in Progressive Disclosure (Gestalt Principles)]]
