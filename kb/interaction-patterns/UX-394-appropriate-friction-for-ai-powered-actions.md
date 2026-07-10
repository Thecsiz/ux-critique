---
id: UX-394
title: Appropriate Friction for AI-Powered Actions
category: Interaction Patterns
subcategory: AI Interaction
tags: [ai-assistance, friction, destructive-actions, safety]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Common interaction pattern that most products with direct manipulation or real-time UI should implement"
---

# UX-394 — Appropriate Friction for AI-Powered Actions

**Category:** Interaction Patterns · AI Interaction
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Low-stakes (no friction needed):
  [AI summarizes text] → shows summary → done

Medium-stakes (preview + confirm):
  [AI drafts email] →
  ┌─────────────────────────────────┐
  │ Review before sending:          │
  │ "Hi Sarah, following up on..."  │
  │ [Edit]  [Send]  [Discard]       │
  └─────────────────────────────────┘

High-stakes (explicit review required):
  [AI bulk-updates 200 records] →
  ┌─────────────────────────────────┐
  │ ⚠ This will update 200 records  │
  │ Preview changes: [Show details] │
  │ [Cancel]  [Review & Confirm]    │
  └─────────────────────────────────┘
```

---

## Context

AI-powered actions vary enormously in reversibility and impact. Frictionless AI interactions are ideal for low-stakes, easily reversible actions. But for actions that send communications, modify data at scale, or can't be undone, appropriate friction protects users from AI errors.

## What & Why

Friction in AI interactions should be proportional to:
1. **Reversibility**: can this be undone?
2. **Scope**: how many records/users/items are affected?
3. **Consequence**: could this cause harm, embarrassment, or data loss?
4. **AI confidence**: is the AI uncertain?

Too little friction for high-stakes actions = user distrust and serious errors.
Too much friction for low-stakes actions = users stop using AI features.

The goal is **calibrated friction**: match the friction level to the action's risk profile.

## How to Implement

1. **Low-stakes, reversible** — (summarize, draft, suggest): show output, no confirmation needed. Show feedback within 400ms of the user action to maintain the perception of direct manipulation.
2. **Medium-stakes** — (send message, create record): preview with edit + confirm.
3. **High-stakes, irreversible** — (bulk update, delete, send to many): require explicit review, show scope/impact.
4. **Always allow editing** — AI output should be editable before confirmation. Show feedback within 400ms of the user action to maintain the perception of direct manipulation.
5. **Show what will happen** — "This will send an email to 47 people" not just "Confirm.". Apply this consistently across all instances in the interface to build user expectations.
6. **Build undo for as many AI actions as possible** — reduces need for pre-confirmation friction. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).

## Sources

- Nielsen Norman Group — Appropriate AI Friction (nngroup.com)
- Nielsen Norman Group — Generative AI in UX (nngroup.com)
