---
id: UX-492
title: "Progressive Disclosure: Show Complexity Gradually"
category: Reading Psychology
subcategory: Comprehension
tags: [progressive-disclosure, cognitive-load, scanning, readability, density]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Reading is the primary interaction mode on the web — text rendering affects every content screen"
---

# UX-492 — Progressive Disclosure: Show Complexity Gradually

**Category:** Reading Psychology · Comprehension
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Help text — progressive disclosure:
  ┌────────────────────────────────────────────┐
  │  GL Code: [__________]                     │
  │  What's this? [+]                    [1]   │
  └────────────────────────────────────────────┘
  
  After click:
  ┌────────────────────────────────────────────┐
  │  GL Code: [__________]                     │
  │  General Ledger account code used for      │ [2]
  │  expense categorization. Find yours in     │
  │  Finance Settings.                         │
  │  [Learn more]  [-]                         │
  └────────────────────────────────────────────┘
[1] "What's this?" reveals inline explanation
[2] Explanation visible only when requested
```

---

## Context

Progressive disclosure applied to reading psychology means revealing explanatory or supplementary information only when the user signals they need it. This keeps the default view uncluttered for experienced users while making information available for those who need it.

## What & Why

The same principle as progressive disclosure for features (UX-387, UX-417), but applied specifically to text and explanatory content:
- **Default**: minimal text — labels, values, essential instructions
- **On demand**: explanations, context, caveats, examples
- **Deep dive**: full documentation links

Benefits:
- Experienced users aren't slowed by content they've internalized
- New users can get the explanation they need without confusion
- The page has lower visual density

## How to Implement

1. **Identify explanatory content** — what text is only needed by some users, some of the time?. Test labels with 5 representative users — if any misinterpret the meaning, revise.
2. **Collapse by default** — use "What's this?", "(explain)", or ⓘ to trigger inline expansion. Document the rationale for the default so future designers understand the decision.
3. **Expand inline** — don't navigate away; reveal the explanation in context. Violations of this rule should be flagged in design reviews as high-priority issues.
4. **"Read more"** — for longer explanations, show a summary + "Read more" link to full article. Apply this consistently across all instances in the interface to build user expectations.
5. **Don't hide critical information** — if a user MUST understand something to proceed correctly, don't hide it. Violations of this rule should be flagged in design reviews as high-priority issues.
6. **Track expansion** — which "What's this?" elements are frequently clicked? Those should become default-visible.

## Sources

- Nielsen Norman Group — Progressive Disclosure (nngroup.com)
- Nielsen Norman Group — Contextual Help (nngroup.com)

---

## See Also

- [[UX-104-progressive-disclosure-reveal-complexity-on-demand|UX-104 — Progressive Disclosure: Reveal Complexity on Demand (Cognitive Load)]]
- [[UX-417-progressive-disclosure-show-core-features-first-defer|UX-417 — Progressive Disclosure: Show Core Features First (Interaction Patterns)]]
- [[UX-387-progressive-disclosure-for-complex-feature-sets|UX-387 — Progressive Disclosure for Complex Feature Sets (Information Architecture)]]
- [[UX-347-pragnanz-in-progressive-disclosure|UX-347 — Prägnanz in Progressive Disclosure (Gestalt Principles)]]
