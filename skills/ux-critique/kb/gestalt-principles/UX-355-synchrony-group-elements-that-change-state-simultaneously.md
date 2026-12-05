---
id: UX-355
title: "Synchrony: Group Elements That Change State Simultaneously"
category: Gestalt Principles
subcategory: Secondary Principles
tags: [common-fate, feedback, animation, proximity, affordance]
practicality: 4
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Visual perception principle that applies to most layouts where grouping or hierarchy matters"
---

# UX-355 — Synchrony: Group Elements That Change State Simultaneously

**Category:** Gestalt Principles · Synchrony
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
SYNCHRONY — simultaneous state change creates perceptual grouping

TAB NAVIGATION:
  Before click:  [Tab 1*] [Tab 2] [Tab 3]
                 ─────────────────────────
                 [Content for Tab 1]

  Simultaneously:
  ┌ Tab indicator moves ─────────────────────────────────┐
  │ Tab 1 label returns to normal state                  │
  │ Tab 2 label becomes active state                     │
  │ Content area fades/slides to Tab 2 content           │
  └──────────────────────────────────────────────────────┘
  All these changes happen at the same time →
  perceived as ONE tab-switch action, not four separate events.

FORM VALIDATION:
  On blur from required empty field:
  [Field border turns red]  ←── simultaneously
  [Error icon appears]       ←── all part of one
  [Error message shows]      ←── validation event
  
  Staggered (wrong): border changes, then 200ms later icon, then message
  ← Three separate events. Confusing.
```

---

## Context

Synchrony is the temporal version of Common Fate — elements that change state at the same time are perceived as a group. While Common Fate applies to movement (things that move together are grouped), Synchrony applies to any state change (things that change together are grouped). This principle governs how interactive systems should communicate action responses.

---

## What & Why

When a user performs an action and multiple UI elements respond, those elements must respond simultaneously to be perceived as a unified system response. Sequential or staggered responses create the impression of multiple independent events rather than one coherent response.

Synchrony violations are common in:
1. **Form validation** — error border appears, then error message appears 100ms later
2. **Tab navigation** — content changes before tab indicator moves (or vice versa)
3. **Filter/sort interactions** — some items reorder while others haven't started
4. **Loading states** — some skeletons appear before others in an unrelated order

Each of these creates perceptual confusion about what triggered what.

---

## How to Implement

1. **Single state transition, all targets** — When a state change is triggered, batch all related UI updates into a single render cycle:
```js
// React: batch related state updates
import { unstable_batchedUpdates } from 'react-dom';

unstable_batchedUpdates(() => {
  setActiveTab(newTab);
  setContent(newContent);
  setTabIndicatorPosition(newPosition);
});
// All three update in the same render = synchronous
```

2. **CSS transitions share same duration** — All elements participating in a state change should use the same `transition-duration`. Different durations = staggered = broken Synchrony.

3. **Use a single class toggle when possible** — Adding one class to a parent element, then using CSS descendant selectors to style all children, guarantees synchrony:
```css
.tab-group.transitioning .tab-label { opacity: 0.5; }
.tab-group.transitioning .tab-content { opacity: 0; }
/* Both trigger from the same class change */
```

4. **Error state synchrony** — Apply border, icon, and message in the same DOM update. Avoid adding error message in a `setTimeout` callback.

5. **Animation sequencing** — When sequencing is genuinely necessary for narrative clarity (e.g., guided onboarding), use it intentionally, not as a performance artifact.

---

## Sources

- Max Wertheimer — Gestalt temporal grouping (Synchrony)
- Nielsen Norman Group — "Animation in UX" (nngroup.com)
- Material Design Motion guidelines — m3.material.io
