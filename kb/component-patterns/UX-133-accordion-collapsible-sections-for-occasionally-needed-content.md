---
id: UX-133
title: Accordion — Collapsible Sections for Occasionally Needed Content
category: Component Patterns
subcategory: Disclosure & Help
tags: [progressive-disclosure, navigation, density]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Disclosure patterns help manage complexity in any feature-rich product interface"
---

# UX-133 — Accordion — Collapsible Sections for Occasionally Needed Content

**Category:** Component Patterns · Disclosure & Navigation
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
✓ Accordion — collapsed state (default)
┌──────────────────────────────────────────────────────────────┐
│  FAQ                                                         │
│  ─────────────────────────────────────────────────────────  │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ What payment methods do you accept?              [+] │  │[1]
│  └────────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ How do I cancel my subscription?                 [−] │  │[2]
│  │ ─────────────────────────────────────────────────────  │  │
│  │ You can cancel anytime from Settings > Billing.       │  │
│  │ Your access continues until the period end date.      │  │
│  └────────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ Is there a free trial?                           [+] │  │
│  └────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
[1] Collapsed item: header + expand icon visible — content hidden
[2] Expanded item: header + collapse icon + content visible
```

---

## Context
Use for FAQ sections, settings panels, sidebar navigation with subsections, onboarding checklists, and any list of content groups where most items are "occasionally needed" — relevant to some users some of the time, but not to all users all of the time. Best for 3-10 sections of moderate content depth.

## What & Why
Accordions implement progressive disclosure: revealing information only when users signal readiness for it. This keeps pages scannable while providing full depth on demand.

The core trade-off is information visibility vs. page length. Accordions are appropriate when:
1. Content is long enough to cause problematic scroll depth if fully expanded
2. Users have a clear target (they're looking for specific information, not reading linearly)
3. Section headings are self-explanatory enough to enable confident expand/collapse decisions

Nielsen Norman Group research shows accordions work well for FAQ, settings, and navigation but poorly for content that users need to read sequentially or compare across sections. If users need to see two sections simultaneously to make a decision, an accordion prevents that.

**Allow multiple open simultaneously** for settings-type content where users may need to reference multiple sections. **Single-open (exclusive)** mode is appropriate for FAQ/navigation where seeing one answer at a time is sufficient and parallel comparison is unlikely.

The expand/collapse icon must clearly indicate state. Industry standard: "+" for collapsed, "−" or "×" for expanded, or a chevron (▸/▾) that rotates 90°. Avoid ambiguous icons.

## How to Implement
1. **Use accordion only for occasionally-needed content.** If most users need most sections, show content expanded by default. Accordion adds interaction cost.
2. **Write headers that enable confident navigation.** Users decide whether to expand based on the header alone. Vague headers ("More information") fail; specific headers ("Cancellation policy") succeed.
3. **Default to collapsed for FAQ and settings.** Default to first-item-open for navigation accordions where the active section should be visible.
4. **Animate expand/collapse.** A smooth height transition (150-200ms) communicates that content is appearing/disappearing, not reloading. Instant show/hide feels broken.
5. **Maintain scroll position on expand.** Expanding an item should not cause the page to jump. The expanded content should push subsequent items down in place.
6. **Provide keyboard support.** Enter/Space to toggle; arrow keys to navigate between headers. Required for accessibility (WCAG 2.1 AA).
7. **Don't nest accordions.** Accordions within accordions create disorienting depth. Use tabs or a dedicated detail page instead.

## Sources
- Nielsen Norman Group — "Accordions on Desktop Web Pages" (nngroup.com)
- Nielsen Norman Group — "Progressive Disclosure" (nngroup.com)
- Google Material Design — "Lists" (m3.material.io/components/lists)
- Apple Human Interface Guidelines — "Disclosure Controls" (developer.apple.com/design)
- W3C WAI — "Accordion Pattern" (w3.org/WAI/ARIA/apg/patterns/accordion)
