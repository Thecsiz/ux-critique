---
id: UX-400
title: Disabled State Design with Explanatory Tooltips
category: Interaction Patterns
subcategory: State & Feedback
tags: [forms, tooltip, accessibility, permissions, feedback]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Standard interaction convention — users expect this behavior in all interactive interfaces"
---

# UX-400 — Disabled State Design with Explanatory Tooltips

**Category:** Interaction Patterns · State Design
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌──────────────────────────────────────────────┐
│  [Export Report]  [Schedule]  [Delete ▒▒▒▒]  │
│                                              │
│  Hover over Delete:                          │
│  ╭──────────────────────────────────────╮    │
│  │ 🔒 You need Admin role to delete     │    │
│  │    reports. Contact your admin.      │    │
│  ╰──────────────────────────────────────╯    │
└──────────────────────────────────────────────┘
[1] Disabled button: reduced opacity, no pointer
[2] Hover tooltip explains exactly why
```

---

## Context

Disabled buttons and form fields tell users "you can't do this" but not "why you can't do this." Without an explanation, users are left confused — they may think it's a bug, try refreshing, or simply give up on a task they could actually complete with the right context.

## What & Why

Disabled states without explanation violate Nielsen's heuristic of "Help users recognize, diagnose, and recover from errors." Users encountering a mysterious disabled element have no path forward.

Common reasons for disabled states:
- **Permission/role**: user lacks required role
- **Prerequisite**: a required prior step hasn't been completed
- **State-dependent**: action doesn't apply in the current state
- **Form validation**: required fields missing before submitting

Each of these has a **different resolution path**. The tooltip should explain the reason AND indicate how to resolve it.

## How to Implement

1. **Visual treatment**: 40% opacity, `cursor: not-allowed`, no hover state.
2. **Always attach a tooltip** to disabled elements: trigger on hover.
3. **Tooltip content** should include:
   - Why it's disabled ("You need Admin role")
   - What to do about it ("Contact your admin" or "Complete Step 1 first")
4. **Don't rely on tooltips alone** for critical discoverability — consider showing a contextual inline message instead.
5. **Avoid purely hidden actions**: if the user should know an action exists but can't use it, show it disabled with explanation rather than hiding it.
6. **Re-enable dynamically** when the blocking condition is resolved.

## Sources

- Nielsen Norman Group — Disabled Buttons (nngroup.com)
- Jakob Nielsen — 10 Usability Heuristics (nngroup.com/articles/ten-usability-heuristics)
