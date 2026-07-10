---
id: UX-593
title: "Difficult AI Dismissal — AI Trap (Responsive Tenet, Guideline G8)"
category: AI/ML Interface Patterns
subcategory: AI Control & Recovery
tags: [ai-assistance, feedback, progressive-disclosure, affordance, simplicity]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Users who can't easily dismiss AI suggestions feel trapped — the fastest path to disabling AI features entirely"
---

# UX-593 — Difficult AI Dismissal — AI Trap (Responsive Tenet, Guideline G8)

**Category:** AI/ML Interface Patterns · AI Control & Recovery
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Difficult to dismiss — persistent, blocking:
  ┌──────────────────────────────────────┐
  │  Document Editor                     │
  │  ┌────────────────────────────────┐  │
  │  │ 🤖 AI Writing Assistant        │  │
  │  │                                │  │
  │  │ I notice you're writing a      │  │
  │  │ report. Want me to help?       │  │
  │  │                                │  │
  │  │ [ Yes, help me ]               │  │
  │  │ [ Maybe later ]  ← reappears  │  │
  │  │                    in 5 min    │  │
  │  └────────────────────────────────┘  │
  │  (no permanent dismiss, covers       │
  │   content, blocks interaction)       │
  └──────────────────────────────────────┘

✓ Easy, permanent dismissal:
  ┌──────────────────────────────────────┐
  │  Document Editor              [🤖]  │
  │                                ↑     │
  │  The quick brown fox jumped    icon  │
  │  over the lazy dog. The report shows │
  │  quarterly...                  in    │
  │                               toolbar│
  │  ┌─ ghost text suggestion ─────┐     │
  │  │ ...revenue increased by 12% │     │
  │  └─────── Tab to accept, Esc ──┘     │
  │                                      │
  │  (Esc dismisses inline, 🤖 icon     │
  │   toggles assistant on/off,          │
  │   preference persists across         │
  │   sessions)                          │
  └──────────────────────────────────────┘
```

---

## Context

This trap maps to **Microsoft Guideline G8: Support efficient dismissal** under the **Responsive** tenet. When users encounter an AI suggestion they don't want, the system must make dismissal as effortless as possible — ideally a single action (Escape key, swipe, tap away) with no friction, no confirmation dialog, and no guilt-tripping microcopy.

The inverse of this trap — making AI features easy to invoke (G7/UX-606) — creates a natural tension. The solution is asymmetric design: invoking is intentional (requires a deliberate action), but dismissing is effortless (requires minimal or zero action).

## What & Why

AI interfaces fall into the Difficult AI Dismissal trap when they make it hard, slow, or emotionally costly to say "no" to AI suggestions.

- **No dismiss affordance** — The AI panel has no close button, or the close button is visually hidden. The user must figure out how to get rid of it.
- **Temporary dismissal only** — Clicking "Not now" or "Maybe later" makes the suggestion reappear after a timer, training the user that dismissal doesn't work.
- **Guilt-tripping microcopy** — "Are you sure? This could save you 30 minutes!" or "You'll miss out on personalized recommendations" — language designed to make the user feel bad about dismissing.
- **Dismissal requires navigation** — The user must go to Settings > AI Features > Disable to stop suggestions, rather than dismissing at the point of interruption.
- **Blocking modals** — AI suggestions presented as modal dialogs that require an explicit button click to dismiss, preventing interaction with the underlying content.

**Real-world examples:**
- **GitHub Copilot** handles dismissal well: press Escape or just keep typing — the ghost text disappears silently
- **LinkedIn's "AI-powered" job alerts** are notoriously hard to fully disable — dismissing one doesn't prevent others
- **Grammarly's suggestions** can be dismissed with a single click, but the sidebar persists and continues generating new suggestions
- **Smart Compose (Gmail)** is excellent — press Escape or simply don't press Tab, and the suggestion vanishes without friction

## How to Implement

**Single-action dismissal at every touchpoint:**

```jsx
function AISuggestionOverlay({ suggestion, onAccept, onDismiss }) {
  // Escape key always dismisses
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onDismiss();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onDismiss]);

  return (
    <div
      className="relative inline-flex items-center gap-1"
      role="status"
      aria-live="polite"
    >
      <span className="text-gray-400 italic">{suggestion}</span>
      <span className="text-xs text-gray-400">
        Tab ↹ to accept · Esc to dismiss
      </span>
    </div>
  );
}
```

**Provide three levels of dismissal:**
1. **Dismiss this suggestion** — Single action (Esc, click away, swipe). No confirmation.
2. **Dismiss this type of suggestion** — "Don't suggest this kind of thing." Accessible from a "..." menu on the suggestion itself.
3. **Disable the feature entirely** — Global toggle in settings, but also reachable from the suggestion context menu.

**Never guilt-trip** — Use neutral language: "Dismiss" or "Not interested" — not "Are you sure you want to miss out?"

**Respect dismissal permanently** — If the user dismisses a specific suggestion, never show it again. If they dismiss a category, suppress that category until they re-enable it.

**Auto-dismiss on user action** — If the user starts performing the action the AI was suggesting they do differently, auto-dismiss the suggestion. They've made their choice.

**Non-blocking presentation** — Default to inline or toast-style suggestions that don't block interaction with the underlying content. Reserve modals for genuinely critical AI alerts (safety, security).

## Sources

- Shari Benko — AI UI Tenets and Traps (sharibenko.com/project/ai-ui-tenets-and-traps)
- Amershi, S., Weld, D., Vorvoreanu, M., et al. — Guidelines for Human-AI Interaction, CHI 2019 (Guideline G8)
- Medlock, M. & Herbst, S. — UI Tenets & Traps (uitraps.com)
- Kocielnik, R., Amershi, S., Bennett, P. — Will You Accept an Imperfect AI?, CHI 2019
