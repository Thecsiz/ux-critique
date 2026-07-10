# Completeness Pass

Use this after observing the present UI to find required screens, states, or affordances that are absent. Run it for every critique, but spend most of the budget in Flow Mode.

## Contents

- Derivation rule
- Gap triggers
- Three-part gate
- Scope and budgets
- Gap pipeline
- Gap output

## Derivation rule

Derive; do not invent. A gap is valid only when the flow's existing model, brief, journey, or on-canvas behavior requires it. “This could be useful” is a suggestion, not a gap.

## Gap triggers

| Trigger | Ask | Typical absence |
|---|---|---|
| G1 State-set completeness | Does every wait/load/process include pre-assignment, in-progress, overrun, timeout/re-entry, and failure where relevant? | Missing matching or timeout state |
| G2 Interaction-model coverage | If the model includes chat, a call, scan, or co-browse, do start/run/end states exist? | No in-call or call-end screen |
| G3 Interruption and re-entry | Can users leave, return, change inputs, or recover from timeout? | No resume or mid-flow edit path |
| G4 Handoff seams | When ownership changes, does each side have a clear state? | “Will submit” and “submitted” collapsed together |
| G5 Reverse and opt-out | Does each commitment have cancel, undo, or consequence messaging? | Escape hatch with no explanation |
| G6 Error, empty, and edge | Does each present happy path have its required unhappy states? | Payment step with no failure state |

For a single screen, also ask:

- Does it answer the user's next question?
- Are loading, empty, error, and success states defined for visible interactions?
- Does a commitment explain what happens and how to reverse it?
- Does “we'll get back to you” include a notification or revised ETA?

## Three-part gate

Every gap must pass all three checks:

1. **Name the trigger.** No G-trigger or screen-level trigger means no gap.
2. **Scope-check.** Search adjacent screens first. If it already exists, drop it. If the brief explicitly defers it, keep it as `deferred` and name the milestone/source when known.
3. **Name the forcing element.** Point to the exact on-canvas element, brief line, or model statement that requires the missing state. Without existing evidence, drop the candidate.

G3 and G6 need special discipline: do not invent an error for a task the flow never performs.

## Scope and budgets

- `blocker` — the flow cannot ship or demo coherently without it.
- `deferred` — required, but explicitly outside the current milestone.
- `nice-to-have` — improves the experience but is not required; use sparingly.

Budgets:

- Deep Flow: at most 5 gaps.
- Standard/single-screen: at most 2 gaps.
- Zero gaps is valid. State that coverage looks complete; never backfill.

Gaps have their own budget and do not consume the issue cap.

## Gap pipeline

Run gaps through the same controls as issues:

- Skeptic: could a senior designer reasonably say it already exists or is intentionally out of scope?
- Confidence: uncited trigger-grounded gaps are at most `Consider`; a contested gap is `Judgment call`.
- Reconciliation: duplicate `(trigger × what's missing)` pairs merge. `null` citations do not collide.
- Sorting: scope (`blocker`, `deferred`, `nice-to-have`), then confidence.
- IDs: assign `Gap-01`, `Gap-02`, etc. after sorting.

A gap can reach `Act on it` only when a checkable KB entry supports the trigger. Otherwise use `(grounded in trigger Gn + brief)`.

## Gap output

```text
### [Gap-NN] [What's missing]
GAP · Trigger Gn ([name]) · <blocker | deferred | nice-to-have>
Confidence: <Act on it | Consider | Judgment call>

Add: [one sentence naming the missing screen/state/affordance]

What's missing: [specific absence]
Why the flow needs it: [forcing element and consequence]
Suggested:
- [what it contains]
- [where it sits]
Scope: [scope and source]
KB Reference: [UX-NNN or trigger grounding]
Support: [required at read depths when cited]
```

GAP cards have no finding weight, Visual Design, or Interface Design. They replace `Fix` with `Suggested`. In Figma, use the dashed amber GAP treatment from `buildGapCard`.

Grade adjustment:

- One blocker gap caps the grade at Mixed.
- Two or more blocker gaps make the flow Weak.
- Deferred and nice-to-have gaps do not change the grade.
