---
id: UX-204
title: Panel Docking and Undocking
category: Desktop-Specific Patterns
subcategory: Layout & Architecture
tags: [desktop, customization]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Desktop pattern relevant for power-user or professional-grade applications"
---

# UX-204 — Panel Docking and Undocking

**Category:** Desktop-Specific Patterns · Layout & Architecture
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
DOCKED (default)                   UNDOCKED (floating)
┌──────┬──────────────────┐        ┌──────────────────────┐
│Panel │   Main Canvas    │        │   Main Canvas        │
│      │                  │        │  (full width)        │
│ [⤢]  │                  │        │                      │
│ dock │                  │   →    │  ╔════════════╗      │
│ icon │                  │        │  ║  Panel     ║      │
│      │                  │        │  ║ [⤡] dock   ║      │
└──────┴──────────────────┘        │  ╚════════════╝      │
                                   └──────────────────────┘
[1] undock button top-right of panel header
[2] floating panel is draggable, retains last position
```

---

## Context
Feature-rich desktop applications with multiple panels (tool palettes, property panels, asset libraries, timeline panels) — design tools, video editors, IDEs, 3D modeling applications.

## What & Why
Power users with multiple monitors want fine-grained control over where panels live. A designer might want their color palette on a second monitor while keeping the canvas maximized on the primary display. A developer might want a floating terminal panel positioned alongside their code.

Panel docking/undocking is a power user feature found in professional applications: Adobe products, VS Code, Figma (limited), DaVinci Resolve, and Blender. It enables workspace configurations tailored to individual workflows and hardware setups.

The interaction model: each panel has a small "undock" icon in its header (or a drag handle). Clicking it releases the panel as a floating window. The panel retains its content and functionality. A "dock" button returns it to its previous position.

This is a moderate-practicality pattern — it adds significant implementation complexity (floating window management, multi-monitor positioning, state persistence) and is only valuable for applications where:
1. Users spend 4+ hours daily in the tool
2. Multiple panels are used simultaneously
3. A significant portion of users have secondary monitors

For most enterprise web applications, overlay and inline modes (UX-203) are sufficient. Docking is appropriate for professional creative or developer tools.

## How to Implement
1. **Add undock affordance** — small [⤢] icon in panel header — visible on hover or always visible. Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.
2. **Undocked panel** — browser window or app window containing only the panel content. Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.
3. **Persist position** — remember undocked panel's position and size in user preferences. Store per user account so configurations survive across sessions, devices, and browser clears.
4. **Re-dock affordance** — drag panel back to docking zone, or click [⤡] dock icon. Show a cursor change (grab or resize handle) on hover to signal the affordance, and provide a keyboard alternative for accessibility.
5. **Multi-monitor awareness** — allow panels to be positioned on any connected display. Remember panel state (open/closed, width, position) per user across sessions to respect individual workspace preferences.
6. **State persistence** — panel content and scroll position preserved when undocking/redocking. Store per user account so configurations survive across sessions, devices, and browser clears.

## Sources
- Adobe Creative Cloud: Panel management patterns (photoshop.adobe.com)
- Microsoft Visual Studio: Dockable tool windows documentation
- Apple Human Interface Guidelines: Window management — developer.apple.com/design/human-interface-guidelines/windows
