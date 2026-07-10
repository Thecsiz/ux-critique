---
id: UX-554
title: "Empty State Content — Educate, Motivate, Guide"
category: Content Strategy & UX Writing
subcategory: Microcopy
tags: [empty-state, microcopy, onboarding, activation, motivation, content-structure]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Empty states are a critical first impression — the content in them determines whether users take action or bounce"
---

# UX-554 — Empty State Content — Educate, Motivate, Guide

**Category:** Content Strategy & UX Writing · Microcopy
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
POOR EMPTY STATE — TELLS NOTHING:
┌──────────────────────────────────────────┐
│                                          │
│          No data to display.             │
│                                          │
└──────────────────────────────────────────┘

EDUCATE-MOTIVATE-GUIDE STRUCTURE:
┌──────────────────────────────────────────┐
│                                          │
│            📊                            │
│                                          │
│     Your spending breakdown              │  ← EDUCATE
│     will appear here                     │     (what goes here)
│                                          │
│     See where your money goes            │  ← MOTIVATE
│     each month — categories,             │     (why it matters)
│     trends, and insights.                │
│                                          │
│     [ Link a Bank Account ]              │  ← GUIDE
│                                          │     (how to fill it)
└──────────────────────────────────────────┘

FIRST-USE vs. USER-CLEARED EMPTY STATES:
┌─────────────────────┐  ┌─────────────────────┐
│ FIRST USE           │  │ USER CLEARED         │
│                     │  │                      │
│ No alerts yet       │  │ All caught up!       │
│                     │  │                      │
│ We'll notify you    │  │ No new alerts.       │
│ when your score     │  │ We'll let you know   │
│ changes or new      │  │ when something       │
│ offers match your   │  │ needs your           │
│ profile.            │  │ attention.           │
│                     │  │                      │
│ [ Set Preferences ] │  │ [ View History ]     │
└─────────────────────┘  └─────────────────────┘

SEARCH-RESULTS EMPTY STATE:
┌──────────────────────────────────────────┐
│                                          │
│  No results for "Amzon"                  │
│                                          │
│  Did you mean "Amazon"?                  │
│  [ Search for "Amazon" ]                 │
│                                          │
│  Or try:                                 │
│  • Broaden your date range               │
│  • Check for typos                       │
│  • Use fewer filters                     │
└──────────────────────────────────────────┘
```

---

## Context

Empty states are one of the most overlooked content opportunities in product design. They occur in three scenarios: first use (the user hasn't created anything yet), user-cleared (the user completed all tasks), and no results (a search or filter returned nothing). In each case, the content determines whether the user feels confused, accomplished, or guided toward the next step.

Most products handle empty states with a single line — "No data" or "Nothing to show" — that communicates nothing about what belongs here, why it matters, or how to populate it. This is a missed opportunity. Empty states are often the first thing a new user sees in a feature area. They set expectations, teach the product's value, and provide a direct call to action.

The Educate-Motivate-Guide framework gives empty states a consistent structure. *Educate* tells the user what this area will contain. *Motivate* explains why it's worth filling. *Guide* provides a specific action to take. Not every empty state needs all three — a cleared inbox just needs a brief confirmation — but the framework ensures the most common failure mode (saying nothing useful) is avoided.

## What & Why

- **First-use empty states are onboarding surfaces.** They teach users what a feature does before they've used it. "Your transaction history will appear here after you link an account" is both a description and a prompt.
- **User-cleared empty states should celebrate, not confuse.** When a user has completed all tasks or read all notifications, the empty state should feel like an achievement ("All caught up!"), not a bug ("No items").
- **No-results states should help users recover.** Suggest spelling corrections, related searches, or filter adjustments. Never leave a user staring at a blank page with no guidance.
- **Every empty state needs a call to action.** A button, a link, or at minimum a suggestion of what to do next. "No projects yet" is a dead end. "No projects yet — [ Create Your First Project ]" is a doorway.
- **Match the illustration or icon to the content's purpose, not generic decoration.** A magnifying glass for search, a chart for analytics, a bell for notifications. The visual should reinforce what will eventually appear here.
- **Keep it brief.** Empty state copy should be scannable in under 5 seconds. Headline (what this is), one sentence (why it matters), one action (how to start). Three elements, not three paragraphs.

## How to Implement

1. **Inventory every empty state in your product.** Navigate through every feature area as a new user with no data. Screenshot each empty state and categorize by type: first-use, user-cleared, no-results, error-driven.
2. **Apply the Educate-Motivate-Guide framework to each first-use empty state.** Write a headline that describes what appears here (educate), a line that explains the value (motivate), and a CTA that starts the process (guide).
3. **Write distinct copy for user-cleared vs. first-use states.** A returning user who cleared their inbox should see different content than a new user who has never received a notification. Use state-aware logic to switch between them.
4. **Add recovery suggestions to every no-results state.** At minimum: spelling suggestions, filter reset, and broader search terms. If the no-results state is common (e.g., a restricted catalog), add a fallback recommendation.
5. **Test empty states as part of onboarding flows.** During usability testing, include tasks that expose empty states. Ask users: "What do you expect to see here? What would you do next?" If they hesitate, the content needs strengthening.
6. **Pair empty state copy with consistent illustrations.** Work with the design team to create a small illustration set that maps to content types — data, messages, alerts, search results. Reuse across the product for visual consistency.

## Sources

- Nielsen Norman Group — "The Role of Empty States in UX" (nngroup.com)
- Material Design — "Empty States" communication guidelines (material.io)
- Luke Wroblewski — "Mobile First" on progressive onboarding and content-driven empty states
- InVision — "The Art of the Empty State" (invisionapp.com)
