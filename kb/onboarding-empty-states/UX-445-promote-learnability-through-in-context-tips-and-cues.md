---
id: UX-445
title: Promote Learnability Through In-Context Tips and Cues
category: Onboarding & Empty States
subcategory: Learning Design
tags: [familiarity, product-tour, affordance, discoverability]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Learning design patterns apply to any product with onboarding, tutorials, or skill development"
---

# UX-445 — Promote Learnability Through In-Context Tips and Cues

**Category:** Onboarding & Empty States · Learning Design
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Keyboard shortcut cue (inline):
  [🔍 Search...                    ⌘K]
  [                                    ]
  ↑ Keyboard shortcut shown passively

Drag affordance cue (first-time hint):
  ╭──────────────────────────────────╮
  │ ⠿ Try dragging items to reorder │ × (dismiss)
  ╰──────────────────────────────────╯

Hover cue (natural discovery):
  Row hover → reveals edit icon + tooltip "Click to edit"
```

---

## Context

Complex products contain many features that users never discover because they're not visually obvious. In-context tips and cues expose these capabilities at the moment they're most relevant — without requiring the user to read documentation or complete a tutorial.

## What & Why

In-context learnability cues:
- **Keyboard shortcut hints**: shown near interactive elements or in tooltips (e.g., "⌘K to search")
- **First-use callouts**: a one-time tooltip that appears the first time a user encounters a feature
- **Hover reveals**: affordances that appear on hover, training users that elements are interactive
- **Empty state CTAs**: "Try creating your first report" in an empty section

These passive cues enable **learning-by-noticing** — users absorb capabilities without interrupting their task.

## How to Implement

1. **Surface keyboard shortcuts at the point of use** — show the shortcut in button tooltips ("Save ⌘S"), in the command palette, and in context menus next to their equivalent actions. Users learn shortcuts through repeated exposure, not through a shortcut reference page. Aim to surface the top 5 shortcuts (save, undo, search, new, delete) within the user's first 3 sessions.
2. **Implement first-use callouts as one-time anchored tooltips** — attach the callout visually to the relevant UI element with an arrow. Dismiss on any interaction (click the element, click away, press Escape). Never re-show after dismissal. The callout should be small (max 2 lines) and positioned so it does not obscure the element it describes.
3. **Track tip visibility per user to prevent repetition** — store which tips each user has seen in their profile or localStorage. Check this store before displaying any tip. Showing the same "Did you know?" tip on every visit trains users to ignore all guidance. Each tip should appear exactly once unless the user explicitly requests help.
4. **Write tips that are specific, actionable, and under 10 words** — "Drag to reorder items" not "Did you know items can be reorganized in a custom order?" Specificity reduces cognitive load; brevity respects the user's attention. Include the exact interaction method (drag, right-click, double-click) so the user can act immediately.
5. **Prefer passive cues over active interruptions** — in-context hints (subtle highlight, pulsing dot, inline text) that the user notices during natural workflow are more effective than modal dialogs or full-screen tours. Passive cues support learning-by-noticing; active interruptions demand attention and are dismissed without reading. Reserve modals for critical, one-time onboarding moments only.
6. **Display only one visible cue at a time** — if multiple cues are eligible, show the highest-priority one and queue the rest. Competing cues create visual noise and reduce the effectiveness of each. Wait until the current cue is dismissed or interacted with before surfacing the next one.

## Sources

- Nielsen Norman Group — Learnability vs. Usability (nngroup.com)
- Nielsen Norman Group — Tooltip Design (nngroup.com)
