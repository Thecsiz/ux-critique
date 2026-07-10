# UX Critique — KB Shortlist

Curated subset of **58 high-practicality** (`practicality: 4` or `5`) entries from the UX Knowledge Base. This is a human-readable common-pattern reference, not the skill's retrieval gate.

The full KB is **606 entries across 31 categories** at `<KB_ROOT>/`. Runtime retrieval uses the generated per-category facet files so all entries remain discoverable, including lower-practicality situational patterns.

## How this file is used

1. Use this list when browsing common patterns manually or maintaining the collection.
2. The critique skill instead routes an observed mechanism to two or three categories and ranks every generated facet row in those categories.
3. To inspect one common entry manually, use the exact path below:

   ```
   Read tool: <KB_ROOT>/[path]
   ```

4. Never treat absence from this file as evidence that the full KB has no match.

## Maintenance rules

- **Every entry here must exist on disk.** Validate with `node _tools/validate-shortlist.js` (see below).
- **Every entry here must have `practicality: 4` or `5`.** The validator enforces this.
- **Additions:** when you cite an entry outside this list three times across separate critiques, add it here.
- **Removals:** if a file is renamed or deleted in the KB, update or remove the row — the validator will flag it.

---

## Shortlist

### Dashboard & data display
- `dashboard-design/UX-002-card-component-anatomy-for-dashboard-kpis.md` — KPI card anatomy
- `dashboard-design/UX-008-dashboard-information-hierarchy.md` — hierarchy and priority
- `dashboard-design/UX-011-delta-indicators-and-contextual-comparisons.md` — delta/change indicators
- `dashboard-design/UX-013-f-pattern-and-z-pattern-dashboard-visual-hierarchy.md` — scanning patterns
- `dashboard-design/UX-016-preattentive-attributes-for-fast-visual-processing-in-dashboards.md` — visual pop
- `dashboard-design/UX-018-sparklines-for-inline-trend-visualization.md` — sparklines

### Cognitive load
- `cognitive-load/UX-081-affordance-clarity-make-interactivity-self-evident.md` — affordances
- `cognitive-load/UX-086-chunking-grouping-information-into-meaningful-units.md` — chunking
- `cognitive-load/UX-098-hicks-law-minimize-choices-at-decision-points.md` — choice reduction
- `cognitive-load/UX-104-progressive-disclosure-reveal-complexity-on-demand.md` — progressive disclosure
- `cognitive-load/UX-107-selective-attention-design-create-one-clear-focal-point-per-screen.md` — focal point
- `cognitive-load/UX-109-visual-hierarchy-as-cognitive-load-management.md` — hierarchy and load
- `cognitive-load/UX-110-working-memory-window-design-limit-simultaneously-active-elements.md` — working memory

### Gestalt & layout
- `gestalt-principles/UX-312-common-region-for-dashboard-kpi-containers.md` — grouping with regions
- `gestalt-principles/UX-325-figure-ground-establish-clear-focal-layers-in-every-view.md` — figure/ground
- `gestalt-principles/UX-338-law-of-pragnanz-design-for-the-simplest-interpretation.md` — simplicity
- `gestalt-principles/UX-345-proximity-group-related-elements-with-consistent-spatial-density.md` — proximity
- `gestalt-principles/UX-351-similarity-encode-function-through-consistent-visual-attributes.md` — similarity
- `layout-visual-hierarchy/UX-429-design-for-scanning-leverage-f-pattern-and-layer-cake.md` — scanning
- `layout-visual-hierarchy/UX-430-make-important-information-visually-salient.md` — salience
- `layout-visual-hierarchy/UX-434-visual-hierarchy-through-grouping-and-weight.md` — hierarchy
- `layout-visual-hierarchy/UX-436-von-restorff-effect-visual-isolation-for-primary-actions.md` — isolation

### Behavioral psychology
- `behavioral-psychology/UX-059-framing-effects-positive-vs-negative-framing-for-user-decisions.md` — framing
- `behavioral-psychology/UX-061-goal-gradient-effect-progress-visibility-to-accelerate-completion.md` — progress
- `behavioral-psychology/UX-064-loss-aversion-framing-for-upgrades-and-warnings.md` — loss aversion
- `behavioral-psychology/UX-067-peak-end-rule-engineering-memorable-session-moments.md` — peak/end

