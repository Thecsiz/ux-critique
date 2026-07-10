---
id: UX-206
title: Resizable Split-Pane Layout
category: Desktop-Specific Patterns
subcategory: Layout & Architecture
tags: [desktop, layout, customization]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Desktop convention that most productivity and professional-tool UIs should implement"
related:
  - id: UX-203
    type: complements
---

# UX-206 — Resizable Split-Pane Layout

**Category:** Desktop-Specific Patterns · Layout & Architecture
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
RESIZABLE SPLIT PANE
┌─────────────────┊━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┐
│                 ┊                                   │
│  Left Panel     ┊  Right Panel / Main Content       │
│                 ┊                                   │
│  [list items]   ┊  [detail content]                 │
│                 ┊                                   │
│                ↔┊← drag handle (6px wide, centered) │
└─────────────────┊━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┘

DRAG HANDLE STATES:
  Default:   subtle separator line
  Hover:     highlight + resize cursor (↔)
  Dragging:  active highlight, panels resize in real-time
  Min/Max:   snap to collapse (icon-only mode) or max width
```

---

## Context
Desktop applications with two or more resizable panes — master-detail layouts, file browsers, code editors, design tools. Users have different content density preferences and workflow needs; fixed panel widths impose unnecessary constraints.

## What & Why
Different users need different panel proportions based on their work. A user focused on reviewing items needs a wider master list. A user doing deep editing needs a wider detail panel. Fixed-width panels serve only the statistical average — everyone else makes do.

Resizable panes acknowledge that screen real estate is a finite and valuable resource, and that users are the best judges of how to allocate it for their specific workflow at any given moment.

The implementation must be precise: the drag handle must be large enough to target comfortably (minimum 4px visual, 8px interaction zone) while not consuming significant visual space. The cursor must change to a horizontal resize indicator (`col-resize`) on hover. Panels must resize in real-time during the drag — preview-and-confirm patterns are not used for layout resizing.

Snapping behaviors improve usability: panels snap to minimum widths (preventing collapse to unusable size) and to common proportions (50/50, 30/70, etc.). Double-clicking the drag handle resets to default proportions.

Persistence is essential: the user's preferred panel widths must be saved and restored across sessions. A user who adjusts the panel split every single session has a failed experience — their adjustment is the new default.

## How to Implement
1. **Render a 6px-wide drag** — handle between panes; increase hit area to 12px via `::after` pseudo-element. Show a cursor change (grab or resize handle) on hover to signal the affordance, and provide a keyboard alternative for accessibility.
2. **Change cursor to `col-resize`** — on handle hover. Show a cursor change (grab or resize handle) on hover to signal the affordance, and provide a keyboard alternative for accessibility.
3. **Implement real-time resize** — update pane widths on `mousemove` during drag. Show a cursor change (grab or resize handle) on hover to signal the affordance, and provide a keyboard alternative for accessibility.
4. **Enforce minimum widths** — left pane ≥180px, right pane ≥300px (adjust per content). Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.
5. **Add snap points at** — 25%, 33%, 50%, 67%, 75% of container width. Apply this consistently across all similar interfaces in the application to build predictable user expectations.
6. **Double-click handle → reset** — to default proportions (animate to target width). Base defaults on analytics of the most common user selections, not team assumptions or edge cases.
7. **Persist widths in localStorage** — or user preferences API — restore on next load. Store per user account so configurations survive across sessions, devices, and browser clears.

## Sources
- Apple Human Interface Guidelines: Split Views — developer.apple.com/design/human-interface-guidelines/split-views
- Microsoft Fluent Design: Split View — fluent2.microsoft.design
- Nielsen Norman Group: Interaction Design Patterns — nngroup.com
