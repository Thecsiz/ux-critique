# Canonical Issue Schema — the one source of truth

> **This file is the ONLY definition of a critique issue.** `output-contract.md`, the Figma cards (`scripts/figma-cards.js` + `figma-output-mode.md`), the HTML artifact (`artifact-output-mode.md`), `example-output.md`, and the feedback log (`feedback-mode.md`) all **render** this object. Change a field here, then propagate to the renderers. Never redefine the canonical field list elsewhere: drift between renderers is the failure this file exists to prevent.

## The object

```yaml
issue:
  id: "Issue-NN"          # assigned AFTER the final sort (severity primary, confidence secondary); numbers match reading order
  dimension: string         # hierarchy | affordance | feedback | cognitive-load | ...
  severity: structural | behavioral | visual           # how broken (Step 2 decision tree)
  confidence: act_on_it | consider | judgment_call      # how much to trust the call (Step 3.7)
  finding_weight: major | standard | minor              # how much CARD it earns — drives length, NOT confidence (Step 3.8)
  citation: "UX-NNN" | null                             # existence-checked by cite-or-skip (Step 3.5)
  support_excerpt: string | null                        # quote-or-skip (Step 3.5): a verbatim span copied from the cited entry and verified as a substring; null at Quick Scan (entries unread → support unaudited) or when citation is null
  verifiability: checkable | felt | mixed | null        # of the cited entry, from kb-ids.json
  skeptic: clean | contested                            # internal-only; a "drop" is never emitted
  # rendered prose (full = major/standard cards):
  first_impressions, visual_design, interface_design, user_context, why_it_matters, fix
  # minor cards collapse the four prose sections to one line:
  evidence                                              # one concise evidence line in place of first_impressions/visual_design/interface_design/user_context
```

## The rules every renderer must honor

- **Three independent axes:** `severity` (how broken) ≠ `confidence` (how sure) ≠ `finding_weight` (how much card). A finding can be `behavioral` + `Act on it` + `minor`.
- **Sort, then number:** order by `severity` (STRUCTURAL > BEHAVIORAL > VISUAL) primary, `confidence` (Act on it → Consider → Judgment call) secondary, then assign `Issue-NN` so the printed numbers match reading order.
- **`finding_weight` drives rendering length, not certainty.** `minor` cards are compressed: `id` · `SEVERITY · citation state` · `Confidence` · `Finding weight` · one `evidence` line · `Fix` · `KB Reference` state. `major` / `standard` cards use the full prose set.
- **`interface_design` is optional, 0–3 bullets**, each adding distinct info beyond `first_impressions`/`visual_design`/`fix`; never padded with repeated "missing an opportunity" lines.
- **`skeptic` is internal:** `contested` floors `confidence` to `Judgment call`; it feeds the aggregate `Skeptic pass: N kept · M downgraded · K dropped` line in the Overall Assessment; it is never a visible per-card field.
- **Guardrail fields are produced at EVERY analytical depth.** `confidence`, `skeptic`, and the cite-or-skip `citation` check run even in Quick Scan (see `SKILL.md` → Select the run). Depth narrows *how many* issues and *how deeply* the KB is read — it never drops these.
- **`support_excerpt` is the one depth-gated guardrail.** It needs the entry body, so it is produced at read depths when `citation` is non-null, where Step 3.5 verifies it is a verbatim substring of the cited entry — presence, not entailment. Quick Scan and null-citation findings use `support_excerpt: null`.
- **At most one citation per card (for now).** The object carries a single nullable `citation` + `support_excerpt`; secondary/multiple citations are disabled until a `citations[]` array replaces these two fields. A null citation is allowed only through the explicit validator degrade path and must render as `no valid KB citation found`. `eval-run.js` flags any card citing more than one `UX-NNN`.

## The gap variant (Step 2.7 — a missing element, not a flawed one)

A GAP finding is the same object with a different skeleton — it describes an **absence**, so several fields shift:

```yaml
gap:
  id: "Gap-NN"            # own series, separate from Issue-NN; sorted by scope then confidence
  kind: gap               # distinguishes from a present-element issue
  dimension: "GAP"        # orthogonal to structural/behavioral/visual (those grade what's present)
  trigger: G1..G6 | screen-trigger  # which Completeness-Pass trigger fired — REQUIRED; a gap with no trigger is invention
  scope: blocker | deferred | nice-to-have  # MVP triage; a blocker caps the grade at Mixed (Step 6)
  confidence: act_on_it | consider | judgment_call  # how sure the gap is real & not already-existing/out-of-scope (Step 3.7)
  citation: "UX-NNN" | null         # the principle behind the trigger when one fits; null → grounded in trigger
  support_excerpt: string | null    # quote-or-skip, read-depths only (same rule as issues)
  skeptic: clean | contested        # gap-specific question: could this screen already exist / be intentionally out of scope?
  # rendered prose:
  whats_missing, why_the_flow_needs_it, suggested   # 'suggested' replaces 'fix'; no visual_design / interface_design
```

Rules specific to gaps:
- **`trigger` is mandatory** — it's the gap's anti-hallucination grounding, the way `citation` grounds an issue. No trigger → not a gap.
- **`why_the_flow_needs_it` is mandatory** and must carry the *derivation* (which model/journey forces the screen), not just a consequence. A gap without a derivation is a suggestion, and suggestions don't ship in this pass.
- **No `visual_design` / `interface_design`** (no element to measure); **`suggested` replaces `fix`** (you're proposing a thing to build).
- **`scope` drives triage and the grade:** a `blocker` caps the Overall grade at Mixed, 2+ → Weak (Step 6); `deferred` / `nice-to-have` don't move the grade.
- **Gaps carry no `finding_weight`** — `scope` (`blocker` / `deferred` / `nice-to-have`) plays the weight role; the sort is scope → confidence. (The "every card is tagged `major | standard | minor`" rule in `SKILL.md` is an issues-only rule; gaps are the explicit exception.)
- **Gaps are capped and counted separately from issues** (Deep Flow ≤5, Standard ≤2) — they do not consume the issue cap, and the severity tally never nets gaps against issues (Step 3.9).
- Gaps appear in the Overall tally as `· X gaps (M blockers)` and may anchor Top Opportunities like any rendered card (reference them as `Gap-NN`).

## Renderer mapping (each renders this object; none redefines it)

| Field | Chat (`output-contract.md`) | Figma (`buildIssueCard` spec.\*) | Artifact (issue JSON) |
|---|---|---|---|
| `confidence` | `Confidence:` line | `confidence` | `confidence` |
| `finding_weight` | `Finding weight:` line | `findingWeight` | `finding_weight` |
| `verifiability` | (feeds confidence; not shown) | (feeds confidence) | `verifiability` |
| `evidence` (minor) | `**Evidence:**` line | `evidence` → EVIDENCE label | `evidence` |
| `skeptic` (aggregate) | `Skeptic pass:` line in Overall Assessment | `skeptic` on the Overall card | `skeptic` in overall JSON |
| `support_excerpt` | `> Support:` line under non-null `KB Reference` | `supportExcerpt` → SUPPORT label | `support_excerpt` |

The **feedback log** (`feedback-mode.md`) records a subset of these fields per card — it does not add or rename any.
