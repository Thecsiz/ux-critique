---
id: UX-191
title: Contextual Help Over Static Documentation
category: Desktop-Specific Patterns
subcategory: Help & Onboarding
tags: [enterprise, tooltip, onboarding, progressive-disclosure]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Help and onboarding patterns drive activation in any product with a learning curve"
related:
  - id: UX-438
    type: complements
  - id: UX-442
    type: complements
---

# UX-191 — Contextual Help Over Static Documentation

**Category:** Desktop-Specific Patterns · Help & Onboarding
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
CONTEXTUAL HELP PATTERNS
┌──────────────────────────────────────────────────────────────────┐
│ [?] Tooltip on hover (500ms delay)                               │
│     ╭─────────────────────────────────────────╮                  │
│     │ Confidence Score                        │                  │
│     │ A 0–100 score based on email activity   │                  │
│     │ and job change signals. >70 = high.     │                  │
│     │                         [Learn more →]  │                  │
│     ╰─────────────────────────────────────────╯                  │
│                                                                  │
│ [i] Inline explainer (always visible for complex fields)        │
│     Annual Revenue ────────────────── [?]                        │
│     "Reported ARR in USD at time of last funding round"          │
│                                                                  │
│ [?] Sidebar help panel (triggered per section)                   │
│     Slides in from right — doesn't break flow                    │
└──────────────────────────────────────────────────────────────────┘
```

---

## Context
Desktop applications with non-obvious features, complex data fields, or infrequent workflows where users encounter unfamiliar concepts without leaving the product to read documentation.

## What & Why
Static documentation (help centers, PDFs, onboarding videos) has one fundamental problem: it exists outside the product at the moment users need help. Users who hit a confusing field or behavior are forced to leave the app, search for the right doc, read through generic content, and try to apply it to their specific situation. Most don't bother — they guess or abandon.

Contextual help solves this by delivering relevant information in situ: exactly when and where the user encounters the question. Nielsen Norman Group's research on task abandonment consistently identifies help-seeking friction as a top cause. When help is available without context-switching, usage increases and errors decrease.

**Layers of contextual help**:
1. **Tooltips** (highest frequency, lowest friction): hover-triggered, 1–3 sentences, no images, link to full documentation
2. **Inline explainers**: always-visible secondary text under complex fields — used when the concept requires persistent context (not just on-demand)
3. **Help panels**: a drawer that slides in alongside the current view, showing deep documentation without navigating away
4. **Spotlight/guided tours**: triggered for new users or new features, highlights UI elements and explains their purpose

The principle is: never make a user leave the application to understand a feature they're actively trying to use.

## How to Implement
1. Identify all fields, actions, and concepts that generate support tickets or user confusion — audit support logs
2. Add `[?]` tooltip triggers to every non-obvious field — write 1–3 sentence explanations
3. For complex concepts (scoring algorithms, calculated fields, permission inheritance), add inline subtext below the label
4. Build a help panel component: triggered by a "?" button in section headers, loads relevant documentation
5. Integrate documentation links in tooltips: "Learn more →" links directly to the specific doc section
6. Track tooltip engagement: if a tooltip is never hovered, the field name may be clear enough; if it's hovered constantly, inline explainer may be more appropriate

## Sources
- Nielsen Norman Group: Contextual Help in UIs — nngroup.com/articles/contextual-help
- Apple Human Interface Guidelines: Help — developer.apple.com/design/human-interface-guidelines/help
- Microsoft Fluent Design: Tooltips — fluent2.microsoft.design/components/tooltip
