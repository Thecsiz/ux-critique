---
id: UX-184
title: Status Badge and State Indicator System
category: Design Systems & Tokens
subcategory: Feedback & Status
tags: [rewards, feedback, color, accessibility]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Status feedback is expected after every user action — silence creates confusion and distrust"
---

# UX-184 — Status Badge and State Indicator System

**Category:** Design Systems & Tokens · Feedback & Status
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
STATUS BADGE ANATOMY
╭──────────────╮  ╭────────────────╮  ╭───────────────╮  ╭──────────────╮
│ ● Active     │  │ ● Pending      │  │ ● Error       │  │ ● Inactive   │
╰──────────────╯  ╰────────────────╯  ╰───────────────╯  ╰──────────────╯
  green dot         amber dot           red dot             gray dot
  [bg: success-     [bg: warning-       [bg: error-         [bg: neutral-
   subtle]           subtle]             subtle]             subtle]

NUMERIC / COUNT BADGE
┌─────────┐   ┌──────────┐    ┌──┐
│ Inbox   │   │ Messages │    │9+│  ← clamp at 99+ or 9+
└─────────┘   └──────────┘    └──┘
                                [1] pill shape, brand or error color
```

---

## Context
Any product surface that displays records, tasks, or entities with a lifecycle — dashboards, tables, kanban boards, notification systems. Status badges answer "what state is this thing in?" at a glance.

## What & Why
Status indicators are among the highest-frequency UI elements in data-heavy applications. Users scan tables and lists looking for items that require their attention; badges are the primary visual signal that guides that scan.

The design challenge: status systems tend to grow organically, with different teams adding new status types inconsistently. The result is six shades of green, three different "pending" treatments, and a legend no one reads. Users cannot build reliable mental models from an inconsistent status system.

A systematic status badge architecture defines:
1. **Semantic categories**: success/active, warning/pending, error/failed, neutral/inactive, informational
2. **Visual language per category**: a consistent dot, pill, or icon + color combination for each
3. **Accessibility**: color must not be the only differentiator — pair color with a text label or icon
4. **Token mapping**: each category maps to semantic tokens (`color.feedback.success`, etc.) so dark mode works automatically

Material Design uses "chips" for states. Atlassian's Lozenge component is a canonical status badge implementation with exactly this structure. Salesforce Lightning uses "badges" with explicit variant props (success, warning, error, inverse).

WCAG 2.1 requires that information conveyed by color also be available without color (1.4.1 Use of Color). Status badges without text labels fail accessibility. The dot + label pattern (not just a colored dot) is the compliant solution.

## How to Implement
1. Inventory all status states across your product — collect every status label currently in use
2. Group into semantic categories: map every status to success / warning / error / neutral / info
3. Design a consistent badge anatomy: [dot/icon] + [text label], with background tint for the category
4. Map to semantic color tokens — do not hardcode hex values in badge component
5. Add an accessible text alternative: `aria-label` on icon-only badges, or ensure text label is always visible
6. Create a status vocabulary doc: define what each status label means, when to use it, which semantic category it belongs to
7. Build as a single Badge component with a `status` prop — eliminate one-off badge implementations

## Sources
- Atlassian Design System: Lozenge component — atlassian.design/components/lozenge
- Google Material Design: Chips — m3.material.io/components/chips
- WCAG 2.1: Success Criterion 1.4.1 Use of Color — w3.org/WAI/WCAG21/Understanding/use-of-color
- Salesforce Lightning Design System: Badges — lightningdesignsystem.com/components/badges
