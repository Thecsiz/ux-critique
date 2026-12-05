---
id: UX-046
title: Keyboard-Navigable Modals and Focus Trapping
category: Accessibility
subcategory: Keyboard & Focus
tags: [modal, focus-management, keyboard, accessibility, screen-reader]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Keyboard access is a baseline requirement — all interactive elements must be operable without a mouse"
related:
  - id: UX-044
    type: complements
---

# UX-046 — Keyboard-Navigable Modals and Focus Trapping

**Category:** Accessibility · Keyboard
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌─────────────────── Page ──────────────────────────────┐
│  [Nav] [Nav] [Nav]         [Open Modal Button] [1]    │
│                                                        │
│  ╔══════════════════ Modal Dialog ════════════════╗   │
│  ║                                                ║   │
│  ║  Confirm deletion                              ║   │
│  ║                                                ║   │
│  ║  Are you sure you want to delete this item?   ║   │
│  ║                                                ║   │
│  ║  [Cancel] [2]        [Delete] [3]              ║   │
│  ║                       ↑ initial focus          ║   │
│  ╚══════════════════════ [✕] [4] ═════════════════╝   │
│                                                        │
│  [Page content — inaccessible while modal open] [5]   │
└────────────────────────────────────────────────────────┘

[1] Trigger button — focus returns here on modal close
[2] Tab cycles: Cancel → Delete → ✕ → Cancel (trapped)
[3] Destructive action — focus starts here as safe default alternative, or on Cancel
[4] Close button — part of the focus cycle
[5] aria-hidden="true" applied to background while modal is open
```

---

## Context
Apply to every modal dialog, drawer, overlay panel, lightbox, cookie banner, and alert dialog in your product. Modal focus trapping is a mandatory accessibility pattern with no exceptions. Failure to trap focus means screen reader and keyboard users can navigate "behind" the modal into obscured content, creating a completely broken experience.

## What & Why
A modal dialog is a UI pattern that intentionally interrupts the user's workflow to request attention or input. For this pattern to be accessible, focus must be constrained within the modal while it is open — this is called a **focus trap**.

**Why focus trapping is necessary:**
Without a focus trap, Tab will move focus to elements behind the modal. For sighted users, this is confusing but manageable. For keyboard-only or screen reader users who rely on focus to know where they are, tabbing behind a modal means interacting with invisible, inaccessible content — effectively losing their place in the UI entirely.

**ARIA roles for modals:**
- `role="dialog"` — marks the container as a dialog. Required.
- `aria-modal="true"` — tells screen readers that content outside the dialog is inert. Required for screen readers that support it.
- `aria-labelledby="{heading-id}"` — associates the dialog's title. Required.
- `aria-describedby="{desc-id}"` — optionally associates descriptive text.

**aria-modal limitations:** Not all screen readers fully support `aria-modal`. Belt-and-suspenders approach: also apply `aria-hidden="true"` to all sibling elements outside the modal when it opens, and remove it on close.

**Focus sequence on open:**
- Move focus to the first focusable element inside the modal (usually the close button or the first input).
- For destructive dialogs (delete confirmations), consider defaulting focus to the Cancel button to prevent accidental confirmation.

**Escape key:** Must close the modal and return focus to the trigger element. This is a universal expectation baked into user mental models.

## How to Implement
1. **Apply correct ARIA attributes:**
   ```html
   <div role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-desc">
     <h2 id="modal-title">Confirm Deletion</h2>
     <p id="modal-desc">This action cannot be undone.</p>
     ...
   </div>
   ```
2. **Implement the focus trap.** On open:
   - Find all focusable elements inside the modal: `a[href], button, input, textarea, select, [tabindex="0"]`
   - On Tab keydown: if focus is on the last element, move to first; if Shift+Tab on first, move to last.
   - Popular libraries: `focus-trap` (npm), `@radix-ui/react-dialog`, `headlessui` — all handle this correctly.
3. **Set initial focus on open.** Use `requestAnimationFrame(() => firstFocusable.focus())` to ensure the DOM has rendered before focusing.
4. **Hide background from screen readers.** On modal open: `document.querySelectorAll('body > *:not(.modal)').forEach(el => el.setAttribute('aria-hidden', 'true'))`. On close: remove `aria-hidden`.
5. **Handle Escape key.** `document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); })`. Only when modal is open.
6. **Restore focus on close.** Store a reference to the trigger element before opening: `const trigger = document.activeElement`. On close: `trigger.focus()`.
7. **Scrollable modals.** The modal container should be scrollable if content overflows, not the background page. Apply `overflow-y: auto` to the modal container and `overflow: hidden` to the body.
8. **Stacked modals.** Avoid stacking modals. If necessary, maintain a focus trap stack — only the top-most modal accepts focus at any time.

## Sources
- W3C/WAI — ARIA Authoring Practices — Dialog (Modal) Pattern (https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- W3C/WAI — WCAG 2.1 SC 2.1.2 No Keyboard Trap (w3.org/WAI)
- WebAIM — Modal Focus Management (webaim.org)
- focus-trap library — GitHub (github.com/focus-trap/focus-trap)
