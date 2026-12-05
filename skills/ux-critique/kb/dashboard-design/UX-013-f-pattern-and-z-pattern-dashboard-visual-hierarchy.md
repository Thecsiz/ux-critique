---
id: UX-013
title: F-Pattern and Z-Pattern Dashboard Visual Hierarchy
category: Dashboard Design
subcategory: Layout & Strategy
tags: [scanning, layout]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Dashboard layout strategy applies to most analytics and reporting product surfaces"
related:
  - id: UX-481
    type: deepens
  - id: UX-501
    type: deepens
  - id: UX-008
    type: complements
---

# UX-013 — F-Pattern and Z-Pattern Dashboard Visual Hierarchy

**Category:** Dashboard Design · Layout
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
╔══════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                  ║
║  Z-PATTERN EYE MOVEMENT ON DASHBOARDS:                                                          ║
║                                                                                                  ║
║  ①─────────────────────────────────────────────────────────②                                   ║
║  │ PRIMARY KPIs (top-left)               SECONDARY KPIs / CTA (top-right) │                    ║
║  │ Revenue $1.28M ↑8%  Users 48K ↓2%    [Export ↓]  [Date Range ▼]       │                    ║
║  │                                    ↘ diagonal scan                      │                    ║
║  │ ┌────────────────────────┐            ┌──────────────────────────┐      │                    ║
║  │ │ Main Chart / Content   │            │ Supporting Context        │      │                    ║
║  │ │ (most viewport)        │            │                          │      │                    ║
║  │ └────────────────────────┘            └──────────────────────────┘      │                    ║
║  ③────────────────────────────────────────────────────────④                                    ║
║  │ CONTEXT / NAVIGATION (bottom-left)    SECONDARY ACTIONS (bottom-right)  │                    ║
║  │ Breadcrumb / Filters                  [Settings]  [Help]  [Feedback]    │                    ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════╝

[1] ①→② Top horizontal — first scan; primary KPIs left, secondary right
[2] ②→③ Diagonal — eye drops to bottom-left naturally
[3] ③→④ Bottom horizontal — context and secondary actions
[4] Hotspots ① and ② — highest probability of being seen; place most critical content here
```

---

## Context

Designing the top-level layout of information-dense dashboards with mixed content types. Applies when deciding where to position KPIs, charts, tables, navigation elements, and CTAs.

## What & Why

Eye-tracking studies show users scan text-heavy pages in an F-pattern and image/data-heavy pages in a Z-pattern. Dashboards primarily follow Z-pattern scanning: top-left → top-right → diagonal → bottom-left → bottom-right. Placing KPIs and primary CTAs in these hotspots maximizes the probability they're seen in the first scan.

The practical implication: not all screen real estate is equal. Top-left and top-right zones have 3–5× more visual attention than bottom zones. Content placed in bottom-right corners has a high probability of being missed entirely on first-pass scans.

## How to Implement

1. Place the single most critical metric or status at the top-left — this is the first point the eye lands; use it for the most important signal.
2. Place secondary summary info or key action at the top-right — still in the primary scan zone, but secondary to top-left.
3. Use the bottom-left for supporting context or navigation — this zone gets attention during longer sessions, not quick checks.
4. Reserve bottom-right for secondary actions (export, settings) — these are "found when needed" not "seen immediately."
5. Test placement by covering each quadrant and asking: "Is the dashboard still usable?" — if removing a quadrant breaks core function, that quadrant has too many load-bearing elements.

## Sources

- Nielsen Norman Group — F-Pattern Scanning (nngroup.com)
- Nielsen Norman Group — Z-Pattern Layout (nngroup.com)

---

## See Also

- [[UX-481-f-pattern-scanning-design-for-the-left-edge-and-first-lines|UX-481 — F-Pattern Scanning: Design for the Left Edge (Reading Psychology)]]
- [[UX-501-z-pattern-layout-guide-attention-on-low-text-pages|UX-501 — Z-Pattern Layout: Guide Attention on Low-Text Pages (Reading Psychology)]]
- [[UX-429-design-for-scanning-leverage-f-pattern-and-layer-cake|UX-429 — Design for Scanning: F-Pattern and Layer-Cake (Layout & Visual Hierarchy)]]
