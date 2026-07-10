# Brief and Stage Detection

Use this reference when situating a critique, handling weak context, reviewing a flow, or deciding whether visible incompleteness is a real issue or simply the current design stage.

## Contents

- Mode-first ordering
- Brief inference
- Designer check-in
- Flow framing
- Stage detection
- Downstream use

## Mode-first ordering

Detect the analysis mode before building the Brief:

1. Count full-screen artboards (`height > 400px`) and exclude small components, labels, and connectors.
2. Check for flow arrows, column headers, sequential names, adjacent states, or journey/PRD context.
3. Choose Broad, Targeted, or Flow.

This ordering prevents a multi-screen page from being framed as one screen. In Flow Mode, the flow is the unit of analysis even when one step is focal.

## Brief inference

Inspect the file silently before asking the designer anything. Use:

- File, page, section, and frame names.
- Column headings, connectors, and sequential naming.
- Component instances and library bindings.
- Real copy/data versus placeholders.
- Embedded product context, metrics, and constraints.
- Adjacent screens and platform cues.

Build these fields:

| Field | Meaning |
|---|---|
| Mode | Broad, Targeted, or Flow |
| Screen | The screen or every in-scope artboard in the flow; name any focal step |
| Surface type | Dashboard, setup, decision support, transaction, confirmation, settings, etc. |
| Audience | User type and current state |
| Platform | Mobile, desktop web, native iOS/Android, tablet |
| Stage | Concept, Comp, Polish, or Production-equivalent |
| Likely constraints | Probable non-negotiables such as fixed components, deadlines, legal review, or experiment bounds |
| Focus | The designer's named concern, if any |

## Designer check-in

Show the inferred Brief, then ask one open question:

> **What should I pay extra attention to?** *(one line, or say “go” to proceed)*

Handle the response:

- `go` or an unqualified affirmative: proceed.
- A correction: update the Brief, mark changed fields, and confirm once. Allow at most two round trips.
- A focus note: add it to `Focus` and proceed.
- Weak inference: ask for one line describing the screen's job instead of inventing context.

Emit `brief_certainty` for confidence calibration:

- `solid` — strong inference.
- `corrected` — designer corrected it; treat as high certainty.
- `weak` — limited evidence.
- `no_brief` — user passed `--no-brief`.

`--no-brief` is allowed, but the output must begin:

> ⚠ Brief skipped — critique is generic. KB citations may not match this screen's actual job-to-be-done.

## Flow framing

In Flow Mode:

- Name every in-scope artboard in the `Screen` field.
- Identify a focal step without collapsing the rest of the flow into context-only unless the user or brief says so.
- State when a PRD covers only one step and the other screens are contextual.
- Keep per-screen and cross-flow findings in scope.

## Stage detection

Run the cheap META check before screenshots or KB reads.

| Evidence | Stage | Treatment |
|---|---|---|
| Context/briefing keyword plus width ≥ 1800px | META | Skip critique; emit one acknowledgement card |
| Real copy, real data, library-bound components | POLISH | Standard critique |
| Real layout with mixed final and placeholder content | COMP | Critique visible decisions; optionally tag stage |
| Three or more placeholder chips, raw shapes, no real data | CONCEPT | Tag stage; critique structure only |
| Unnamed/empty leftover frames | CONCEPT | Tag stage and add a housekeeping fix |

META frame-name keywords include: `overview`, `timeline`, `objectives`, `agenda`, `context`, `deliverables`, `success metrics`, `target audience`, `customer problem`, `customer mindset`, `from and to`, `segments`, `notes`, `cover`, `resources`, `requirements`, `drivers`, `brief`, `background`, `research`, `how to`.

META page-name keywords include: `context`, `read me`, `cover`, `archive`, `local component`. Divider names such as `:::`, `---`, or names starting with `:::` also count. Use `UC.pickStageFlag()` when the bundled Figma builder is available.

For `CONCEPT` or `COMP` findings:

- Critique the decisions visible at this stage, not missing polish.
- State what must be resolved before the next stage.
- Drop findings that only become meaningful at polish.
- In Figma, add `STAGE: CONCEPT|COMP|POLISH` beneath the severity eyebrow when a stage flag is needed.

## Downstream use

- Observation uses audience, surface type, and stage to decide what counts as a problem.
- KB lookup uses the Brief to reject technically related but contextually wrong principles.
- Confidence uses `brief_certainty`.
- Render the Brief once at the top and in the dedicated Figma/HTML Brief surface; never repeat it inside every issue card.
