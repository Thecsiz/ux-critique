# Output Contract

Read this before rendering any critique. It defines card structure, issue IDs, prose depth, voice, overall assessment, and output discipline. The canonical machine-readable fields remain in `finding-schema.md`.

## Contents

- Issue card structure
- Finding weight
- Section rules
- Voice
- Overall assessment
- Output discipline

## Issue card structure

```text
### [Issue-NN] [Narrative hook] — [descriptive subtitle]
<STRUCTURAL | BEHAVIORAL | VISUAL> · <UX-NNN — entry title | no valid KB citation found>
Confidence: <Act on it | Consider | Judgment call>
Finding weight: <major | standard | minor>

Fix: [one-sentence pull quote derived from the fix bullets]

First Impressions: [tension, observation, stakes]
Visual Design: [optional factual measurements]
Interface Design: [optional 0–3 distinct implementation bullets]
User Context: [journey, expectation, result, emotional gap]
Why it matters: [mechanism plus screen-specific cost]
Fix:
- [mechanical change]
- [mechanical change]
- After: [post-fix product experience]
KB Reference: <UX-NNN — title | no valid KB citation found>
Support: [verbatim span required at read depths only when citation is non-null]
```

Rules:

- Assign `Issue-NN` after final severity/confidence sorting. Reuse the ID across chat, Figma, summaries, and artifacts.
- At most one primary citation per card. No secondary citations until the schema supports independent excerpts.
- A null citation is allowed only through the explicit validator degrade path. Render `KB Reference: no valid KB citation found`; never omit the state silently.
- Standard, Targeted, and Deep Flow require `Support` when citation is non-null. Quick Scan emits `support unaudited` and no excerpt. Null citations have no Support line.
- The pull quote must match the fix bullets. Write bullets first, then derive it.
- Separate cards with `---` in text output.

## Finding weight

- `major` — blocked task, trust break, wrong mental model, flow contradiction, or high system impact.
- `standard` — meaningful user impact but not the central risk.
- `minor` — small copy, icon, affordance, or polish fix.

Minor cards use only title, severity/citation state, confidence, weight, one `Evidence` line, Fix, and KB Reference state. Drop the long sections unless one materially changes the recommendation.

## Section rules

- **First Impressions:** On major findings, open with the core tension, then one concrete noticing beat: what you saw, expected, and got. Standard is tighter; minor omits it.
- **Visual Design:** Stay factual and spatial. Count elements, name colors, measure sizes, and include viewport/scroll context.
- **Interface Design:** Optional, 0–3 bullets. Include only information not already carried by observation and fix.
- **User Context:** Earn emotion by tracing arrival effort, expectation, result, and gap. End with a specific form of uncommon care.
- **Why it matters:** Explain the mechanism, then the compounding cost for this screen, flow, and audience.
- **Fix:** Use decisive imperatives for `Act on it`. Use design-partner framing for `Consider` and `Judgment call`. End with a plain “After” vision.

When product metrics are provided, place a defensible `Metric risk` line between Why it matters and Fix.

## Voice

Write like a senior design partner:

- Specific, factual first, direct, constructive, quantitative, and impact-aware.
- Opinionated without cruelty, condescension, or hand-holding.
- Varied by importance; do not make every card march at the same cadence.
- No vague hedging, apologies, padding praise, design-back summaries, or unexplained jargon.
- Reasoned uncertainty is allowed. A named constraint plus a position is judgment; “maybe this could be confusing” is empty hedging.
- Keep issue cards concrete. Vivid language is allowed only when it names a fixable product tension.
- Never invent an industry comparison. Name a product only when the visible or verified pattern supports it.

## Overall assessment

Choose one grade:

| Grade | Rubric |
|---|---|
| Strong | 0 structural, 0–1 behavioral; remaining work is polish |
| Mixed | 1–2 structural or 3+ behavioral; real problems with a clear path |
| Weak | 3+ structural or fundamental coverage/trust/accessibility failure |

Structural issues win tie-breaks. Three visual issues do not make a design Mixed. In Flow Mode, grade the journey, not the strongest screen. Apply the blocker-gap adjustment from `completeness-pass.md`.

Close with:

```text
## Overall Assessment
Overall: <Strong | Mixed | Weak> — [dominant risk]
Severity tally: X structural · X behavioral · X visual [· X gaps (M blockers)]
Skeptic pass: N kept · M downgraded · K dropped
Validator: [depth-appropriate receipt]

Top Opportunities
1. [rendered Issue-NN or Gap-NN]
2. ...

What I'd do first: [one move tied to a rendered issue]
```

Top Opportunities may reference only rendered cards.

## Output discipline

- Render each issue, synthesis, and overall assessment once.
- Do not expose internal reasoning, self-correction, or process narration.
- In Figma-first runs, detailed prose lives in Figma; chat gets coverage, progress, and summary.
- End with one passive footer and nothing after it:

> → Say “capture feedback” anytime and I'll log which cards landed.
