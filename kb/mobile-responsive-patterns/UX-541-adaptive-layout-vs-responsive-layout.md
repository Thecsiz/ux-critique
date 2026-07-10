---
id: UX-541
title: "Adaptive Layout vs Responsive Layout"
category: Mobile & Responsive Patterns
subcategory: Layout Adaptation
tags: [responsive, layout, mobile, desktop]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Knowing when to adapt vs. respond prevents the common trap of desktop UIs that merely shrink on mobile"
---

# UX-541 — Adaptive Layout vs Responsive Layout

**Category:** Mobile & Responsive Patterns · Layout Adaptation
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Responsive: same structure, fluid reflow
┌──────────────────────────┐     ┌─────────────────┐     ┌───────────┐
│ ┌──────┐┌──────┐┌──────┐│     │ ┌──────┐┌──────┐│     │ ┌───────┐ │
│ │ Card ││ Card ││ Card ││     │ │ Card ││ Card ││     │ │ Card  │ │
│ └──────┘└──────┘└──────┘│     │ └──────┘└──────┘│     │ └───────┘ │
│                          │     │ ┌──────┐        │     │ ┌───────┐ │
│                          │     │ │ Card │        │     │ │ Card  │ │
│                          │     │ └──────┘        │     │ └───────┘ │
└──────────────────────────┘     └─────────────────┘     └───────────┘
  Desktop                          Tablet                  Mobile
  Same cards, different columns — structure unchanged

Adaptive: fundamentally different UI per context
┌──────────────────────────┐     ┌───────────┐
│ ┌─────────────┐ ┌──────┐ │     │ ┌───────┐ │
│ │             │ │ List │ │     │ │ Map   │ │
│ │    Map      │ │ ---- │ │     │ │ (full)│ │
│ │             │ │ ---- │ │     │ └───────┘ │
│ │             │ │ ---- │ │     │ ── ▲ ──  │ ← Drag to reveal list
│ └─────────────┘ └──────┘ │     │ ┌───────┐ │
│                           │     │ │ List  │ │
│                           │     │ │ ----  │ │
└───────────────────────────┘     │ └───────┘ │
  Desktop: side-by-side           └───────────┘
                                    Mobile: stacked with
                                    sheet overlay
```

---

## Context

Responsive design, as coined by Ethan Marcotte in 2010, means the same HTML structure fluidly adjusts to any viewport using CSS media queries, flexible grids, and fluid images. This works brilliantly for content sites, blogs, and simple layouts where the same information hierarchy applies at every screen size.

But for complex applications — map interfaces, dashboard tools, data-heavy enterprise UIs — responsive reflow alone produces a poor mobile experience. A dashboard with six chart widgets can't just stack vertically on a phone; users would scroll forever and lose the overview that makes a dashboard useful. A map + list view can't just put the list below the map because on a 667px screen, neither gets enough room.

Adaptive design solves this by serving fundamentally different layouts (sometimes even different components) for different device classes. The mobile version of a map app uses a bottom sheet overlay for the list; the desktop version uses a sidebar. The mobile dashboard shows a summary card with drill-down; the desktop version shows the full grid. Same data, different structure.

## What & Why

- **Responsive = same structure, fluid sizing.** Use when the content hierarchy and interaction model work at all sizes. Card grids, article layouts, marketing pages.
- **Adaptive = different structure per context.** Use when the mobile experience requires a fundamentally different UI paradigm. Map + list, complex dashboards, split-pane editors.
- **Most products need both.** The marketing site is responsive. The core product may need adaptive layouts for key screens.
- **Mobile-first doesn't mean mobile-only.** Start with the mobile experience to identify what matters most, then expand for larger screens — but allow the desktop version to use its space effectively, not just center a narrow column.
- **Server-side vs. client-side detection** — Adaptive layouts can use `navigator.userAgent` or CSS `@media` queries. Prefer CSS-only approaches when possible for performance and SEO. Use JavaScript detection (`window.matchMedia`) when you need to swap entire component trees.
- **Don't just hide things** — If you hide a feature on mobile that exists on desktop, question whether the feature should exist on mobile at all or whether it needs a different interaction pattern.

## How to Implement

The decision framework:

1. **Audit each screen at 375px.** Does it still make sense as a responsive reflow of the desktop layout? If yes, responsive is sufficient. If the layout breaks conceptually (not just visually), adaptive is needed.

2. **For adaptive screens, design mobile-first as a separate layout:**
   - Map + list → map with bottom sheet on mobile, side-by-side on desktop
   - Data table → card list on mobile, full table on desktop
   - Multi-panel editor → tabbed interface on mobile, split-pane on desktop
   - Dashboard grid → priority-ranked single column on mobile

3. **Use conditional rendering at the component level:**
   ```tsx
   function MapView() {
     const isMobile = useMediaQuery('(max-width: 768px)');

     return isMobile ? (
       <MobileMapWithSheet data={data} />
     ) : (
       <DesktopMapWithSidebar data={data} />
     );
   }
   ```

4. **Share data logic, diverge on presentation.** Adaptive doesn't mean building two apps. The data fetching, state management, and business logic remain shared. Only the rendering layer diverges.

5. **Test both paths independently.** Adaptive layouts create two code paths. Both must be tested, both must be accessible, and both must handle error states.

## Sources

- Ethan Marcotte — *Responsive Web Design* (A Book Apart, 2011)
- Luke Wroblewski — *Mobile First* (A Book Apart, 2011)
- Material Design — "Canonical Layouts" (m3.material.io/foundations/layout/canonical-layouts)
- Apple Human Interface Guidelines — "Layout" (developer.apple.com/design/human-interface-guidelines/layout)
