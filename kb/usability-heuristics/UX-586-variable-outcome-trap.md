---
id: UX-586
title: "Variable Outcome — UI Trap (Habituating Tenet)"
category: Usability Heuristics
subcategory: Language & Conventions
tags: [consistency, mental-model, feedback, error-recovery, trust]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "When the same action produces different results in different places, users can't build reliable habits — consistency is the foundation of learnability"
---

# UX-586 — Variable Outcome — UI Trap (Habituating Tenet)

**Category:** Usability Heuristics · Language & Conventions
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Variable Outcome trap — Delete behaves differently:
  ┌──────────────────────────────────────┐
  │  Inbox:                              │
  │  ┌────────────────────────────────┐  │
  │  │ ✉ Meeting notes    [Delete]   │  │
  │  │ → Moves to Trash (recoverable) │  │
  │  └────────────────────────────────┘  │
  │                                      │
  │  Drafts:                             │
  │  ┌────────────────────────────────┐  │
  │  │ ✉ Draft reply      [Delete]   │  │
  │  │ → Permanently deleted (!)       │  │
  │  └────────────────────────────────┘  │
  │                                      │
  │  (same "Delete" button, same icon,   │
  │   completely different consequences) │
  └──────────────────────────────────────┘

✓ Fixed — consistent behavior, clear when different:
  ┌──────────────────────────────────────┐
  │  Inbox:                              │
  │  ┌────────────────────────────────┐  │
  │  │ ✉ Meeting notes    [Delete]   │  │
  │  │ → Moves to Trash               │  │
  │  └────────────────────────────────┘  │
  │                                      │
  │  Drafts:                             │
  │  ┌────────────────────────────────┐  │
  │  │ ✉ Draft reply      [Discard]  │  │
  │  │ → "Discard this draft? This    │  │
  │  │    can't be undone."           │  │
  │  │   [Cancel] [Discard]           │  │
  │  └────────────────────────────────┘  │
  └──────────────────────────────────────┘
```

---

## Context

The **Variable Outcome** trap is one of four traps under the **Habituating** tenet in the UI Tenets & Traps framework (Medlock & Herbst, 2017). It fires when the consequences of the same user action vary depending on where in the application it's performed — without clear indication that the behavior differs.

Habituation requires predictability. When users learn that pressing "Delete" moves items to trash, they form a rule: *delete = soft, recoverable*. They stop reading confirmation dialogs and click confidently. When the system breaks this rule in a different context — permanently deleting without recovery — the user's learned habit becomes a liability.

This trap is particularly dangerous because it strikes experienced users hardest. Novices read every dialog and proceed cautiously. Experts who have learned the system's patterns rely on muscle memory and habituation. Variable outcomes punish expertise.

## What & Why

The trap undermines habituation through broken predictive models:

- **Rule-based behavior** — Users form simple rules: "Delete sends to trash," "Back goes to the previous page," "Enter submits the form." These rules enable fast, confident interaction. When the rule breaks in a specific context, the user has no reason to expect the exception.
- **Transfer failure** — Cognitive science calls this "negative transfer" — when a skill learned in one context actively harms performance in another. The more thoroughly a user has learned the "normal" behavior, the more vulnerable they are to the variable outcome.
- **Silent divergence** — The trap is most severe when the different behavior produces no warning. If Delete in the Inbox moves to Trash silently, and Delete in Drafts permanently deletes silently, the user discovers the difference only after the damage is done.
- **Error attribution** — Users blame themselves ("I should have been more careful") rather than the system, making them less likely to report the problem. Meanwhile, the inconsistency continues to trap other users.

**Common instances of variable outcomes:**

| Action | Context A | Context B | Problem |
|--------|-----------|-----------|---------|
| Delete | Moves to Trash | Permanently deletes | Different severity, same label |
| Back button | Goes to previous page | Goes to parent section | Spatial vs. hierarchical navigation |
| Enter key | Submits form | Adds new line | Form vs. text field context |
| Swipe left | Archives message | Deletes message | Different apps or different sections |
| Close (×) | Saves and closes | Discards and closes | Inconsistent save behavior |

## How to Implement

**Use different labels for different consequences**

```jsx
// ✗ Bad: same label, different outcomes
<Button onClick={softDelete}>Delete</Button>   // in inbox
<Button onClick={hardDelete}>Delete</Button>    // in drafts

// ✓ Good: label signals the different outcome
<Button onClick={softDelete}>Delete</Button>    // in inbox
<Button onClick={confirmDiscard}>Discard</Button> // in drafts — different word
```

**When the same action must behave differently, explain the difference**

```jsx
function DeleteButton({ item, isPermanent }) {
  const handleDelete = () => {
    if (isPermanent) {
      // Require explicit confirmation for the atypical behavior
      setShowConfirm(true);
    } else {
      softDelete(item);
      showToast(`Moved to Trash. Undo?`);
    }
  };

  return (
    <>
      <button
        onClick={handleDelete}
        className={`text-sm ${
          isPermanent ? 'text-red-600' : 'text-gray-600'
        }`}
      >
        {isPermanent ? 'Delete permanently' : 'Delete'}
      </button>

      {showConfirm && (
        <Dialog>
          <p className="text-sm text-gray-700">
            Drafts can't be recovered after deletion.
            This is different from deleting inbox messages,
            which go to Trash.
          </p>
          <div className="flex gap-2 mt-4">
            <Button variant="secondary" onClick={() => setShowConfirm(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => hardDelete(item)}>
              Delete permanently
            </Button>
          </div>
        </Dialog>
      )}
    </>
  );
}
```

**Standardize behavior across contexts wherever possible**

The best fix is often to make the behavior the same everywhere:

```jsx
// Unified delete behavior — always soft-delete
async function deleteItem(item) {
  await api.softDelete(item.id);
  // Works the same in inbox, drafts, archive, and everywhere else
  showUndoToast(`"${item.title}" moved to Trash`, () => api.restore(item.id));
}
```

**Audit your app for variable outcomes:**
1. List every destructive or state-changing action (delete, close, submit, navigate).
2. For each action, check its behavior in every context where it appears.
3. Flag any cases where the same label produces different outcomes.
4. Fix by either unifying behavior or differentiating labels.

## Sources

- Medlock, M. & Herbst, S. — UI Tenets & Traps Framework (uitraps.com)
- Nielsen, J. — 10 Usability Heuristics, #4: Consistency and Standards (nngroup.com)
- Norman, D. — The Design of Everyday Things, Chapter 2: The Psychology of Everyday Actions (2013)
- Singley, M.K. & Anderson, J.R. — The Transfer of Cognitive Skill (1989)
- Tognazzini, B. — First Principles of Interaction Design: Consistency (asktog.com)
