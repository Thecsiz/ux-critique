---
id: UX-388
title: Recently Viewed Records and Resume Incomplete Workflows
category: Information Architecture
subcategory: Search & Shortcuts
tags: [navigation, forms, workflow, simplicity]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Search shortcuts and command palettes improve efficiency in any productivity or content-heavy product"
---

# UX-388 — Recently Viewed Records and Resume Incomplete Workflows

**Category:** Information Architecture · Navigation Shortcuts
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌────────────────────────────────────────────────┐
│ 🔍 Search...                                   │
│ ─────────────────────────────────────────────  │
│ Recent                                         │
│  • Acme Corp Invoice #1042      (2 hrs ago) [1]│
│  • Q3 Report — Draft             (yesterday)   │
│  • Sarah Chen — Employee Profile (3 days ago)  │
│ ─────────────────────────────────────────────  │
│ In Progress                                    │
│  • New Vendor Setup              50% done  [2] │
│  • Budget Approval Request       Step 2/4      │
└────────────────────────────────────────────────┘
[1] Click → directly reopens record
[2] Click → resumes at the exact step left off
```

---

## Context

Enterprise users work across many records in a session and return to work-in-progress across sessions. Without resume capability and recents, they spend significant time re-navigating to the same records — wasted effort that erodes trust in the system's efficiency.

## What & Why

Two related patterns:
- **Recently viewed**: surfaces the last N records visited, ordered by recency.
- **Resume incomplete workflows**: persists draft/in-progress states and offers a return path.

Both reduce navigation overhead and honor the **Zeigarnik Effect** (UX-535) — incomplete tasks occupy attention until they're resolved. Surfacing them reduces anxiety and increases completion rates.

Research from enterprise tools shows recents and resume flows are among the highest-used navigation mechanisms for experienced users.

## How to Implement

1. **Track record views server-side** — (per user, with timestamps). Detect the user locale automatically and allow manual override in account settings.
2. **Show in the global** — search dropdown when the field is focused and empty. Show result count updating in real-time and highlight matching terms in the results.
3. **Limit to 5–10 most** — recent; deduplicate consecutive visits. Apply this pattern consistently across all similar interfaces to build predictable user expectations.
4. **Include entity type icon** — + name + timestamp. **Incomplete Workflows:**. Detect the user locale automatically and allow manual override in account settings.
1. **Save draft state at** — each step completion. Store preferences per user account so they survive across sessions and devices.
2. **Surface "In Progress" section** — on the relevant list page and in the global search/home. Show result count updating in real-time and highlight matching terms in the results.
3. **Include a "Resume" CTA** — that navigates directly to the interrupted step. Preserve user context (scroll position, selection state, unsaved changes) during transitions.
4. **Auto-expire drafts after a** — configurable period (30–90 days). Provide sensible defaults that work for 80% of users; let the remaining 20% customize.

## Sources

- Nielsen Norman Group — Resuming Interrupted Tasks (nngroup.com)
- Nielsen Norman Group — Search Suggestions (nngroup.com)
