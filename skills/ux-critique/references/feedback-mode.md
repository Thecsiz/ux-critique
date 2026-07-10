# Feedback Mode

> On-demand. Loaded only when the user asks to record how a critique landed. **Never auto-prompt.**

> **This is the Feedback-only non-analytical path** (see `SKILL.md` → Select the run). It runs no critique pipeline, KB lookup, or skeptic pass; it records verdicts on cards that already exist. Analytical-depth guardrails do not apply because this path creates no findings.

## When this activates

A critique ends with ONE passive footer line (defined by `output-contract.md`):
> → Say "capture feedback" anytime and I'll log which cards landed.

It demands no response. Activate this mode ONLY when the user triggers it — e.g. "capture feedback", "log feedback", "feedback on this critique", or naming cards ("card 2 and 5 weren't relevant"). Never prompt for it.

## Capture flow

1. The critique is still in context. Map the user's references to cards by the printed `Issue-NN` label — numbers match reading order (sort-then-number, Step 3.7). If the user is terse ("2 and 5 were off"), restate which cards you'll mark and how, then proceed.
2. Per card the user judges, set a verdict: `accepted` (applicable / acted on), `not_applicable` (didn't fit this screen), or `wrong` (incorrect finding). Log only the cards the user names, unless they explicitly say "the rest were fine" (then log the remainder as `accepted`).
3. Append one JSON row per judged card to the log (JSONL — one object per line).
4. Confirm: "Logged N rows to <path>."

## Log file

- Path: `~/.ux-critique/feedback.jsonl` by default; override with the `UX_CRITIQUE_FEEDBACK_PATH` env var. Resolve `~` to the user's home dir; create the directory if missing. It lives OUTSIDE the skill dir so reinstalling the skill never clobbers it, and other agents/tools can share it.
- **Local only. Never send this data anywhere.**
- Record calibration metadata only. Never log screenshots, raw Figma text, pasted design copy, full critique prose, support excerpts, user names, account numbers, email addresses, government identifiers, financial values, or secrets.
- Keep `note` brief and describe the verdict without copying private screen content. Redact or summarize sensitive details before appending.
- If `UX_CRITIQUE_FEEDBACK_PATH` points to a shared folder, warn that feedback rows may be visible to others before writing.
- To clear the default local log, the user can delete `~/.ux-critique/feedback.jsonl`.
- Row schema — a **subset of the canonical issue fields** (`references/finding-schema.md`) plus capture metadata (`ts`, `source_agent`, `input_type`, `mode`, `verdict`, `note`); one JSON object per line. It records these fields, never renames or adds to the issue schema:
```json
{"ts":"<ISO8601>","source_agent":"claude_code|codex|design_app","input_type":"figma|url|screenshot|flow|description","mode":"broad|targeted|flow","issue_id":"Issue-02","dimension":"hierarchy","severity":"structural","citation":"UX-081","verifiability":"checkable","confidence":"act_on_it","skeptic":"clean","verdict":"accepted|not_applicable|wrong","note":"<optional>"}
```
- `confidence` uses the JSON form (`act_on_it | consider | judgment_call`).

## Reading it back

When asked how feedback is trending, read the JSONL and report counts by dimension / severity / citation / confidence, and the key signal: do `act_on_it` cards get accepted more than `judgment_call`? The `_tools/feedback-report.js` aggregator (Phase 3) computes this.
