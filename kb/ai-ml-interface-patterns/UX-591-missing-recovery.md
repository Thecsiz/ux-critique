---
id: UX-591
title: "Missing Recovery — AI Trap (Forgiving Tenet, Guideline G9)"
category: AI/ML Interface Patterns
subcategory: AI Control & Recovery
tags: [ai-assistance, error-recovery, undo, feedback, safety]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "AI systems are probabilistic — they will be wrong, and users must always have a path to correct the output"
---

# UX-591 — Missing Recovery — AI Trap (Forgiving Tenet, Guideline G9)

**Category:** AI/ML Interface Patterns · AI Control & Recovery
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ No recovery path — AI acts, user is stuck:
  ┌──────────────────────────────────────┐
  │  AI Auto-Categorized Your Expenses   │
  │                                      │
  │  ✓ "Uber — $34.50"  → Travel         │
  │  ✓ "Staples — $89"  → Office         │
  │  ✓ "Lunch — $22"    → Entertainment  │ ← wrong
  │                                      │
  │  All items have been filed.          │
  │  (no way to change categories)       │
  └──────────────────────────────────────┘

✓ Clear correction path at every step:
  ┌──────────────────────────────────────┐
  │  AI-Suggested Categories             │
  │                                      │
  │  "Uber — $34.50"                     │
  │  → Travel  [✓ Accept] [✎ Change]    │
  │                                      │
  │  "Staples — $89"                     │
  │  → Office  [✓ Accept] [✎ Change]    │
  │                                      │
  │  "Lunch — $22"                       │
  │  → Entertainment [✓] [✎ Change]     │
  │    ┌──────────────────────┐          │
  │    │ [●] Meals & Dining   │ ← user  │
  │    │ [ ] Entertainment    │   picks  │
  │    │ [ ] Business Meals   │          │
  │    └──────────────────────┘          │
  │                                      │
  │  [ Apply All ] [ Review Each ]       │
  └──────────────────────────────────────┘
```

---

## Context

This trap maps to **Microsoft Guideline G9: Support efficient correction** under the **Forgiving** tenet. AI systems produce probabilistic outputs — they *will* be wrong some percentage of the time. When the system provides no mechanism to correct, refine, or undo an AI-driven decision, users lose trust rapidly and abandon the feature.

The original T&T framework includes "Irreversible Action" as a trap under Forgiving. Missing Recovery extends this specifically to AI contexts where the system has acted autonomously and the user needs to fix what the AI got wrong — not just undo their own mistake, but correct the *machine's* mistake.

## What & Why

AI interfaces fall into the Missing Recovery trap when they treat AI output as final, make corrections harder than manual entry, or hide the path to override a decision.

- **Auto-applied decisions with no undo** — The AI categorizes, tags, filters, or routes content without giving the user a way to change the result after the fact. The damage compounds: if the AI categorizes 100 items and 10 are wrong, the user must hunt for errors with no efficient correction mechanism.
- **Correction is harder than doing it manually** — If correcting an AI suggestion takes more clicks than the manual process, users will disable the AI entirely. The correction path must be *easier* than the original task, not harder.
- **No inline correction** — The user must navigate to a separate settings page, submit a support ticket, or restart the entire flow to fix one AI mistake. Correction should happen at the point of error.
- **Batch decisions with no granularity** — The AI processes a set of items and applies decisions to all of them. The user can only accept or reject the entire batch, not individual items.

**Real-world examples:**
- **Gmail Smart Categories** lets users drag emails between tabs (Primary, Promotions, Social), training the model inline — excellent recovery
- **Spotify Discover Weekly** provides no mechanism to say "this recommendation was wrong" — users can only skip
- **Google Photos face grouping** allows merging and splitting face clusters — inline correction that trains the model
- **Autocorrect on mobile** allows immediate tap-to-revert — the original word appears as a suggestion after auto-correction

## How to Implement

**Always surface the AI's decision as a suggestion, not an action:**

```jsx
function AISuggestion({ suggestion, onAccept, onReject, onEdit }) {
  return (
    <div role="group" aria-label={`AI suggestion: ${suggestion.label}`}>
      <p className="text-sm text-gray-500">AI suggested:</p>
      <p className="font-medium">{suggestion.label}</p>
      <div className="flex gap-2 mt-2">
        <button onClick={onAccept} className="btn-primary-sm">
          Accept
        </button>
        <button onClick={onEdit} className="btn-secondary-sm">
          Change
        </button>
        <button onClick={onReject} className="btn-ghost-sm">
          Dismiss
        </button>
      </div>
    </div>
  );
}
```

**Provide inline correction at the point of output** — Every AI-generated label, category, or decision should have an edit affordance directly adjacent to it. Do not require navigation to a different page.

**Support batch review with individual override** — When the AI processes multiple items, provide both "Apply all" and "Review each" options. Within the review, allow accepting/editing individual items while keeping the rest.

**Show the original state** — After the AI modifies something, keep the original accessible. Show "Changed from X to Y" so users can evaluate and revert.

**Make correction train the model** — When users correct AI output, use that signal to improve future predictions. And tell the user you're doing it (see UX-601, Hidden Feedback Impact).

**Time-window undo** — For AI actions that take effect immediately (auto-replies, auto-filing), provide a brief undo window (5-10 seconds) before the action becomes permanent, similar to Gmail's "Undo send."

## Sources

- Shari Benko — AI UI Tenets and Traps (sharibenko.com/project/ai-ui-tenets-and-traps)
- Amershi, S., Weld, D., Vorvoreanu, M., et al. — Guidelines for Human-AI Interaction, CHI 2019 (Guideline G9)
- Medlock, M. & Herbst, S. — UI Tenets & Traps (uitraps.com)
- Kocielnik, R., Amershi, S., Bennett, P. — Will You Accept an Imperfect AI? Exploring Designs for Adjusting End-user Expectations, CHI 2019
