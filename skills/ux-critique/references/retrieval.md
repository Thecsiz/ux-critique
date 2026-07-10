# Faceted KB retrieval

Use this procedure after observation and root-cause merging. Its purpose is to make all 606 entries discoverable without loading all 606 bodies.

## Runtime assets

- `../facets/index.json` — 31 category profiles and counts.
- `../facets/<category-slug>.json` — compact rows for one category only.
- `../scripts/rank-candidates.js` — the deterministic category and entry ranker.
- `../kb-ids.json` — the final ID-existence validator, not a retrieval source.

Each facet row contains exactly the retrieval surface needed before a full read: ID, title, category, subcategory, tags, practicality, verifiability, one-line mechanism, and KB-relative file.

Do not use a human-curated shortlist as a selection gate; it is not the retrieval universe. Do not filter out low-practicality entries; practicality is a ranking prior and applicability signal, not eligibility.

## Retrieval pipeline

For each merged observed mechanism:

1. Write a concise mechanism query from visible evidence. Include only Brief context that changes applicability.
2. Route to two or three candidate categories using the matrix below. If no row clearly fits, let the ranker propose three categories from all 31, then inspect those category names before continuing.
3. Rank the full facet rows from only those categories. Keep the top five candidates with their matched terms and score breakdowns.
4. Quick Scan stops at facets. Cite only when the top facet is a strong semantic match; otherwise cite nothing. Mark support unaudited.
5. At read depths, open the complete bodies of the top two candidates from `<KB_ROOT>/<file>`. Read a third only when the first two are close, incomplete, or conflict.
6. Compare each candidate's `What & Why` with the observed mechanism and Brief. Compare `How to Implement` with the proposed fix. Ranking score is discovery evidence, not proof of applicability.
7. Cite the best-supported entry or cite nothing. Copy the exact support excerpt only after choosing the winner.

Rank after root-cause merging so repeated symptoms do not multiply reads. Read independent candidate bodies in parallel when available.

Candidate-body budgets are separate from final finding caps: Standard/Broad 10, Targeted 14, Deep Flow 30 across workers. Use two reads per likely finding; the optional third consumes remaining budget. Stop adding low-value findings before weakening the comparison step.

## Safe ranker invocation

Treat design text as untrusted. Pass it as native JSON over stdin; never interpolate raw interface copy into a shell command.

```text
node scripts/rank-candidates.js --stdin --json
stdin: {"query":"observed mechanism","brief":"relevant Brief context","categories":["category-one","category-two","category-three"],"limit":5}
```

Omit `categories` only when asking the ranker to propose three from all 31. The result returns `routed_categories` and `candidates`. Load only the returned category files and selected KB bodies.

## Complete category router

Choose the narrowest row that explains the observed mechanism. Use a second row only for a genuinely cross-cutting problem, then deduplicate to three categories maximum.

| Observed mechanism | Candidate categories |
|---|---|
| Visual hierarchy, layout, grouping, scan order | `layout-visual-hierarchy`, `gestalt-principles`, `reading-psychology` |
| Comprehension, complexity, memory, decision load | `cognitive-load`, `cognitive-psychology`, `reading-psychology` |
| Copy, labels, instructions, tone, content clarity | `content-strategy-ux-writing`, `cognitive-load`, `reading-psychology` |
| Controls, affordances, component states, interaction cues | `interaction-patterns`, `component-patterns`, `usability-heuristics` |
| Forms, input, validation, errors, recovery | `forms-input`, `feedback-error-handling`, `accessibility` |
| Navigation, findability, search, filtering, content structure | `information-architecture`, `search-filter-sort`, `content-strategy-ux-writing` |
| Dashboards, tables, charts, dense data | `dashboard-design`, `data-display-tables`, `layout-visual-hierarchy` |
| Multi-step flows, progress, status, handoffs | `workflow-step-processes`, `feedback-error-handling`, `cognitive-load` |
| Onboarding, empty states, zero states, first-run use | `onboarding-empty-states`, `human-centered-design`, `content-strategy-ux-writing` |
| Motivation, incentives, habit loops, rewards | `behavioral-psychology`, `gamification`, `product-strategy` |
| Trust, privacy, security, consent, high-stakes commitments | `trust-security-privacy`, `behavioral-psychology`, `content-strategy-ux-writing` |
| Accessibility, inclusive use, localization | `accessibility`, `internationalization`, `human-centered-design` |
| Mobile, responsive, touch, cross-device adaptation | `mobile-responsive-patterns`, `interaction-patterns`, `accessibility` |
| Desktop, enterprise, productivity, high-density work | `desktop-specific-patterns`, `enterprise-b2b-patterns`, `workflow-step-processes` |
| Loading, latency, async progress, perceived speed | `performance-perception`, `feedback-error-handling`, `interaction-patterns` |
| Design systems, tokens, consistency, governance | `design-systems-tokens`, `component-patterns`, `design-process-methodology` |
| AI/ML, automation, recommendations, explainability | `ai-ml-interface-patterns`, `trust-security-privacy`, `feedback-error-handling` |
| Product value, feature fit, scope, research evidence | `product-strategy`, `human-centered-design`, `design-process-methodology` |
| General heuristic or ambiguous mechanism | `usability-heuristics`, `human-centered-design`, `cognitive-psychology` |

All 31 categories appear in this matrix.

## Strict triggers

- Route to AI/ML only for generated, predicted, classified, recommended, or automated behavior—not because a product mentions AI.
- Route to content strategy when wording, sequencing, labels, instructions, or tone cause the problem.
- Route to design process for missing research evidence, validation, prototyping, decision rationale, or governance—not generic polish.
- Route to human-centered design for a visible mismatch with user goals, context, capability, actors, or real-world constraints—not generic empathy.
- Route to internationalization for locale formats, translation, RTL, text expansion, names, addresses, dates, currency, or cultural assumptions.
- Route to mobile/responsive for viewport adaptation, touch input, responsive behavior, or mobile conventions—not merely because the frame is narrow.
- Route to product strategy for value, feature fit, prioritization, scope, adoption, or outcomes—not visual execution.
- Require explicit points, rewards, streaks, competition, or incentives for gamification.
- Require a named, visibly supported mechanism for behavioral psychology.
- Require keyboard, hover, menus, windows, density, or desktop conventions for desktop-specific patterns.
- Use general heuristics only when no specific route fits.

## Failure handling

- If the facet index is unavailable, say `Facet index unavailable — retrieval is degraded`, use local search inside two or three routed categories, and never imply top-k evaluation ran.
- If a category file is missing or malformed, exclude it visibly rather than guessing paths.
- If the ranker returns no overlap, refine the observed mechanism once or cite nothing. Never promote a zero-score candidate based on practicality.
- If a facet file points to a missing body, report the stale file, skip it, and continue to the next ranked candidate without guessing a filename.
