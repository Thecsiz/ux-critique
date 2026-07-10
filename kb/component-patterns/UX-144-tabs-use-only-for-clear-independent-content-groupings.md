---
id: UX-144
title: Tabs — Use Only for Clear Independent Content Groupings
category: Component Patterns
subcategory: Navigation
tags: [navigation, common-region, information-architecture, layout]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Navigation structure determines whether users can find content — affects every multi-page product"
---

# UX-144 — Tabs — Use Only for Clear Independent Content Groupings

**Category:** Component Patterns · Navigation
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✓ CORRECT — Tabs for truly independent content
┌──────────────────────────────────────────────────────────────┐
│  Project: Acme Redesign                                      │
│  ─────────────────────────────────────────────────────────  │
│  [Overview] [Activity] [Files] [Settings]                    │[1]
│  ──────────────────────────────────                          │
│  Files (24)                              [Upload] [+ Folder] │
│  ─────────────────────────────────────────────────────────  │
│  📁 Assets           📁 Mockups       📁 Exports             │
└──────────────────────────────────────────────────────────────┘

✗ INCORRECT — Sequential/dependent content forced into tabs
┌──────────────────────────────────────────────────────────────┐
│  [Step 1: Name] [Step 2: Details] [Step 3: Review]          │[2]
│  ────────────────────────────────────────                    │
│  Project Name: [                    ]                        │
└──────────────────────────────────────────────────────────────┘

✗ INCORRECT — Tabs used for content comparison
┌──────────────────────────────────────────────────────────────┐
│  [Plan A] [Plan B] [Plan C]                                  │[3]
│  ─────────────────────────                                   │
│  $9/mo — Feature X, Feature Y, Feature Z                    │
└──────────────────────────────────────────────────────────────┘
[1] Files, Activity, Overview — fully independent; no order dependency
[2] Steps 1-2-3 are sequential — use a stepper, not tabs
[3] Plans must be compared simultaneously — use a comparison table
```

---

## Context
Use tabs for views of the same entity/object from different perspectives (overview, activity, files, settings for a project), or for distinct content areas within a section (inbox, sent, archived). Do not use for sequential flows, content comparison, or alternative navigation structures.

## What & Why
Tabs are an information architecture component, not a multi-step flow component. Their semantic meaning is: "these are the same object viewed through different lenses, and any lens can be the starting point."

Nielsen Norman Group's research on tab misuse identifies three common anti-patterns:
1. **Sequential content:** Using tabs for wizard steps implies steps can be accessed in any order. Users attempt to skip ahead, encounter validation failures, and become confused. Use a stepper component instead.
2. **Comparative content:** If users need to see Tab A and Tab B simultaneously to make a decision (comparing plans, features, configurations), hiding one behind a tab forces context switching. Use a side-by-side comparison layout.
3. **Related content that builds on each other:** When Tab B's content only makes sense after reading Tab A, tabs imply independence that doesn't exist.

The defining characteristic of correct tab use: **any tab could be the default opening tab** without confusing the user. If the tabs have a natural starting order, they're not independent.

Additional rules:
- **4-7 tabs maximum.** More than 7 tabs requires scrolling or wrapping — the navigation cost exceeds the benefit.
- **Never nested tabs.** Tabs within tabs create disorienting depth. Rethink the information architecture.
- **Indicate the active tab clearly.** An underline or background fill that is distinctly different from hover states.

## How to Implement
1. **Apply the independence test.** Can each tab be opened first without confusing the user? If no, use a different pattern.
2. **Apply the comparison test.** Does the user ever need to see content from two tabs simultaneously? If yes, don't use tabs.
3. **Limit to 4-7 tabs per tab bar.** If you have more, create nested navigation (tabs with dropdowns, or a secondary navigation structure).
4. **Keep tab labels to 1-3 words** — specific noun groups (see UX-136).
5. **Show badge counts for dynamic content.** "Activity (12)" communicates whether a tab is worth visiting without requiring a click.
6. **Persist tab state in URL.** Deep-linkable tab states allow users to share links to specific views and return directly to them.
7. **Never use tabs for mobile primary navigation.** Mobile primary navigation should use a bottom nav bar. Tabs are for sub-navigation within a section.

## Sources
- Nielsen Norman Group — "Tabs, Used Right" (nngroup.com)
- Nielsen Norman Group — "When to Use Tabs" (nngroup.com)
- Google Material Design — "Tabs" (m3.material.io/components/tabs)
- Apple Human Interface Guidelines — "Tab Bars" (developer.apple.com/design)
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
