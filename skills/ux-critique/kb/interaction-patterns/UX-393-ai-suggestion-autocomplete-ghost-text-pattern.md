---
id: UX-393
title: AI Suggestion Autocomplete — Ghost Text Pattern
category: Interaction Patterns
subcategory: AI Interaction
tags: [ai-assistance, autocomplete, affordance]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Common interaction pattern that most products with direct manipulation or real-time UI should implement"
---

# UX-393 — AI Suggestion Autocomplete — Ghost Text Pattern

**Category:** Interaction Patterns · AI Interaction
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌──────────────────────────────────────────────────┐
│  Description                                     │
│  ┌────────────────────────────────────────────┐  │
│  │ This project covers the redesign of the    │  │
│  │ customer onboarding flow to reduce drop-   │  │
│  │ off rates and improve time-to-value for    │  │ ← [1] Ghost text
│  │ new enterprise customers.                  │  │    (dimmed)
│  └────────────────────────────────────────────┘  │
│  Tab to accept · Esc to dismiss                  │ ← [2] Hint
└──────────────────────────────────────────────────┘
[1] AI-suggested continuation shown in gray/muted
[2] Clear affordance for accepting or rejecting
```

---

## Context

AI text completion can dramatically speed up content entry — but only if the suggestion UI is unobtrusive, clearly differentiated from user-entered text, and trivially easy to accept or dismiss.

## What & Why

The ghost text pattern (popularized by GitHub Copilot, Notion AI, Gmail Smart Compose) renders AI suggestions inline with the cursor, styled in a muted/gray color to differentiate from confirmed text. The interaction contract:
- **Tab** (or right arrow) to accept the suggestion
- **Esc** or simply continuing to type to dismiss

This pattern is powerful because it's **non-blocking** — users can ignore suggestions entirely without any extra actions. The decision to accept is a single keypress; the decision to reject requires no action at all.

## How to Implement

1. **Visual treatment**: ghost text in 40–50% opacity of the normal text color, same font.
2. **Trigger threshold**: show suggestions after 1–2 seconds of pause, or after completing a sentence.
3. **Accept**: Tab or → key accepts the full suggestion; Ctrl+→ accepts word-by-word.
4. **Dismiss**: Esc, or any typed character that doesn't match the suggestion.
5. **Debounce aggressively**: don't call the AI API on every keystroke — wait for a natural pause.
6. **Show a loading indicator** while the suggestion is being generated (subtle spinner or shimmer in the ghost text area).
7. **Never block the user's typing**: ghost text should not delay or interrupt text entry.

## Sources

- Nielsen Norman Group — Generative AI UX (nngroup.com)
- Google — Smart Compose design principles (research.google)
