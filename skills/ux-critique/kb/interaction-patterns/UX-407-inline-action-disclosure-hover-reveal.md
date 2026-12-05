---
id: UX-407
title: Inline Action Disclosure (Hover Reveal)
category: Interaction Patterns
subcategory: Progressive Disclosure
tags: [affordance, progressive-disclosure, tables, simplicity]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Progressive disclosure reduces overwhelm in most feature-rich or configuration-heavy UIs"
---

# UX-407 — Inline Action Disclosure (Hover Reveal)

**Category:** Interaction Patterns · Progressive Disclosure
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Default (no hover):                Hover on row:
┌──────────────────────────────┐  ┌──────────────────────────────────┐
│  Acme Corp Invoice #1042     │  │  Acme Corp Invoice #1042  ✎ 📋 🗑│
│  Beta LLC Invoice #0891      │  │  Beta LLC Invoice #0891          │
│  Gamma Inc Invoice #0754     │  │  Gamma Inc Invoice #0754         │
└──────────────────────────────┘  └──────────────────────────────────┘
[1] Actions hidden until needed — clean default state
[2] Actions appear on hover — immediate access when needed
```

---

## Context

Dense data tables with per-row actions face a tension: showing all action buttons at all times clutters the table; hiding them entirely requires extra navigation. Hover reveal is a middle path that keeps the default view clean while providing instant access to actions on the focused row.

## What & Why

Hover reveal works because:
- Users work on one row at a time — having all rows show actions simultaneously is noise
- The hover state naturally signals "I'm focused on this row"
- Actions appear exactly when and where needed

Limitations:
- **Touch devices**: hover doesn't work. Use a swipe-to-reveal, long-press menu, or always-visible "⋮" button.
- **Discoverability**: first-time users may not discover hover actions. Consider a tooltip hint on first visit.
- **Accessibility**: keyboard-navigable alternatives must exist for all hover actions.

## How to Implement

1. **Reveal on row hover** — opacity 0 → 1 transition (150ms ease) for action buttons. Keep animations under 300ms and respect the prefers-reduced-motion media query.
2. **Right-align actions** — within the row, consistently. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
3. **Limit to 3–4 actions** — more should go in a "⋮" overflow menu. Validate this threshold with real usage data and adjust based on observed behavior.
4. **Always show ⋮ menu** — (not hover-dependent) as a keyboard/touch-accessible fallback. Document the rationale for the default so future designers understand the decision.
5. **Keep actions on the row** — even if the user moves their cursor to the action buttons. Make the primary action visually dominant with higher contrast and larger touch target (minimum 44x44px).
6. **Distinguish icon-only vs. labeled** — icon-only for space-constrained tables; labeled for low-density lists. Test labels with 5 representative users — if any misinterpret the meaning, revise.

## Sources

- Nielsen Norman Group — Contextual Actions in Tables (nngroup.com)
- Nielsen Norman Group — Hover Effects (nngroup.com)
