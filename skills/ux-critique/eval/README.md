# UX Critique evaluation

Two no-LLM, no-network regression lanes cover the skill's evidence path: frozen-output receipt validation and deterministic retrieval evaluation.

## Critique receipt fixtures

[`_tools/eval-run.js`](../../../_tools/eval-run.js) parses frozen critique outputs and re-derives their receipts against the real KB.

```bash
node _tools/eval-run.js            # report
node _tools/eval-run.js --check    # exit nonzero on any mismatch (CI lane, next to validate.js)
node _tools/eval-run.js --verbose  # show computed values per fixture
```

### Why it exists

The skill emits machine-parseable receipts every run (the Validator line, Skeptic
line, severity tally, Issue-NN cards). Nothing exercised them. The key move here:
the runner **does not trust** the self-reported `Validator: X IDs resolved` line —
it recomputes citation existence and uniqueness from the cards against
`kb-ids.json`. That is exactly the overclaim the v0 patch is about: "resolved"
means the ID exists, not that the entry supports the finding.

### What a fixture is

`fixtures/<name>/output.md` — a frozen critique output in the skill's format.
`fixtures/<name>/expected.json` — the invariants the runner should compute for it.

A fixture **passes** when the runner's computed values match `expected.json`. So a
*negative* fixture (a fabricated ID, a duplicate citation, the old copy) passes by
being **correctly detected** — the harness is a self-test of the runner and a
regression guard for the KB (remove a cited entry and the clean fixture flips red).

### Computed keys (assert any subset in expected.json)

| key | meaning |
|-----|---------|
| `issue_count` | number of `### [Issue-NN]` cards |
| `cited_ids` | sorted unique `UX-NNN` cited across cards |
| `invalid_ids` | cited IDs not present in `kb-ids.json` |
| `duplicate_citation_ids` | IDs cited on more than one card (Step 3.9 uniqueness) |
| `validator_resolved_claim` | the integer in `Validator: N IDs resolved` (or `null`) |
| `validator_claim_matches_reality` | does that claim equal the count of cited IDs that actually exist |
| `validator_copy_honest` | the Validator line says `support unaudited` and never `validated` |
| `grade` | `Strong` / `Mixed` / `Weak` parsed from the Overall line |

### Fixtures

- `01-clean-existing-ids` — 3 distinct real citations, unique, honest line. All green.
- `02-fabricated-id` — a hallucinated `UX-9999` in a card and a Validator line that over-counts it as resolved; the runner catches both the invalid ID and the claim≠reality mismatch.
- `03-duplicate-citation` — the same `UX-127` cited on two cards; flagged even though the ID is valid and the count line looks fine.
- `04-old-validator-copy` — **intentionally** uses the retired `X validated` wording so the honesty check is non-vacuous (`validator_copy_honest: false`). This is the *only* place the old copy survives in the skill tree; never copy it into real output.
- `05-supported-citation` — exact support excerpt exists in the cited KB body.
- `06-unsupported-citation` — excerpt is present in the card but absent from the body.
- `07-missing-support-excerpt` — read-depth citation omits its required support span.
- `08-secondary-citation-banned` — one card contains multiple distinct KB citations.
- `09-null-citation` — explicit no-citation path remains valid.

To add a fixture: drop a frozen `output.md` + `expected.json` in a new dir. Expand
toward ~12–15 real screens once the runner has proven itself.

## Retrieval fixtures

[`retrieval-fixtures.json`](./retrieval-fixtures.json) contains observed-problem and Brief pairs with acceptable category and entry sets. [`_tools/retrieval-eval.js`](../../../_tools/retrieval-eval.js) runs the production ranker—the same code the skill uses—and reports Category Recall@3, Entry Recall@5, and MRR.

```bash
node _tools/retrieval-eval.js
node _tools/retrieval-eval.js --check
node _tools/retrieval-eval.js --verbose
```

The lane also verifies 606 unique facet rows across 31 category files, resolvable body paths, deterministic ordering, two-to-three-category routing, and a no-result response for nonsense input. Acceptable answer sets allow more than one defensible UX principle instead of forcing a single gold citation.