### Feedback & errors
- `feedback-error-handling/UX-248-error-messages-plain-language-with-constructive-solutions.md` — error copy
- `feedback-error-handling/UX-253-inline-error-messages-proximity-to-source-field.md` — inline errors
- `feedback-error-handling/UX-257-success-state-confirmation.md` — success states
- `feedback-error-handling/UX-258-undo-feedback-toast.md` — undo/toast
- `feedback-error-handling/UX-260-visibility-of-system-status.md` — system status

### Interaction patterns
- `interaction-patterns/UX-392-affordances-make-interaction-cues-visible.md` — affordances
- `interaction-patterns/UX-395-benefit-oriented-cta-labels.md` — CTA labels
- `interaction-patterns/UX-403-fittss-law-size-and-proximity-of-action-targets.md` — target size
- `interaction-patterns/UX-415-peak-end-rule-design-success-states-and-error-recovery-with.md` — peak/end
- `interaction-patterns/UX-417-progressive-disclosure-show-core-features-first-defer.md` — progressive disclosure

### Accessibility
- `accessibility/UX-040-color-contrast-minimum-451-for-normal-text.md` — contrast
- `accessibility/UX-043-full-keyboard-accessibility-for-all-interactive-elements.md` — keyboard
- `accessibility/UX-049-never-rely-on-color-alone-to-convey-information.md` — color-only errors

### Reading & typography
- `reading-psychology/UX-476-cognitive-fluency-easy-to-read-easy-to-trust.md` — readability/trust
- `reading-psychology/UX-487-layer-cake-scanning-make-headings-do-the-navigation-work.md` — headings
- `reading-psychology/UX-489-microcopy-small-words-drive-big-behavioral-outcomes.md` — microcopy
- `reading-psychology/UX-490-optimal-line-length-45-75-characters-for-maximum-readability.md` — line length
- `reading-psychology/UX-498-visual-hierarchy-size-weight-and-contrast-guide-reading.md` — type hierarchy
- `reading-psychology/UX-499-whitespace-cognitive-breathing-room-improves-comprehension.md` — whitespace

### Onboarding & empty states
- `onboarding-empty-states/UX-439-empty-states-communicate-system-status-honestly.md` — empty states
- `onboarding-empty-states/UX-440-first-run-experience-and-pre-populated-samples.md` — first run
- `onboarding-empty-states/UX-444-progressive-onboarding-feature-discovery-over-time.md` — progressive onboarding

### Heuristic traps (UI & AI)

UI Tenets & Traps (Medlock & Herbst) and AI UI Tenets & Traps (Benko) are full frameworks — cite the **framework overview** entry when a design exhibits a pattern of related traps, or cite individual trap entries for specific failure modes.

- `usability-heuristics/UX-564-ui-tenets-and-traps-framework-overview.md` — UI T&T framework overview (cite when naming the pattern as a whole)
- `usability-heuristics/UX-566-invisible-element-ui-trap.md` — invisible element (action exists but user can't see it)
- `usability-heuristics/UX-568-effectively-invisible-element-ui-trap.md` — effectively invisible (visually buried, technically present)
- `usability-heuristics/UX-572-ambiguous-feedback-ui-trap.md` — ambiguous feedback (system response unclear)
- `usability-heuristics/UX-578-information-overload-trap.md` — information overload (too much at once)
- `usability-heuristics/UX-587-inconsistent-element-trap.md` — inconsistent element (consistency anchor)
- `ai-ml-interface-patterns/UX-589-ai-ui-tenets-and-traps-framework-overview.md` — AI T&T framework overview (cite when naming the pattern as a whole)
- `ai-ml-interface-patterns/UX-597-hidden-ai-abilities.md` — hidden AI abilities (features users can't discover)
- `ai-ml-interface-patterns/UX-598-invisible-ai-reliability-metrics.md` — invisible AI reliability (trust without basis)
- `ai-ml-interface-patterns/UX-600-missing-user-feedback.md` — missing user feedback loop on AI output

---

## Validation

Run from the repo root:

```bash
node _tools/validate-shortlist.js
```

The validator:
1. Parses every ``` `category/UX-NNN-slug.md` ``` entry from this file.
2. Confirms the file exists at `<KB_ROOT>/category/...`.
3. Reads its frontmatter and confirms `practicality` is `4` or `5`.
4. Exits non-zero on any missing file or low-practicality entry.

If this file is out of sync with the KB, the validator will print the offending rows.
