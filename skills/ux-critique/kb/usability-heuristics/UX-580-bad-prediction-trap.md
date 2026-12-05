---
id: UX-580
title: "Bad Prediction — UI Trap (Efficient Tenet)"
category: Usability Heuristics
subcategory: System Feedback
tags: [autocomplete, defaults, error-recovery, cognitive-load, feedback]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Bad autocomplete and smart defaults that guess wrong waste more time than no prediction at all — getting this right is critical"
---

# UX-580 — Bad Prediction — UI Trap (Efficient Tenet)

**Category:** Usability Heuristics · System Feedback
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Bad Prediction trap — autocorrect overrides user intent:
  ┌──────────────────────────────────────┐
  │  Search flights                      │
  │  ┌────────────────────────────────┐  │
  │  │ From: [SFO — San Francisco   ] │  │
  │  │ To:   [typing "Mel"]           │  │
  │  │  ┌──────────────────────────┐  │  │
  │  │  │ Melbourne, AU (MEL)  ←── │  │  │
  │  │  │ Memphis, TN (MEM)       │  │  │
  │  │  │ Melilla, ES (MLN)       │  │  │
  │  │  └──────────────────────────┘  │  │
  │  │ (user presses Enter quickly,   │  │
  │  │  system auto-selects Melbourne │  │
  │  │  — they wanted Memphis)        │  │
  │  └────────────────────────────────┘  │
  └──────────────────────────────────────┘

✓ Fixed — predictions assist, never override:
  ┌──────────────────────────────────────┐
  │  Search flights                      │
  │  ┌────────────────────────────────┐  │
  │  │ From: [SFO — San Francisco   ] │  │
  │  │ To:   [Mel__________________ ] │  │
  │  │  ┌──────────────────────────┐  │  │
  │  │  │ ★ Memphis, TN (MEM)     │  │  │
  │  │  │   You flew here 3×      │  │  │
  │  │  │ Melbourne, AU (MEL)     │  │  │
  │  │  │ Melilla, ES (MLN)       │  │  │
  │  │  └──────────────────────────┘  │  │
  │  │ (user history ranks Memphis    │  │
  │  │  first — Enter still requires  │  │
  │  │  explicit selection)           │  │
  │  └────────────────────────────────┘  │
  └──────────────────────────────────────┘
```

---

## Context

The **Bad Prediction** trap is one of four traps under the **Efficient** tenet in the UI Tenets & Traps framework (Medlock & Herbst, 2017). It fires when the user must correct the system's incorrect prediction of their intent — whether through autocomplete, autofill, smart defaults, autocorrect, or AI-powered suggestions.

Predictions are meant to save effort, but a wrong prediction is worse than no prediction. When the system guesses wrong, the user must: (1) notice the error, (2) undo the incorrect selection, and (3) manually enter the correct value — three steps instead of the one step of just typing it themselves. The frustration is amplified because the user feels tricked by a feature that was supposed to help.

This trap has become more prevalent with AI-powered interfaces. Copilot-style code completions, smart compose in email, and predictive search all introduce high-frequency predictions that occasionally misfire. The trap's severity depends on how easy the incorrect prediction is to notice and correct.

## What & Why

Bad predictions damage efficiency through an asymmetric cost structure:

- **Correction cost > typing cost** — Selecting, deleting, and retyping a wrongly predicted value takes 2-4× longer than typing the correct value from scratch. This is especially true on mobile, where text selection is imprecise.
- **Inattentional acceptance** — Users develop autopilot behaviors around predictions. When autocomplete works 95% of the time, users stop reading the suggestion and press Tab/Enter reflexively. That 5% failure rate produces errors that propagate downstream (wrong address shipped to, wrong recipient emailed, wrong city booked).
- **Trust degradation cycle** — After a few bad predictions, users disable the feature entirely or ignore all suggestions, losing the efficiency benefit for the 95% of cases where it would have helped.
- **Context blindness** — Many prediction systems use global popularity rather than user context. A flight search from SFO to "Mel*" alphabetically suggests Melbourne first, even though the user has flown to Memphis 12 times and Melbourne never.

**The prediction quality spectrum:**

| Quality | User Experience |
|---------|----------------|
| >95% accuracy | Users trust and rely on predictions |
| 80-95% accuracy | Useful if easy to dismiss and correct |
| 50-80% accuracy | More annoying than helpful — users start ignoring |
| <50% accuracy | Actively harmful — should be removed |

## How to Implement

**Rank predictions by user context, not global popularity**

```jsx
function AirportAutocomplete({ query, userHistory }) {
  const results = searchAirports(query);

  // Boost results the user has actually selected before
  const ranked = results.sort((a, b) => {
    const aFreq = userHistory[a.code] ?? 0;
    const bFreq = userHistory[b.code] ?? 0;
    return bFreq - aFreq; // Most-used first
  });

  return (
    <ul role="listbox" className="border rounded-lg shadow-lg divide-y">
      {ranked.map((airport, i) => (
        <li
          key={airport.code}
          role="option"
          className="px-3 py-2 hover:bg-blue-50 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span>
              {airport.city} ({airport.code})
            </span>
            {userHistory[airport.code] && (
              <span className="text-xs text-gray-400">
                ★ Used {userHistory[airport.code]}×
              </span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
```

**Never auto-commit predictions — require explicit selection**

```jsx
// ✗ Bad: Enter key auto-selects first suggestion
onKeyDown={(e) => {
  if (e.key === 'Enter') selectSuggestion(suggestions[0]);
}}

// ✓ Good: Enter key only commits if user has actively highlighted a suggestion
onKeyDown={(e) => {
  if (e.key === 'Enter' && highlightedIndex >= 0) {
    selectSuggestion(suggestions[highlightedIndex]);
  }
}}
```

**Make corrections effortless**

- **Inline editing** — After a prediction is accepted, clicking it should immediately make it editable again, not require navigating back.
- **Clear affordance** — Show an × button on accepted predictions so users can clear and start over.
- **Undo** — Support Ctrl+Z to revert the last accepted prediction.

**Signal prediction confidence** — When the system is less certain, show the suggestion as a ghost/placeholder rather than a committed value. Let the user Tab to accept or just keep typing to override.

```css
/* Low-confidence prediction shown as ghost text */
.prediction-ghost {
  color: var(--color-gray-400);
  pointer-events: none;
}
```

## Sources

- Medlock, M. & Herbst, S. — UI Tenets & Traps Framework (uitraps.com)
- Nielsen, J. — Autocomplete Suggestions: UX Guidelines (nngroup.com, 2016)
- Teevan, J. et al. — Slow Queries, Fast Answers: Predictive Search Suggestions (SIGIR 2014)
- Amershi, S. et al. — Guidelines for Human-AI Interaction (CHI 2019)
