# Flow Mode

Use this when the user shares multiple sequential screens, names a journey/end-to-end flow, supplies multi-state PRD context, or a Figma page has more than three relevant full-screen artboards.

## Contents

- Flow contract
- Progress contract
- Pass 1: synthesis
- Pass 2: per-screen critique
- Parallel authoring
- Central reconciliation and rendering
- Coverage and metrics

## Flow contract

Analyze the flow before individual screens. The order is:

1. Discover and screenshot every in-scope screen.
2. Declare coverage and run the Completeness Pass.
3. Form the flow-level synthesis.
4. Author per-screen findings.
5. Reconcile the combined render set globally.
6. Render each per-screen and flow-level surface exactly once.
7. Verify and summarize.

When Figma writeback is active, keep full critique prose in Figma. Chat receives coverage, progress, and the final summary—not duplicate cards.

## Progress contract

For Deep Flow, prevent dead air without narrating internal reasoning.

At start, show an estimate based on roughly 3–4 minutes per screen:

```text
┌─ ux-critique ─── deep flow ─┐
│ <flow> · <N> screens + synthesis · est. ~<N×3.5> min │
└──────────────────────────────────┘
```

Create one task per screen plus one synthesis task when the host supports task lists. Mark screens and synthesis in progress and complete as work lands. Emit one heartbeat per completed screen:

```text
● <screen> · <k> findings · ✓ <reviewed | drawn>
▓▓▓▓▓▓▓░░░ <done>/<total> · ~<remaining×3.5> min left
```

Use `drawn` only when authorized Figma cards actually landed; otherwise use `reviewed`. Use serial status lines when the host lacks task-list support. Do not fabricate precise elapsed time.

Close progress with a final summary frame and full gauge after the synthesis task completes. Include every screen's finding count and `reviewed`/`drawn` status.

## Pass 1: synthesis

Complete Pass 1 before per-screen KB reads or authoring:

1. Screenshot every relevant screen; no silent drops.
2. Publish a coverage table. Each screen is `Will critique` or `Solid — [specific reason]`.
3. Add `Gaps: none` or `Gaps: N — M blockers · K deferred`.
4. Run [`completeness-pass.md`](./completeness-pass.md) across the whole flow.
5. Draft the flow-level User Context and overall tension.
6. Calculate per-screen placement coordinates if Figma writeback is active.

Analyze synthesis here, but do not draw duplicate flow cards. Render the final Brief, Flow User Context, and Overall Assessment once after global reconciliation.

## Pass 2: per-screen critique

For each `Will critique` screen, author 1–2 findings through the standard pipeline: observation, KB read, quote-or-skip, skeptic, confidence, and weight. For each `Solid` screen, author a concise “What's Working” note naming patterns to preserve.

Read all selected KB entries in parallel when the host supports parallel reads. Do not output full critique prose between Figma card writes.

## Parallel authoring

Default to parallel authoring when at least four screens need critique, unless the user passes `--serial` or the host lacks workers.

- Finish Pass 1 first.
- Give each read-only worker only its screenshot path, metadata text, Brief, relevant product context, KB root, and 1–2 finding budget.
- Workers run the per-screen pipeline and return canonical issue objects from `finding-schema.md`.
- Workers never write to Figma, change files, reconcile IDs, or compute global receipts.
- A failed worker leaves a visible “critique unavailable” result; never silently drop a screen.

Use serial Pass 2 for three or fewer will-critique screens.

## Central reconciliation and rendering

The orchestrator must:

1. Combine all issues and gaps.
2. Run global citation uniqueness, root-cause merging, caps, sorting, and ID assignment.
3. Derive severity, skeptic, and validator receipts from the final rendered set—not worker totals.
4. Render the reconciled critique in the active channel after the barrier.
5. When authorized Figma writeback is active, render all cards sequentially: the Brief once, each per-screen card once, and exactly two final synthesis cards once—Flow User Context and Overall Assessment.
6. When Figma writeback is inactive, render the same objects in chat without Figma placement or draw-status claims.
7. Run channel-appropriate coverage verification; add overlap verification only for Figma.

When Figma writeback is authorized, place synthesis cards in the tagged flow container below the per-screen row. Use `ensureFlowContainer` and the FLOW treatment. Follow the detailed placement and rerun rules in `figma-output-mode.md`.

## Coverage and metrics

“What's Working” cards prove every screen was reviewed and tell the designer what to keep. Use the green SOLID treatment.

When the user provides a metric or OKR, add `Metric risk` only when a specific defensible connection exists. Never force a metric onto every finding.

Finish with a table of screen, issue, severity, and completion status, then the overall grade, tally, validator/skeptic receipts, and top opportunities. Use draw status only when Figma writeback is active.
