---
id: UX-347
title: "Prägnanz in Progressive Disclosure"
category: Gestalt Principles
subcategory: Closure & Symmetry
tags: [pragnanz, progressive-disclosure, cognitive-load, affordance, information-architecture]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Perceptual law that governs how every user groups and interprets visual elements on screen"
---

# UX-347 — Prägnanz in Progressive Disclosure

**Category:** Gestalt Principles · Prägnanz
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
WITHOUT PROGRESSIVE DISCLOSURE — complexity upfront

  Settings Page:
  ┌─────────────────────────────────────┐
  │ Notification frequency: [dropdown]  │
  │ Email format: [radio]               │
  │ Timezone: [dropdown]                │
  │ Language: [dropdown]                │  ← 12 settings all visible
  │ Auto-save interval: [slider]        │    simultaneously
  │ Default view: [radio]               │    Most users need 1-2
  │ Theme: [color picker]               │    Brain must sort signal
  │ Font size: [slider]                 │    from noise
  │ ... 4 more settings ...             │
  └─────────────────────────────────────┘

WITH PROGRESSIVE DISCLOSURE — simplest first

  Settings Page:
  ┌─────────────────────────────────────┐
  │ Notifications          [toggle] ON  │
  │ Theme                  [Light ▼]    │  ← 3 most common settings
  │ Language               [English ▼]  │    visible by default
  │                                     │
  │ Advanced Settings  [→ Show more]    │  ← More available on demand
  └─────────────────────────────────────┘
```

---

## Context

Progressive disclosure is the UX pattern of presenting only the most relevant information initially, with additional detail available on demand. This is a direct application of the Law of Prägnanz: the UI presents the simplest possible interpretation first (the minimum information for the most common task), then allows users to request additional complexity.

It is among the most powerful cognitive load reduction techniques available to UX designers.

---

## What & Why

Progressive disclosure leverages two cognitive science principles:
1. **Prägnanz** — users prefer and process the simplest interpretation fastest
2. **Hick's Law** — decision time increases logarithmically with the number of options

By showing fewer options initially, the UI is faster to process and easier to act on. Advanced options don't disappear — they move to secondary surfaces accessible on demand. Users who need them know to look; users who don't aren't burdened.

Progressive disclosure applies to:
- Settings pages (basic vs. advanced)
- Forms (required fields vs. optional details)
- Dashboards (summary vs. drill-down)
- Navigation (primary vs. secondary pages)
- Tooltips and help text (visible vs. hover)

---

## How to Implement

1. **Identify the 80% case** — What options/settings/fields do 80% of users interact with? Show those. Everything else is progressive.

2. **Disclosure trigger patterns:**
   - `[Show advanced settings]` link
   - `[+]` or `[∨]` expand toggle
   - Secondary tab ("Advanced", "Expert mode")
   - Contextual expansion (field appears when prerequisite is met)

3. **Remember state** — If a user expands advanced settings, remember that across sessions. They've signaled they need these options.

4. **Don't hide critical errors** — Progressive disclosure should never hide information the user must see to complete their primary task. Errors, validation messages, and required fields are always visible.

5. **Design the collapsed and expanded states** — Both must work independently. The collapsed state is not a draft — it must be usable as the complete experience for most users.

---

## Sources

- Nielsen Norman Group — "Progressive Disclosure" (nngroup.com)
- Don Norman — The Design of Everyday Things (complexity and simplicity)
- Max Wertheimer — Law of Prägnanz
- Hick, W.E. — "On the Rate of Gain of Information" (1952)

---

## See Also

- [[UX-104-progressive-disclosure-reveal-complexity-on-demand|UX-104 — Progressive Disclosure: Reveal Complexity on Demand (Cognitive Load)]]
- [[UX-492-progressive-disclosure-show-complexity-gradually|UX-492 — Progressive Disclosure: Show Complexity Gradually (Reading Psychology)]]
- [[UX-417-progressive-disclosure-show-core-features-first-defer|UX-417 — Progressive Disclosure: Show Core Features First (Interaction Patterns)]]
- [[UX-387-progressive-disclosure-for-complex-feature-sets|UX-387 — Progressive Disclosure for Complex Feature Sets (Information Architecture)]]
