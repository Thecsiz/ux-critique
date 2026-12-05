---
id: UX-137
title: Disable, Don't Hide, Irrelevant Menu Items
category: Component Patterns
subcategory: Navigation
tags: [forms, affordance, discoverability, permissions]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Common component pattern that most product teams will encounter in primary workflows"
---

# UX-137 — Disable, Don't Hide, Irrelevant Menu Items

**Category:** Component Patterns · Navigation
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
✗ INCORRECT — Actions hidden when unavailable
┌─────────────────────┐      ┌──────────────────────┐
│ File Menu           │      │  File Menu            │
│ ─────────────────── │      │  ──────────────────── │
│ New         Cmd+N   │      │  New          Cmd+N   │
│ Open        Cmd+O   │      │  Open         Cmd+O   │
│ Close       Cmd+W   │      │  Close        Cmd+W   │
│ Save        Cmd+S   │      │                       │
│ Save As...  Cmd+⇧+S │      │  (No save = user      │
│ Print       Cmd+P   │      │   confused if feature │
└─────────────────────┘      │   exists at all)      │
  No unsaved changes         └──────────────────────┘
  (Save grayed out)

✓ CORRECT — Actions disabled (grayed) with tooltip explanation
┌─────────────────────┐
│ File Menu           │
│ ─────────────────── │
│ New         Cmd+N   │
│ Open        Cmd+O   │
│ Close       Cmd+W   │
│ Save        Cmd+S   │ ← grayed out [1]
│ Save As...  Cmd+⇧+S │ ← grayed out [1]
│ Print       Cmd+P   │
└─────────────────────┘
  Hover disabled item → "No unsaved changes" [2]
[1] Disabled: visible, reduced opacity, no pointer cursor
[2] Tooltip explains why — not just that it's unavailable
```

---

## Context
Apply to context menus, dropdown menus, toolbar buttons, and any action set where some actions are conditionally unavailable (no selection, insufficient permissions, wrong application state). The principle also applies to form submit buttons when form validation has failed.

## What & Why
When unavailable actions are hidden, users face two problems:
1. **Uncertainty about capability:** "Does this application support printing? I can't see a print option." Users don't know if the feature exists or just isn't available right now.
2. **Unstable visual landscape:** A menu that changes shape based on context is harder to learn. Users build mental maps of where actions live; variable menus break those maps.

Hiding items also prevents users from learning the **conditions** for an action — they can never discover "Print becomes available when a document is open" if Print is hidden when no document is open.

Disabling (graying out) with explanation solves both problems:
- The action's existence is communicated
- The unavailability is visible, not confusing
- A tooltip explaining the condition teaches the system model
- The visual layout remains stable

Don Norman's visibility principle (*The Design of Everyday Things*, 1988): visible affordances communicate possibilities; invisible ones cannot be learned. Consistent menu structure enables recognition-based navigation.

**Exception:** Hiding is appropriate when an action is not just unavailable but genuinely irrelevant to the current context — e.g., a "Configure Printer" option in a non-desktop context. The distinction is: "this action could become relevant" (disable) vs. "this action is not relevant to this context at all" (hide).

## How to Implement
1. **Disable rather than hide for context-dependent actions.** Permissions-blocked, selection-required, and state-dependent actions should be disabled, not hidden.
2. **Provide tooltip explanation on disabled items.** On hover of a disabled action, explain why: "Select items to delete," "Requires Admin role," "No unsaved changes."
3. **Use consistent disabled visual treatment.** Reduced opacity (typically 38-50%) and no pointer cursor (`cursor: not-allowed` or `cursor: default`). Don't use red or warning colors for disabled states — those signal error, not unavailability.
4. **Never disable the only path to a required action.** If users must take Action A to enable Action B, ensure Action A is accessible and discoverable.
5. **Hide permanently irrelevant actions only.** Role-based hiding is appropriate for actions that users with a given role will never need — not for actions they might need later.
6. **Keep disabled actions in the same position as when enabled.** Don't rearrange menu items when disabling — it disrupts the visual map users have built.

## Sources
- Norman, D. — *The Design of Everyday Things* (1988/2013), Ch. 1: The Psychopathology of Everyday Things
- Nielsen, J. — "10 Usability Heuristics," #4: Consistency and Standards (nngroup.com)
- Nielsen Norman Group — "Disabled Buttons" (nngroup.com)
- Apple Human Interface Guidelines — "Menus" (developer.apple.com/design)
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
