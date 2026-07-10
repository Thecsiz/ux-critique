---
id: UX-535
title: Zeigarnik Effect — Persist Incomplete Tasks and Draft States
category: Workflow & Step Processes
subcategory: Task Continuity
tags: [zeigarnik-effect, forms, progress-indicator]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Task continuity patterns apply whenever users need to resume interrupted workflows"
related:
  - id: UX-080
    type: implements
  - id: UX-290
    type: complements
---

# UX-535 — Zeigarnik Effect — Persist Incomplete Tasks and Draft States

**Category:** Workflow & Step Processes · Task Continuity
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Incomplete task surfaces in multiple places:

Navigation:  📝 Drafts (3)  ← badge count

Home / Dashboard:
  ┌────────────────────────────────────────────┐
  │  In Progress                               │
  │  Expense Report Q3 — 60% complete  [Resume]│
  │  New Vendor Setup — Step 2/4       [Resume]│
  └────────────────────────────────────────────┘

Search dropdown (recently interrupted):
  🕐 Expense Report Q3 (draft, 60%)
```

---

## Context

The Zeigarnik Effect (1927): incomplete tasks occupy more mental space than completed ones. Users remember and feel tension about unfinished work. Persisting draft and in-progress states — and making them easy to find and resume — resolves this tension and improves completion rates.

## What & Why

Bluma Zeigarnik found that waiters remembered incomplete orders better than completed ones — the open loop in memory keeps incomplete tasks cognitively "active."

In software, this has two implications:
1. **Auto-save everything**: don't lose draft work if the user leaves
2. **Surface incomplete work**: make it easy to find and resume incomplete tasks

Products that lose draft work when users close a tab create frustration. Products that surface incomplete work prominently (home dashboard, recent items, notification badges) help users close those cognitive loops.

## How to Implement

1. **Auto-save drafts** — save work-in-progress without user action (every 30 seconds or on field blur). Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
2. **Draft indicator** — show draft count badge in navigation. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
3. **"In Progress" / "Drafts" section** — on dashboard or home page. Show clear step indicators so users know where they are in the process and how many steps remain.
4. **Resume at the right step** — clicking "Resume" navigates directly to the step where the user stopped. Count the total navigation items visible at any level — more than 7 creates cognitive overload.
5. **Search integration** — drafts and in-progress items appear in recent searches. Show the number of matching results updating in real-time as the user types or selects filters.
6. **Expiry** — clean up abandoned drafts after 30–90 days; optionally notify user before expiry. Apply this consistently across all instances in the interface to build user expectations.
7. **Completion notification**: when a workflow is completed, remove it from the "In Progress" list (close the loop).

## Sources

- Laws of UX — Zeigarnik Effect (lawsofux.com)
- Nielsen Norman Group — Resuming Interrupted Tasks (nngroup.com)

---

## See Also

- [[UX-080-zeigarnik-effect-unfinished-tasks-drive-return-engagement|UX-080 — Zeigarnik Effect: Unfinished Tasks Drive Return Engagement (Behavioral Psychology)]]
- [[UX-290-progress-visualization-with-the-zeigarnik-effect|UX-290 — Progress Visualization with the Zeigarnik Effect (Gamification)]]
