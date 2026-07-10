---
id: UX-324
title: "Figure-Ground with Modal Overlays and Drawers"
category: Gestalt Principles
subcategory: Figure-Ground
tags: [figure-ground, modal, focus-management]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Figure-ground separation underlies all modal, overlay, and layered UI compositions"
---

# UX-324 — Figure-Ground with Modal Overlays and Drawers

**Category:** Gestalt Principles · Figure-Ground
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
MODAL — Figure elevated above dimmed ground

┌────────────────────────────────────────┐
│▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒│ ← Dimmed overlay
│▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒│   (ground recedes)
│▒▒▒  ┌─────────────────────────┐  ▒▒▒│
│▒▒▒  │  Modal Dialog           │  ▒▒▒│  ← Modal = FIGURE
│▒▒▒  │  Content inside...      │  ▒▒▒│    (elevated, white,
│▒▒▒  │  [Cancel] [Confirm]     │  ▒▒▒│     high contrast)
│▒▒▒  └─────────────────────────┘  ▒▒▒│
│▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒│
└────────────────────────────────────────┘

❌ FAILED modal (no overlay):
┌────────────────────────────────────────┐
│  Page content    Modal content         │
│  continues here  here continues        │  ← No Figure-Ground
│  [link] [link]   [Cancel] [Confirm]    │    separation. User
│  More content    More modal            │    confused which is
└────────────────────────────────────────┘    interactive.
```

---

## Context

Modals and drawers are the canonical Figure-Ground application in digital UI. The background page becomes ground (receding, dimmed, non-interactive); the modal becomes figure (prominent, bright, interactive). This is achieved through a semi-transparent overlay that dims the background while the modal floats above.

The principle also applies to drawers, bottom sheets, tooltips, and any elevated surface.

---

## What & Why

Without the overlay, modals appear to float in the page content — creating ambiguity about what's interactive. The overlay serves three functions:

1. **Establishes Figure-Ground** — dimmed ground vs. bright figure
2. **Focus management** — communicates that only the modal is interactive
3. **Context preservation** — users can see the page beneath, maintaining spatial context while focusing on the modal task

Overlay opacity is a UX decision:
- Too light (< 30%): Figure-Ground not established, background competes
- Standard (40–60%): Clear separation, context visible
- Too dark (> 70%): Background lost entirely, context broken, disorienting

---

## How to Implement

1. **Standard overlay:**
```css
.modal-backdrop {
  position: fixed; inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 100;
}
.modal-dialog {
  position: fixed;
  z-index: 101; /* above backdrop */
  background: white;
  border-radius: 8px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
}
```

2. **Focus trap** — When modal opens, keyboard focus must be confined to modal content. Tab key should cycle only within the modal. This is the accessibility implementation of Figure-Ground.

3. **Dismiss on backdrop click** — Allow users to close the modal by clicking the overlay/background. This reinforces the ground status of the page beneath.

4. **Drawer vs. modal** — Drawers (side panels) use the same overlay principle but slide in from an edge. They're better for secondary tasks that require reference to the page content.

5. **Animation** — Modal should animate in (scale up, fade in) from its final position — not from a corner. The background should dim simultaneously (Common Fate: UX-311).

---

## Sources

- Nielsen Norman Group — "Modal & Nonmodal Dialogs" (nngroup.com)
- WCAG 2.1 SC 2.4.3 — Focus Order; SC 2.1.2 — No Keyboard Trap (w3.org/WAI)
- WAI-ARIA Authoring Practices — Dialog (Modal) pattern
