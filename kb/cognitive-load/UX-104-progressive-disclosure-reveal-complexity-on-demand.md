---
id: UX-104
title: "Progressive Disclosure: Reveal Complexity on Demand"
category: Cognitive Load
subcategory: Processing Load
tags: [progressive-disclosure, information-architecture, cognitive-load, simplicity, configuration]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Working memory limits are universal — reducing processing load improves all task flows"
related:
  - id: UX-387
    type: complements
---

# UX-104 — Progressive Disclosure: Reveal Complexity on Demand

**Category:** Cognitive Load · Processing
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ ALL OPTIONS VISIBLE — high load       ✓ PROGRESSIVE DISCLOSURE — low load
┌───────────────────────────────────┐  ┌───────────────────────────────────┐
│ Send email                        │  │ Send email                        │
│                                   │  │                                   │
│ To: [___________]                 │  │ To: [___________]                 │
│ Subject: [___________]            │  │ Subject: [___________]            │
│ From name: [___________]          │  │ Message: [___________]            │
│ From email: [___________]         │  │                                   │
│ Reply-to: [___________]           │  │ + More options [1]                │
│ CC: [___________]                 │  │                                   │
│ BCC: [___________]                │  │   ↓ expands to show:              │
│ Priority: [high/normal/low]       │  │   CC, BCC, Reply-to, Priority,    │
│ Read receipt: [checkbox]          │  │   Read receipt, custom headers    │
│ Custom headers: [___________]     │  │                                   │
│ Message: [___________]            │  │ [Send]                            │
└───────────────────────────────────┘  └───────────────────────────────────┘
All fields visible — 80% are           Core fields by default; advanced
rarely used by most users              revealed on demand

[1] "More options" — explicit trigger to reveal advanced controls
```

---

## Context
Apply universally: settings panels, forms, configuration interfaces, navigation menus, and any interface with a range of use cases from simple to complex. Progressive disclosure is the most widely applicable cognitive load management technique in UX design.

## What & Why
**Progressive disclosure** (Nielsen, 2006): An interaction design pattern that sequences information and actions so users receive only what they need for their current task, with additional complexity available on demand.

**The cognitive load mechanism:** Showing all possible options, settings, and information simultaneously imposes cognitive cost on every user, including those who never need most of the options. Progressive disclosure removes this cost for the majority while preserving full capability for users who need it.

**The 80/20 application:** 80% of users need only 20% of the features most of the time. If those 20% of features are shown by default (the primary interface) and the remaining 80% are accessible via progressive disclosure (advanced sections, dropdowns, secondary navigation), the cognitive load for 80% of interactions is dramatically reduced.

**Progressive disclosure levels:**
1. **Primary layer:** Core features used by most users for most tasks
2. **Secondary layer:** Less-used features, accessible via explicit expansion or navigation
3. **Advanced/tertiary layer:** Expert configurations, edge cases, power features

**Examples:**
- Gmail's "More options" in compose
- Figma's basic tools visible; advanced settings in the right panel on selection
- Settings pages with "Basic" and "Advanced" sections
- Form fields with "Add optional fields" disclosure
- Navigation with common items visible and "More" item revealing the rest

**The disclosure trigger matters:** "More options," "Advanced settings," and "+ Add fields" are all explicit disclosure triggers. Users who don't need additional options never encounter them; users who do need them can find them.

## How to Implement
1. **Identify your 80% use case.** What do most users need in a typical session? This defines the primary layer. Everything else is a candidate for progressive disclosure.
2. **Clear disclosure triggers.** Use "More options," "Advanced settings," "+ Show more," or "⌄ Expand" — explicit, findable triggers that signal additional content is available.
3. **Accordion patterns for settings.** Group advanced settings into collapsible sections. Default: collapsed. Power users expand what they need.
4. **Contextual disclosure.** Reveal additional options only when they're relevant to the current context. Don't show font weight options until text is selected in a design tool. Don't show conditional logic options until a conditional action type is selected.
5. **Persistent disclosure state.** Remember expanded/collapsed state per user session. If a user expanded advanced options, they probably want them next time too.
6. **Search as progressive disclosure.** Universal search allows users to find any feature without navigating the full hierarchy — an alternative to progressive disclosure for expert/power users.
7. **Mobile: stronger disclosure needed.** Mobile interfaces have less space, making progressive disclosure even more critical. Primary actions above the fold; secondary actions behind menus, drawers, or "More" buttons.
8. **Don't hide essential information.** Progressive disclosure is for optional/advanced content. Required information, critical warnings, and primary navigation should never be behind a progressive disclosure gate.

## Sources
- Nielsen, J. — Progressive Disclosure (nngroup.com, 2006)
- Nielsen Norman Group — Designing Complex Applications (nngroup.com)
- Don Norman — The Design of Everyday Things (2013)
- Apple Human Interface Guidelines — Progressive Disclosure (developer.apple.com/design)

---

## See Also

- [[UX-492-progressive-disclosure-show-complexity-gradually|UX-492 — Progressive Disclosure: Show Complexity Gradually (Reading Psychology)]]
- [[UX-417-progressive-disclosure-show-core-features-first-defer|UX-417 — Progressive Disclosure: Show Core Features First (Interaction Patterns)]]
- [[UX-387-progressive-disclosure-for-complex-feature-sets|UX-387 — Progressive Disclosure for Complex Feature Sets (Information Architecture)]]
- [[UX-347-pragnanz-in-progressive-disclosure|UX-347 — Prägnanz in Progressive Disclosure (Gestalt Principles)]]
