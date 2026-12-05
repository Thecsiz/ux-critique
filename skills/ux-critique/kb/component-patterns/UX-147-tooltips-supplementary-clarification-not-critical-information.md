---
id: UX-147
title: Tooltips — Supplementary Clarification, Not Critical Information
category: Component Patterns
subcategory: Disclosure & Help
tags: [tooltip, forms, affordance, accessibility]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Foundational UI component pattern present in nearly every digital product"
---

# UX-147 — Tooltips — Supplementary Clarification, Not Critical Information

**Category:** Component Patterns · Help & Disclosure
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✓ CORRECT — Tooltip for supplementary label clarification
┌──────────────────────────────────────────────────────────────┐
│  Actions toolbar:                                            │
│  [B] [I] [U] [≡] [🔗] [💬] [⚙]                            │
│                    ↑                                         │
│              ┌─────────────┐                                 │
│              │  Insert link │                                │[1]
│              │  ⌘ + K       │                                │
│              └─────────────┘                                 │
└──────────────────────────────────────────────────────────────┘

✗ INCORRECT — Critical information hidden in tooltip
┌──────────────────────────────────────────────────────────────┐
│  [Delete Account]                                            │
│       ↑                                                      │
│  ┌─────────────────────────────────────────────────────┐    │
│  │ Warning: This will permanently delete your account  │    │
│  │ and all associated data. This cannot be undone.     │    │
│  └─────────────────────────────────────────────────────┘    │
│  (Critical warning hidden from most users — unacceptable)   │
└──────────────────────────────────────────────────────────────┘
[1] Tooltip: icon label + keyboard shortcut — supplementary, not essential
```

---

## Context
Use tooltips to: identify icon-only controls by name, show keyboard shortcuts for actions, clarify the meaning of abbreviated labels, and provide brief explanations for technical terms or unfamiliar concepts. Do not use for: error messages, required instructional content, interactive content, or any information the user must see to complete a task safely.

## What & Why
Tooltips are non-interactive, hover-triggered labels. Their purpose is to supplement the visible interface with additional context for users who want it — not to carry information that users need to operate the UI correctly.

The critical distinction (Nielsen Norman Group, "Tooltip Guidelines"): tooltips are for **optional supplementary clarification**. If removing all tooltips from your UI would prevent users from completing tasks correctly or safely, the UI has a design problem that tooltips are incorrectly papering over.

Common misuse patterns and their correct alternatives:
- **Error messages in tooltips:** Form validation errors shown on hover are invisible to most users. Use inline error text below the field.
- **Required instructions in tooltips:** "This field accepts emails only" hidden in a tooltip will be missed. Use placeholder text or inline help text.
- **Warnings for dangerous actions in tooltips:** See wireframe above — warnings about destructive actions must be visible, not hover-revealed.
- **Interactive content:** Links, buttons, and form controls inside tooltips are unreachable by mouse (moving the mouse to the tooltip content closes it). Use a popover instead.

Tooltip UX rules:
- Delay before showing: 300-500ms prevents tooltips from appearing during casual cursor movement
- Duration: show until cursor leaves the trigger
- Content: max 50 words; single sentence preferred
- Never duplicate visible label text — a tooltip that says "Save" on a button labeled "Save" adds nothing

## How to Implement
1. **Add tooltips to all icon-only controls.** Toolbar icons, icon buttons, and icon links should have tooltips with the control's name and keyboard shortcut if applicable.
2. **Delay tooltip appearance by 300-500ms.** Immediate tooltips appear on incidental cursor movement. A brief delay ensures the user's cursor has intentionally paused on the element.
3. **Keep content to 1-2 sentences maximum.** Tooltips that require scrolling or reading multiple paragraphs are popovers, not tooltips.
4. **Never put critical information in tooltips.** Any information the user must see to complete a task safely should be inline, always visible.
5. **Don't use tooltips on mobile.** There is no hover on touch devices. Mobile alternatives: long-press labels, ? icons that trigger popovers, or always-visible labels.
6. **Ensure keyboard accessibility.** Tooltips must appear when the trigger element receives focus (not just hover) for keyboard users. The tooltip content must be accessible to screen readers.
7. **Position to avoid edge clipping.** Tooltips should flip position (top → bottom, left → right) when near viewport edges.

## Sources
- Nielsen Norman Group — "Tooltip Guidelines" (nngroup.com)
- Google Material Design — "Tooltips" (m3.material.io/components/tooltips)
- Apple Human Interface Guidelines — "Help Tags" (developer.apple.com/design)
- W3C WAI — "Tooltip Widget Pattern" (w3.org/WAI/ARIA/apg/patterns/tooltip)
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
