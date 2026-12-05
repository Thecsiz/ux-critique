---
id: UX-212
title: Toolbars — Frequency, Context, Grouping
category: Desktop-Specific Patterns
subcategory: Toolbars & Controls
tags: [desktop, engagement, proximity, layout]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard desktop interaction pattern — expected by all users of keyboard-and-mouse interfaces"
---

# UX-212 — Toolbars — Frequency, Context, Grouping

**Category:** Desktop-Specific Patterns · Toolbars & Controls
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
WELL-DESIGNED TOOLBAR
┌────────────────────────────────────────────────────────────────────┐
│ [+ New ▾]│ [Import] [Export]│ [Filter ▾][Sort ▾][Group ▾]│[⚙][⋯]│
│    [1]         [2]                    [3]                    [4]   │
└────────────────────────────────────────────────────────────────────┘
[1] Primary action — leftmost, highest visual weight
[2] Create/Modify group — separated by divider
[3] View configuration group — query and display controls
[4] Settings/overflow — rightmost, lowest frequency

SELECTION TOOLBAR (replaces above on selection):
┌────────────────────────────────────────────────────────────────────┐
│ ✓ 4 selected │ [Assign ▾][Tag ▾][Archive]│[Delete]│ [✕ Clear]     │
└────────────────────────────────────────────────────────────────────┘
```

---

## Context
Any desktop application with a persistent action toolbar above a primary content area — data views, document editors, canvas tools, admin panels.

## What & Why
A toolbar is a curated set of the most common actions for a given context, arranged for efficient access. Three principles govern good toolbar design:

**1. Frequency determines position**: The most frequently used action goes leftmost (for left-to-right reading cultures) and has the highest visual weight. Secondary actions follow. Settings/configuration actions go rightmost. This mirrors the reading pattern and places the most-used affordances at the shortest travel distance from the user's attention focus.

**2. Grouping by semantic relationship**: Visually separate actions that belong together with dividers or whitespace. Create/delete actions belong together; view configuration (filter/sort/group) belongs together; settings belong together. Ungrouped toolbars force users to scan linearly for the action they want; grouped toolbars allow targeted scan of the relevant group.

**3. Context sensitivity**: The toolbar changes based on what's selected (see UX-192). When nothing is selected, show global actions. When items are selected, transform to batch actions. When a specific object type is selected, show object-appropriate actions. A toolbar that never changes is not using context.

Visual weight conventions: primary action (usually "New") gets a filled button (contained/filled style); secondary actions get icon buttons or outlined buttons; destructive actions get red/error color only when immediately destructive (not when they open a confirmation dialog first).

## How to Implement
1. **List all toolbar actions** — and rank by usage frequency — usage data preferred, team intuition if data unavailable. Group related actions with visual dividers and limit visible items to 7-9 to prevent cognitive overload.
2. **Arrange left-to-right by frequency** — highest-frequency leftmost. Apply this consistently across all similar interfaces in the application to build predictable user expectations.
3. **Group related actions with dividers** — create/edit | view config | settings/overflow. Show a cursor change (grab or resize handle) on hover to signal the affordance, and provide a keyboard alternative for accessibility.
4. **Set visual weight by importance** — primary action → filled button; secondary → ghost/icon; overflow → `⋯` icon. Provide a downloadable template with example data, validate on upload, and show row-by-row error details for repair.
5. **Implement selection state** — swap to contextual toolbar on item selection (UX-192). Group related actions with visual dividers and limit visible items to 7-9 to prevent cognitive overload.
6. **Put rarely used actions in an overflow menu `[⋯]`** — keep the toolbar to ≤7 visible items. Group related actions with visual dividers and limit visible items to 7-9 to prevent cognitive overload.
7. **On narrow viewports** — collapse least-frequent groups to overflow first. Allow users to resize, reorder, and toggle column visibility, persisting their layout preferences across sessions.

## Sources
- Apple Human Interface Guidelines: Toolbars — developer.apple.com/design/human-interface-guidelines/toolbars
- Microsoft Fluent Design: Command Bar — fluent2.microsoft.design/components/command-bar
- Nielsen Norman Group: Toolbar Usability — nngroup.com/articles/ui-toolbars
