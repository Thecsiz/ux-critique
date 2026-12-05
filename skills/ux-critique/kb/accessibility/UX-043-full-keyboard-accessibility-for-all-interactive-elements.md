---
id: UX-043
title: Full Keyboard Accessibility for All Interactive Elements
category: Accessibility
subcategory: Keyboard & Focus
tags: [keyboard, accessibility, wcag, focus-management, affordance]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Keyboard access is a baseline requirement — all interactive elements must be operable without a mouse"
related:
  - id: UX-045
    type: complements
  - id: UX-051
    type: complements
---

# UX-043 — Full Keyboard Accessibility for All Interactive Elements

**Category:** Accessibility · Keyboard
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌─────────────────────────────────────────────────────────┐
│  Navigation                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │ [Home]   │  │ [About]  │  │ [Contact]│  ← Tab [1]  │
│  └──────────┘  └──────────┘  └──────────┘             │
│                                                         │
│  Custom dropdown                                        │
│  ┌──────────────────────────────────────────┐          │
│  │ Select option...                    [▼]  │ ← Enter  │
│  └──────────────────────────────────────────┘  opens   │
│    ┌──────────────────────────────────────┐            │
│    │ ▶ Option A          ← focus [2]      │  ← ↑↓     │
│    │   Option B                           │  navigate  │
│    │   Option C                           │            │
│    └──────────────────────────────────────┘            │
│                                                         │
│  [1] All interactive elements reachable via Tab/Shift+Tab
│  [2] Focus indicator visible on current element         │
└─────────────────────────────────────────────────────────┘
```

---

## Context
Applies to every interactive element in every product: buttons, links, form fields, dropdowns, date pickers, modals, accordions, tabs, carousels, sliders, custom widgets, drag-and-drop interfaces. No exceptions. Required for: users with motor disabilities, power users who prefer keyboard, users of switch access devices, screen reader users.

## What & Why
WCAG 2.1 Success Criterion 2.1.1 (Keyboard) requires that all functionality be operable via keyboard, unless the functionality requires path-dependent input (e.g., freehand drawing). SC 2.1.2 (No Keyboard Trap) requires that keyboard users can always navigate away from any component.

**Who depends on keyboard access:**
- Users with motor disabilities (tremor, paralysis, repetitive strain) who cannot use a mouse
- Power users who prefer keyboard for speed
- Switch access device users (limited mobility)
- Screen reader users (NVDA, JAWS, VoiceOver) — screen readers operate primarily through keyboard interaction
- Users on certain mobile devices with external keyboards

**The implementation gap:** Browsers provide native keyboard accessibility for standard HTML elements (`<button>`, `<a>`, `<input>`, `<select>`) automatically. The failure almost always occurs with **custom components** — JavaScript-powered widgets built from `<div>` and `<span>` that visually resemble buttons or dropdowns but lack native keyboard behavior.

A `<div onclick="...">` does not receive focus, cannot be triggered with Enter/Space, and is invisible to screen readers. This is one of the most common and most severe accessibility failures in modern web apps.

**ARIA + keyboard patterns:** The WAI-ARIA Authoring Practices Guide (APG) defines keyboard interaction patterns for every major widget type: tabs use arrow keys to move between panels; listboxes use arrow keys and Enter to select; dialogs trap focus internally; menus close on Escape.

## How to Implement
1. **Use native HTML elements whenever possible.** `<button>` instead of `<div role="button">`. `<select>` instead of a custom dropdown. `<input type="checkbox">` instead of a styled `<div>`. Native elements are keyboard-accessible by default.
2. **For custom components, implement ARIA roles + keyboard patterns.** Refer to the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/) for each widget type. Key patterns:
   - Buttons: `role="button"`, `tabindex="0"`, keyboard: Enter/Space activate
   - Tabs: `role="tablist"`, `role="tab"`, arrow keys navigate, Enter/Space activate
   - Dialogs: `role="dialog"`, `aria-modal="true"`, focus trapped inside
   - Menus: `role="menu"`, `role="menuitem"`, arrow keys navigate, Escape closes
3. **Never remove native focus with `outline: none`** without replacing it with a custom visible indicator (see UX-051).
4. **Test with keyboard only.** Unplug your mouse and navigate your entire product using only Tab, Shift+Tab, Enter, Space, Escape, and arrow keys. You will immediately find failures.
5. **Test with screen readers.** NVDA + Firefox (Windows), JAWS + Chrome (enterprise), VoiceOver + Safari (macOS/iOS). Screen reader users may navigate differently from sighted keyboard users.
6. **Focus order must be logical.** Tab order should follow visual reading order (left-to-right, top-to-bottom in LTR languages). Avoid `tabindex` values greater than 0 — they create confusing focus sequences.
7. **Dynamic content:** When content is added to the DOM (notifications, expanded sections, loaded results), move focus to the new content or announce it via a live region (`aria-live`).
8. **No keyboard traps:** Users must always be able to Tab or Escape out of any component. The only valid exception is a modal dialog, which should trap focus internally but still allow Escape to close.

## Sources
- W3C/WAI — WCAG 2.1 SC 2.1.1, 2.1.2 (w3.org/WAI)
- W3C/WAI — ARIA Authoring Practices Guide (https://www.w3.org/WAI/ARIA/apg/)
- WebAIM — Keyboard Accessibility (webaim.org/techniques/keyboard/)
- Nielsen Norman Group — Keyboard Accessibility (nngroup.com)
