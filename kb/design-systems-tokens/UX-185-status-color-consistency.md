---
id: UX-185
title: Status Color Consistency
category: Design Systems & Tokens
subcategory: Color & Theming
tags: [color, feedback, consistency, design-tokens]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Design system infrastructure that scales consistency across every component and screen"
---

# UX-185 — Status Color Consistency

**Category:** Design Systems & Tokens · Color & Theming
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
CONSISTENT STATUS COLOR MAPPING
┌──────────────┬───────────┬──────────────┬────────────────────────────┐
│ Semantic     │ Color     │ Usage        │ Never use for              │
├──────────────┼───────────┼──────────────┼────────────────────────────┤
│ Success      │ Green ●   │ Active, Done │ Decorative accents         │
│ Warning      │ Amber ●   │ Pending, At  │ Brand elements             │
│              │           │ risk         │                            │
│ Error        │ Red ●     │ Failed, Over │ Emphasis without urgency   │
│ Info         │ Blue ●    │ System msg   │ Primary actions            │
│ Neutral      │ Gray ●    │ Inactive,    │ Status that has meaning    │
│              │           │ Draft        │                            │
└──────────────┴───────────┴──────────────┴────────────────────────────┘
[1] green/red must never swap roles — even subtly
```

---

## Context
Products with status indicators, feedback messages, alerts, badges, or any UI element that communicates system or record state. Especially critical in multi-team products where different teams might implement status colors independently.

## What & Why
Status colors are among the most meaning-laden signals in a UI. Users build fast heuristics: green means good, red means problem, yellow means caution. These associations are deeply conditioned by decades of real-world semiotics (traffic lights, warning labels, medical indicators). Violating them — even partially — creates dangerous confusion.

The specific failure modes:
- **Green used decoratively** for brand purposes on a screen that also uses green for "active" status — users can't tell what's a status indicator and what's branding
- **Red used for emphasis** (e.g., featured/premium items highlighted in red) in a product that also uses red for errors — users experience anxiety when seeing a "featured" item because their heuristic says red = problem
- **Inconsistent amber vs. orange** — two teams using slightly different yellows for "warning" breaks the mental model across the product

The solution is ruthless assignment: green is success, and only success. Red is error/destructive, and only that. This must be codified in the design token system (`color.feedback.success` → green; `color.feedback.error` → red) and enforced in design review.

Nielsen Norman Group research on color meaning in UI confirms that violating established color conventions increases error rates and user anxiety. Baymard's research on e-commerce forms shows that using red for anything other than errors (e.g., "Sale" labels in red) measurably increases form abandonment because users confuse decorative red with error states.

## How to Implement
1. Audit current color usage: map every instance of red, green, amber/yellow, and blue in your product to its purpose
2. Identify conflicts: cases where the same color is used for multiple semantic purposes
3. Resolve conflicts: reassign decorative/brand uses to neutral or brand-specific colors; reserve status colors exclusively for status
4. Codify in tokens: `color.feedback.success`, `color.feedback.warning`, `color.feedback.error`, `color.feedback.info` — these must be the *only* way to access these colors in components
5. Update brand color palette: if your brand color is green, create a separate brand green that is visually distinguishable from the status green
6. Add a design review checklist item: "Does this use a status color for a non-status purpose?"

## Sources
- Nielsen Norman Group: Color in UI Design — nngroup.com/articles/color-enhance-design
- Baymard Institute: Form Field Usability — baymard.com/research/checkout-usability
- Google Material Design: Color roles — m3.material.io/styles/color/roles
- WCAG 2.1: 1.4.1 Use of Color — w3.org/WAI/WCAG21
