---
id: UX-231
title: Mobile-Aware Layouts for Field Workers
category: Enterprise & B2B Patterns
subcategory: Design Philosophy
tags: [mobile, responsive, enterprise, performance]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "B2B pattern relevant for products with complex organizational or compliance requirements"
---

# UX-231 — Mobile-Aware Layouts for Field Workers

**Category:** Enterprise & B2B Patterns · Mobile & Cross-Device
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
FIELD WORKER MOBILE VIEW (optimized for one-handed use)
┌─────────────────────────────┐
│ ← My Work Orders    [🔔][+] │ ← header: minimal, actions top-right
├─────────────────────────────┤
│ ┌─────────────────────────┐ │
│ │ WO-1847 • HIGH PRIORITY │ │
│ │ Replace HVAC filter     │ │
│ │ 📍 Building A, Floor 3  │ │
│ │ ⏱ Est: 30 min           │ │
│ │ [Start →]               │ │ ← primary action: full-width button
│ └─────────────────────────┘ │
│ ┌─────────────────────────┐ │
│ │ WO-1848 • Normal        │ │
│ │ Inspect fire suppressor │ │
│ └─────────────────────────┘ │
├─────────────────────────────┤
│ [📋 Orders] [✓ Done] [👤]  │ ← tab bar at bottom for thumb reach
└─────────────────────────────┘
```

---

## Context
Enterprise applications used by field workers, warehouse staff, service technicians, inspectors, or anyone who uses the product primarily on mobile while physically on-site — not at a desk.

## What & Why
Field workers have fundamentally different UX needs than desk workers:
- **One-handed use**: holding a device while also carrying equipment, wearing gloves, or moving
- **Outdoor environments**: direct sunlight, glare, sometimes rain
- **Intermittent connectivity**: basements, rural areas, large buildings often have poor signal
- **Task-focused**: they need to complete a specific task quickly, not explore the product

Standard responsive design (shrinking a desktop layout) fails field workers because:
- Text is too small and touch targets too tight for gloved hands or outdoor use
- Critical workflows require too many taps
- No offline support means the app is useless in dead zones
- Desktop-optimized information architecture requires too much navigation

Field worker UX requires intentional mobile-first design for that specific workflow:
- Minimum 48px touch targets (larger for gloved use)
- High-contrast visuals for outdoor readability
- The most critical task (start work order, capture inspection result) is the first action on the screen
- Offline-capable: cache the day's work orders, queue actions when offline, sync when connected
- Camera integration: photo capture for documentation is often core to the workflow

## How to Implement
1. Define the field worker's top 3 tasks — design the mobile UI around these, not the full feature set
2. Increase touch target sizes: minimum 48px, prefer 56px for primary actions
3. Primary action: full-width button at bottom of card (thumb reach zone)
4. Navigation: tab bar at the bottom (not hamburger at top)
5. Implement service worker + IndexedDB for offline support: sync work orders at session start, queue updates when offline
6. High contrast mode: ensure all text passes WCAG AA outdoors (7:1 contrast preferred)
7. Reduce typing: use dropdowns, checkboxes, and photo capture over text input where possible

## Sources
- Nielsen Norman Group: Mobile UX for Enterprise — nngroup.com/articles/mobile-ux
- Apple Human Interface Guidelines: iOS design — developer.apple.com/design/human-interface-guidelines
- Google Material Design: Mobile patterns — m3.material.io
