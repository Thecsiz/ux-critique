---
id: UX-327
title: "Gestalt Combination: Figure-Ground + Continuation for Contextual Sidebars"
category: Gestalt Principles
subcategory: Figure-Ground
tags: [figure-ground, continuity, desktop, design-thinking, layout]
practicality: 4
wireframe: true
implementation_type: mixed
verifiability: mixed
practicality_reason: "Visual perception principle that applies to most layouts where grouping or hierarchy matters"
related:
  - id: UX-331
    type: deepens
---

# UX-327 — Gestalt Combination: Figure-Ground + Continuation for Contextual Sidebars

**Category:** Gestalt Principles · Figure-Ground
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
SIDEBAR — Figure-Ground + Continuation working together

┌──────────────────────────────────────────────────┐
│  ┌─────────────┐  │  ┌───────────────────────┐   │
│  │             │  │  │ Context: Article Info  │   │
│  │  Main       │  │  │ ─────────────────────  │   │
│  │  Content    │  │  │ • Author: Jane Smith   │   │
│  │  Article    │  │  │ • Published: Jan 15    │   │
│  │  text       │  │  │ • Tags: Design, UX     │   │
│  │  continues  │  │  │                        │   │
│  │  here...    │  │  │ Related Articles       │   │
│  │             │  │  │ • Link 1               │   │
│  └─────────────┘  │  │ • Link 2               │   │
│                   │  └───────────────────────┘   │
└──────────────────────────────────────────────────┘
                    ↑
        Vertical divider = Figure-Ground separation
        Sidebar = distinct figure from main content ground

CONTINUATION in sidebar:
  The divider line runs full height → eye follows it vertically
  → implies sidebar content tracks with main content scroll
```

---

## Context

Contextual sidebars use two Gestalt principles in combination. Figure-Ground separates the sidebar from the main content (usually via background color, border, or shadow). Continuation is applied through vertical alignment — the sidebar tracks the vertical path of the main content, implying that its content is contextually related to the user's position in the main document.

This combination is common in documentation, long-form content, dashboards, and code editors.

---

## What & Why

A sidebar without Figure-Ground separation bleeds into the main content — users can't tell where one ends and the other begins. A sidebar without Continuation feels like a disconnected widget rather than contextual support.

Together:
- **Figure-Ground** establishes: "this is a separate but related surface"
- **Continuation** establishes: "this surface tracks with your position in the main content"

The sidebar's vertical extent and alignment with the main content column creates implied continuation — the sidebar "follows" the main content's vertical path.

---

## How to Implement

1. **Figure-Ground separation:**
   - Left-border on sidebar: `border-left: 1px solid var(--border-color)`
   - Background tint: slightly different background from main content area
   - Shadow: subtle left-edge shadow on main content to separate it from sidebar

2. **Sticky positioning for Continuation:**
```css
.sidebar {
  position: sticky;
  top: 24px; /* tracks with scroll */
  max-height: calc(100vh - 48px);
  overflow-y: auto;
}
```

3. **Contextual content must actually be contextual** — If the sidebar content doesn't change based on position in the main content, the Continuation promise is broken. Stick static content in a footer.

4. **Width ratio** — Main content should be 65–75% of the layout. Sidebar should be 25–35%. Sidebar wider than content inverts the figure-ground relationship.

5. **Mobile** — Sidebars collapse to inline sections or a separate "Details" tab on mobile. Never show a full sidebar on a small screen; it competes with main content.

---

## Sources

- Max Wertheimer — Gestalt proximity and continuation
- Nielsen Norman Group — "Contextual Sidebars" (nngroup.com)
- Don Norman — The Design of Everyday Things (layering and context)
