---
id: UX-380
title: Contextual Secondary Navigation via Tabs
category: Information Architecture
subcategory: Navigation Patterns
tags: [navigation, information-architecture, content-structure]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Navigation is the skeleton of every multi-screen product — users must always know where they are"
---

# UX-380 — Contextual Secondary Navigation via Tabs

**Category:** Information Architecture · Navigation Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌──────────────────────────────────────────────────────┐
│  [Global nav: Home  Projects  Reports  Settings]     │
├──────────────────────────────────────────────────────┤
│  Project: Acme Corp                                  │
│  ┌──────────┬──────────┬──────────┬───────────┐      │
│  │ Overview │ Timeline │ Files    │  Members  │ [1]  │
│  ╠══════════╩══════════╩══════════╩═══════════╣      │
│  ║  [content for active tab]                  ║      │
│  ╚════════════════════════════════════════════╝      │
└──────────────────────────────────────────────────────┘
[1] Active tab visually elevated; others receded
```

---

## Context

Complex records (projects, customers, employees) contain multiple related but distinct content types. Showing everything at once creates overwhelming density. Secondary tabs organize these content types within the context of a single entity without requiring separate pages.

## What & Why

Tabs work well as secondary navigation because they:
- Keep users within a single record's context
- Signal the available content types upfront (unlike expanding sections)
- Support parallel browsing (switching between views without losing place)
- Are a well-understood convention across web and desktop apps

Best for: entity detail pages with 3–7 distinct content areas.
Avoid when: only 2 content areas exist (use sections), or when content must be compared across tabs (use a single view).

## How to Implement

1. **Limit to 3–7 tabs** — more than 7 should collapse to a dropdown ("More ▾"). Validate this threshold with real usage data and adjust based on observed behavior.
2. **Use nouns, not verbs** — "Timeline" not "View Timeline.". Apply this consistently across all instances in the interface to build user expectations.
3. **First tab is always the default/overview** — most important content first. Document the rationale for the default so future designers understand the decision.
4. **Persist tab state in the URL** — so deep links and back-button work correctly. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
5. **Don't nest tabs within tabs** — creates disorienting double-layer navigation. Violations of this rule should be flagged in design reviews as high-priority issues.
6. **Show a count badge** — on tabs when helpful (e.g., "Files (12)"). Apply this consistently across all instances in the interface to build user expectations.
7. **Use horizontal tabs** — for secondary nav; consider vertical tabs for tertiary if needed. Count the total navigation items visible at any level — more than 7 creates cognitive overload.

## Sources

- Nielsen Norman Group — Tabs, Used Right (nngroup.com)
- Apple HIG — Tabs (developer.apple.com/design)
