---
id: UX-594
title: "Forced AI Control — AI Trap (Responsive Tenet, Guideline G10)"
category: AI/ML Interface Patterns
subcategory: AI Control & Recovery
tags: [ai-assistance, safety, choice-architecture, dark-patterns, transparency]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "AI that acts without user approval erodes autonomy — the core trust violation in human-AI interaction"
---

# UX-594 — Forced AI Control — AI Trap (Responsive Tenet, Guideline G10)

**Category:** AI/ML Interface Patterns · AI Control & Recovery
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ AI acts without approval:
  ┌──────────────────────────────────────┐
  │  ✅ AI Auto-Actions Complete         │
  │                                      │
  │  • Archived 47 old emails            │
  │  • Unsubscribed from 12 newsletters  │
  │  • Changed your display name to      │
  │    "Jason C." (shorter format)       │
  │                                      │
  │  (user never approved these actions) │
  └──────────────────────────────────────┘

✓ AI suggests, user approves:
  ┌──────────────────────────────────────┐
  │  📋 AI Recommendations               │
  │                                      │
  │  Based on your inbox patterns:       │
  │                                      │
  │  [✓] Archive 47 emails older than    │
  │      90 days (0 starred)             │
  │  [ ] Unsubscribe from 12 low-read   │
  │      newsletters                     │
  │  [ ] Shorten display name to         │
  │      "Jason C."                      │
  │                                      │
  │  [ Preview Changes ] [ Apply (1) ]   │
  │                                      │
  │  Selected: 1 of 3 suggestions        │
  └──────────────────────────────────────┘
```

---

## Context

This trap maps to **Microsoft Guideline G10: Scope services when in doubt** under the **Responsive** tenet. When an AI system makes decisions on behalf of the user without first requesting approval, it violates the fundamental principle of user autonomy. Even if the AI's decision is correct, bypassing human approval creates a sense of loss of control that damages trust irreparably.

Guideline G10 specifically instructs: "Engage in disambiguation or gracefully degrade the AI system's services" when the system is uncertain. The trap occurs when systems skip this step and act unilaterally.

## What & Why

AI interfaces fall into the Forced AI Control trap when they automate actions that should require explicit human approval, especially for consequential decisions.

- **Auto-execution of consequential actions** — The AI deletes, archives, sends, purchases, or modifies user data without a confirmation step. Even if the action is "helpful," the user didn't authorize it.
- **Opt-out rather than opt-in defaults** — AI features are enabled by default and take actions unless the user explicitly disables them — which they may not know how to do or even know is happening.
- **Scope creep in automation** — The AI starts with small, low-risk automated actions (sorting emails) and gradually escalates to high-risk actions (unsubscribing, deleting) without re-asking permission for the new scope.
- **Ambiguous agency** — It's unclear whether an action was taken by the user or by the AI. The user discovers changes they didn't make and can't tell what happened.

**Real-world examples:**
- **Facebook's auto-tagging** in photos applied tags without asking, leading to privacy concerns and regulatory action in the EU
- **Google's Smart Reply** correctly presents suggestions as buttons the user must *choose* to send — it never sends on the user's behalf
- **Tesla Autopilot** maintains the principle that the driver must keep hands on the wheel — the AI assists but doesn't override human control
- **Windows Update auto-restarts** became notorious for closing user work without permission, leading Microsoft to add "active hours" controls

## How to Implement

**Default to suggestion mode, not action mode:**

```jsx
function AIActionApproval({ suggestions, onApply }) {
  const [selected, setSelected] = useState(new Set());

  const toggleItem = (id) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div>
      <h3>AI Recommendations</h3>
      <ul role="group" aria-label="Select actions to approve">
        {suggestions.map(s => (
          <li key={s.id}>
            <label className="flex items-start gap-2 py-2">
              <input
                type="checkbox"
                checked={selected.has(s.id)}
                onChange={() => toggleItem(s.id)}
              />
              <div>
                <p className="font-medium">{s.title}</p>
                <p className="text-sm text-gray-500">{s.description}</p>
              </div>
            </label>
          </li>
        ))}
      </ul>
      <button
        onClick={() => onApply([...selected])}
        disabled={selected.size === 0}
      >
        Apply {selected.size} action{selected.size !== 1 ? 's' : ''}
      </button>
    </div>
  );
}
```

**Categorize actions by risk level:**
- **Low risk** (sorting, highlighting, suggesting) → Can auto-execute with easy undo
- **Medium risk** (archiving, filtering, categorizing) → Show inline and require one-click approval
- **High risk** (deleting, sending, purchasing, sharing) → Require explicit confirmation with preview

**Show "AI did this" attribution** — When the AI does take an action (even with approval), clearly mark it in activity logs and UI state so the user can distinguish AI actions from their own.

**Require re-authorization for scope changes** — If an AI feature was approved for one scope (e.g., "organize my inbox"), do not silently expand to a broader scope (e.g., "manage my subscriptions"). Ask again.

**Provide a "what would the AI do?" preview** — Before applying batch actions, show a dry-run preview. Let the user see exactly what will change before committing.

## Sources

- Shari Benko — AI UI Tenets and Traps (sharibenko.com/project/ai-ui-tenets-and-traps)
- Amershi, S., Weld, D., Vorvoreanu, M., et al. — Guidelines for Human-AI Interaction, CHI 2019 (Guideline G10)
- Medlock, M. & Herbst, S. — UI Tenets & Traps (uitraps.com)
- Shneiderman, B. — Human-Centered AI, Oxford University Press, 2022
