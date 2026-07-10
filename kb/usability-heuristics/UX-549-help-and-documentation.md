---
id: UX-549
title: "Help and Documentation (Nielsen Heuristic #10)"
category: Usability Heuristics
subcategory: Evaluation Methods
tags: [heuristic-evaluation, progressive-disclosure, discoverability, plain-language, search]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Even the best-designed systems need documentation — the question is whether it's findable and task-focused"
---

# UX-549 — Help and Documentation (Nielsen Heuristic #10)

**Category:** Usability Heuristics · Evaluation Methods
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Layered help system:
  ┌─────────────────────────────────────────────────┐
  │  Layer 1: Inline help (always visible)           │
  │  ┌─────────────────────────────────────────┐    │
  │  │  Tax Filing Status                      │    │
  │  │  [Single ▼]                             │    │
  │  │  ℹ Choose the status that matches your  │    │
  │  │    most recent tax return               │    │
  │  └─────────────────────────────────────────┘    │
  │                                                  │
  │  Layer 2: Contextual tooltip (on demand)         │
  │  ┌─────────────────────────────────────────┐    │
  │  │  Adjusted Gross Income [?]              │    │
  │  │     ┌──────────────────────────────┐    │    │
  │  │     │ Your total income minus      │    │    │
  │  │     │ specific deductions. Find    │    │    │
  │  │     │ this on line 11 of your      │    │    │
  │  │     │ Form 1040.                   │    │    │
  │  │     │ [Learn more →]               │    │    │
  │  │     └──────────────────────────────┘    │    │
  │  └─────────────────────────────────────────┘    │
  │                                                  │
  │  Layer 3: Searchable help center (global)        │
  │  ┌─────────────────────────────────────────┐    │
  │  │  [?] Help                               │    │
  │  │  ┌─────────────────────────────────┐    │    │
  │  │  │ [___Search help articles____]   │    │    │
  │  │  │                                 │    │    │
  │  │  │ Popular:                        │    │    │
  │  │  │ • How to update my tax status   │    │    │
  │  │  │ • Understanding credit score    │    │    │
  │  │  │ • How to dispute an error       │    │    │
  │  │  └─────────────────────────────────┘    │    │
  │  └─────────────────────────────────────────┘    │
  └─────────────────────────────────────────────────┘
```

---

## Context

Nielsen's Heuristic #10 states: "Even though it is better if the system can be used without documentation, it may be necessary to provide help and documentation. Any such information should be easy to search, focused on the user's task, list concrete steps to be carried out, and not be too large."

This heuristic is often cited last, and many designers interpret it as least important. That's backwards. While the ideal system requires no documentation, real products — especially those dealing with complex domains like finance, healthcare, or enterprise workflows — always have concepts that need explanation. The question isn't whether you need documentation, but whether it's organized around user tasks or system features.

The biggest failure mode in help design is creating feature-organized documentation ("Here's how the Dashboard works") instead of task-organized documentation ("How to track your monthly spending"). Users don't search for features — they search for the thing they're trying to accomplish. Documentation that mirrors the product's navigation structure rather than the user's mental model forces users to already understand the system to find help with the system.

## What & Why

Help should be layered, searchable, and written for the task at hand — not the feature that enables it.

- **Layered help architecture** — Design three tiers: (1) inline help text and labels that prevent confusion proactively, (2) contextual tooltips and popovers that explain specific fields or concepts on demand, and (3) a searchable help center for longer-form task guides. Most users should never need to reach tier 3 — the interface plus inline help should cover 80% of questions.
- **Task-oriented, not feature-oriented** — Write documentation titles as tasks: "How to add a new team member" not "Team Management Settings". Users search by goal, not by feature name. Every help article should start with the outcome the user is trying to achieve.
- **Searchable and discoverable** — Help content must have full-text search. Populate search with synonyms and common phrasing (users search "delete" even if the feature is called "archive"). Surface popular articles and recently viewed articles in the help panel. Include a persistent help icon in the global navigation.
- **Concise and scannable** — Help articles should be under 500 words for common tasks. Use numbered steps for procedures, screenshots for complex UI, and bold text for key actions. Users scanning help articles apply the same F-pattern reading behavior as any other web content.
- **Contextual placement** — The best help appears where the user needs it, not in a separate tab. A "?" icon next to a confusing field that opens an inline explanation outperforms a separate help article every time. Contextual help reduces the cognitive cost of context-switching between the task and the documentation.
- **Progressive depth** — Start with the shortest possible answer, then offer "Learn more" links for users who need deeper understanding. A tooltip that says "Your AGI is on line 11 of Form 1040" is enough for most users. Those who need more can click through to a full article.

## How to Implement

1. **Add inline help text for every domain-specific concept** — Any field label that contains jargon, abbreviation, or domain knowledge should have either persistent helper text below the field or a "?" tooltip. Audit your forms by showing them to someone outside your domain — every term they ask about needs inline help.

2. **Build contextual help into the UI, not just the help center** — Place help links in empty states ("No transactions yet. Learn how to connect your bank →"), error messages ("Learn why your card was declined →"), and complex settings ("What does this setting do? →"). These links should deep-link to the relevant section of the help article, not the article's top.

3. **Structure help content by task, not feature** — Create a task taxonomy: Onboarding tasks, Daily tasks, Troubleshooting tasks, Account management tasks. Map every help article to a primary task. If an article covers a feature without a clear user task, rewrite it around the task the feature enables.

4. **Implement a searchable help panel** — A slide-out help panel (triggered by a persistent "?" icon) is more effective than navigating to a separate help site. Include search with autocomplete, popular articles, and context-aware suggestions based on the current page.

5. **Keep help articles under 500 words with numbered steps** — For procedural content, use the format: (1) brief context sentence, (2) numbered steps with bold action verbs ("Click", "Select", "Enter"), (3) expected result after completion. Include a screenshot only if the UI is complex enough that text alone is ambiguous.

6. **Measure and iterate on help content** — Track which help articles are most viewed, which search queries return zero results, and which articles have high bounce rates. Zero-result searches indicate terminology gaps. High-view articles indicate UI clarity problems that should be fixed in the product itself.

## Sources

- Jakob Nielsen — 10 Usability Heuristics for User Interface Design, #10 (nngroup.com)
- Nielsen Norman Group — Help and Documentation (nngroup.com)
- Redish, J. — Letting Go of the Words: Writing Web Content That Works, 2nd Ed. (2012)
- Krug, S. — Don't Make Me Think, Chapter 8: Help and Documentation (2014)
