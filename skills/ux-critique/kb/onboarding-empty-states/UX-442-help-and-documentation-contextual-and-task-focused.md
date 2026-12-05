---
id: UX-442
title: Help and Documentation — Contextual and Task-Focused
category: Onboarding & Empty States
subcategory: Help Design
tags: [enterprise, workflow, progressive-disclosure]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Help design patterns apply to any product where users may need guidance to complete tasks"
related:
  - id: UX-191
    type: complements
---

# UX-442 — Help and Documentation — Contextual and Task-Focused

**Category:** Onboarding & Empty States · Help Design
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌────────────────────────────────────────────────────┐
│ ✗ Reference documentation (feature-centric):       │
│   Manual: Ch 4.2 — The Reporting Module            │
│   "The reporting module provides options for..."   │
│                                                    │
│ ✓ Task-focused documentation:                      │
│   "How to create and share a report"               │
│   Step 1: Click Reports in the left navigation     │
│   Step 2: Click [+ New Report]                     │
│   Step 3: Select your data source...               │
└────────────────────────────────────────────────────┘
```

---

## Context

Documentation written around how the system works (feature documentation) serves developers who built it. Documentation written around what users are trying to do (task documentation) serves the actual users. The framing of "how to do X" vs. "what X is" determines whether users can actually apply the help.

## What & Why

Nielsen's heuristic #10 (Help and Documentation): "Even though it is better if the system can be used without documentation, it may be necessary to provide help and documentation. Any such information should be easy to search, focused on the user's task, list concrete steps to be carried out, and not be too large."

Task-focused documentation:
- Organized by user task ("How do I export data?") not system feature ("Export Module")
- Written as step-by-step procedures
- Includes concrete examples and screenshots
- Answers "how do I" not "what is"

## How to Implement

1. **Organize documentation by user task, not by product feature** — structure the help center around what users are trying to accomplish: "How to create a report," "How to invite team members," "How to set up billing." A feature-organized help center ("Reports Module," "Team Settings") forces users to map their goal to your architecture, which they cannot do when they are already confused.
2. **Title every article with action verbs** — "How to create a report" not "Reports." "Setting up SSO authentication" not "SSO." Verb-led titles match how users think about their needs and improve search hit rates by 30-40% because users search with verbs: "create," "export," "fix," "change."
3. **Present procedures as numbered step lists** — procedural information is most digestible as numbered lists with one action per step. Each step should start with a verb and reference a specific UI element: "Click the Export button in the top-right toolbar." Avoid paragraphs of prose for how-to content; users scan steps, not sentences.
4. **Include annotated screenshots for every multi-step procedure** — users skip text to look at images. Annotate screenshots with numbered callouts matching the step numbers. Update screenshots within one sprint of any UI change — outdated screenshots with old layouts are actively harmful, worse than no screenshots at all.
5. **Link contextually from the product into documentation** — place "?" icons (UX-438) next to complex features that link directly to the relevant task article. The user should never have to search the help center manually. Deep-link to the specific section, not just the article top.
6. **Measure documentation effectiveness with specific metrics** — track: searches with no results (content gaps), searches with no clicks (poor titles), support tickets filed despite relevant docs existing (findability problem), and article thumbs-up/thumbs-down ratings. Target a 70%+ positive rating on critical task articles.
7. **Enforce a documentation freshness policy** — review all articles quarterly. Any article with screenshots older than 2 releases must be updated or flagged. Assign documentation ownership to product teams, not a separate docs team, so updates happen alongside feature releases.

## Sources

- Jakob Nielsen — 10 Usability Heuristics #10 (nngroup.com)
- Nielsen Norman Group — Help Content (nngroup.com)
