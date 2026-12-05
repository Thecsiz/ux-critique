---
id: UX-546
title: "Error Prevention (Nielsen Heuristic #5)"
category: Usability Heuristics
subcategory: Error Recovery
tags: [error-recovery, validation, safety, destructive-actions, heuristic-evaluation]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Preventing errors is always cheaper than recovering from them — applies to every interactive system"
---

# UX-546 — Error Prevention (Nielsen Heuristic #5)

**Category:** Usability Heuristics · Error Recovery
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Error-prone date input:
  ┌──────────────────────────────┐
  │  Departure: [___________]    │  ← free text, any format
  │  Return:    [___________]    │  ← can enter return before departure
  │                              │
  │  [ Search Flights ]          │
  └──────────────────────────────┘
  "Invalid date format" after submit

✓ Error-preventing date input:
  ┌──────────────────────────────┐
  │  Departure: [Apr 15, 2026 ▼] │  ← date picker, past dates disabled
  │  Return:    [Apr 22, 2026 ▼] │  ← only dates after departure enabled
  │                              │
  │  ℹ 7-night trip              │  ← computed confirmation
  │  [ Search Flights ]          │
  └──────────────────────────────┘
  Impossible to enter invalid combination
```

---

## Context

Nielsen's Heuristic #5 states: "Even better than good error messages is a careful design which prevents a problem from occurring in the first place. Either eliminate error-prone conditions or check for them and present users with a confirmation option before they commit to the action."

There are two types of errors this heuristic addresses. **Slips** are unconscious errors — the user intended the right action but executed it wrong (typo, misclick, selecting the wrong item in a list). **Mistakes** are conscious errors — the user formed the wrong intention because the system was confusing (choosing the wrong option because the labels were ambiguous, entering data in the wrong format because no guidance was given).

The best error prevention makes the error structurally impossible. A date picker that grays out invalid dates prevents bad date entry entirely. A type-ahead that only allows valid selections eliminates typos. Constraints built into the UI are always superior to validation messages after the fact.

## What & Why

Prevention is the highest-leverage investment in usability. Every prevented error saves the cost of the error message, the user's confusion, the recovery flow, and the potential abandonment.

- **Constrained inputs** — Use the most restrictive input type that fits the data. Date pickers instead of text fields for dates. Dropdowns instead of free text for known option sets. Number inputs with min/max for bounded values. Stepper controls for small numeric ranges. The more constrained the input, the fewer invalid states are possible.
- **Smart defaults** — Pre-fill fields with the most likely value. Default the country to the user's locale. Default the date to today. Default quantity to 1. Good defaults prevent errors of omission and reduce the number of decisions users need to make.
- **Inline validation** — Validate as the user types, not after submission. Show password strength requirements as they're met. Show character counts approaching limits. Validate email format on blur. Immediate feedback lets users correct course before they've moved on.
- **Confirmation for irreversible actions** — While confirmation dialogs are often overused (see UX-515), they are appropriate for truly destructive, irreversible actions. The confirmation should describe the specific consequence: "This will permanently delete 47 invoices and cannot be undone" not "Are you sure?"
- **Disabling invalid paths** — Gray out and disable actions that cannot be performed in the current state. A "Submit" button should be disabled until required fields are valid. A "Next" button in a wizard should be disabled until the current step is complete. This communicates constraints visually.
- **Suggestion and correction** — When the system can guess what the user meant, offer a correction: "Did you mean gmail.com?" for email typos, fuzzy search matching for misspelled queries, address verification for shipping forms.

## How to Implement

**Constrained date inputs**

```jsx
function DateRangePicker({ departure, onDepartureChange, onReturnChange }) {
  const today = new Date();
  return (
    <div className="flex gap-4">
      <DatePicker
        label="Departure"
        minDate={today}
        value={departure}
        onChange={onDepartureChange}
      />
      <DatePicker
        label="Return"
        minDate={departure || today}
        onChange={onReturnChange}
      />
    </div>
  );
}
```

**Inline email validation with suggestion**

```jsx
function EmailField({ value, onChange }) {
  const [suggestion, setSuggestion] = useState(null);

  function handleBlur() {
    const typos = { 'gmial.com': 'gmail.com', 'yaho.com': 'yahoo.com' };
    const domain = value.split('@')[1];
    if (typos[domain]) {
      setSuggestion(value.replace(domain, typos[domain]));
    }
  }

  return (
    <div>
      <input type="email" value={value} onChange={onChange} onBlur={handleBlur} />
      {suggestion && (
        <p className="text-sm text-blue-600">
          Did you mean <button onClick={() => onChange(suggestion)}>{suggestion}</button>?
        </p>
      )}
    </div>
  );
}
```

**Destructive action safeguard** — For bulk deletions or account-level actions, require typing a confirmation phrase (e.g., "delete my account") rather than just clicking a button. This prevents slips while ensuring the user has consciously committed.

**Disabled submit until valid** — Track form validity in state and disable the submit button until all required fields pass validation. Combine with inline field errors so users know what to fix.

## Sources

- Jakob Nielsen — 10 Usability Heuristics for User Interface Design, #5 (nngroup.com)
- Nielsen Norman Group — Preventing User Errors (nngroup.com)
- Don Norman — The Design of Everyday Things, Chapter 5: Human Error (2013)
- Reason, J. — Human Error (1990)
