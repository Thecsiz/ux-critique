---
id: UX-121
title: Law of Prägnanz — Use Simplest Effective Visual Form
category: Cognitive Psychology
subcategory: Gestalt Principles
tags: [pragnanz, simplicity, density, cognitive-load, proximity]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: felt
practicality_reason: "Gestalt perceptual laws govern how every user organizes and interprets visual information"
related:
  - id: UX-338
    type: complements
---

# UX-121 — Law of Prägnanz — Use Simplest Effective Visual Form

**Category:** Cognitive Psychology · Gestalt Principles
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT — Decorative complexity adds no informational value
┌──────────────────────────────────────────────────────────────┐
│  ╔══════════════════════════════════════════════════════╗   │
│  ║  ▓▓▓ REVENUE DASHBOARD ▓▓▓                          ║   │
│  ╠══════════════════════════════════════════════════════╣   │
│  ║  💰 Total: $48,290  |  📈 +12%  |  🏆 Best Month  ║   │
│  ╚══════════════════════════════════════════════════════╝   │
└──────────────────────────────────────────────────────────────┘

✓ CORRECT — Simplest form that communicates the information
┌──────────────────────────────────────────────────────────────┐
│  Revenue                                                     │
│                                                              │
│  $48,290          +12% vs last month                        │
│  ▲ Best month this year                                      │
└──────────────────────────────────────────────────────────────┘
  (Same information — less visual noise — faster comprehension)
```

---

## Context
Apply when designing data displays, icons, form layouts, navigation systems, and any interface where information density must be balanced against comprehension speed. Critical during design review when visual embellishment creeps in.

## What & Why
Prägnanz (German for "conciseness" or "good figure") is the master principle of Gestalt psychology, articulated by Wertheimer (1923): **the mind always perceives the simplest, most stable, most complete form possible.** When presented with visual complexity, the brain automatically seeks the simplest interpretation.

The design implication is directional: **work with the brain's simplification drive, not against it.** UI elements that can be simplified without losing meaning should be simplified. Visual complexity that adds no informational value must be paid for in cognitive processing time — every shadow, gradient, icon, border, and ornamental element costs attention.

Edward Tufte's concept of **data-ink ratio** (*The Visual Display of Quantitative Information*, 1983) operationalizes this for data visualization: maximize the proportion of ink (pixels) devoted to actual data; minimize non-data ink. The same principle applies to UI: maximize interface-to-chrome ratio.

Research in visual complexity and usability (Tractinsky et al., 2000; Lavie & Tractinsky, 2004) confirms that lower visual complexity correlates with higher perceived usability. But this is not an argument for sterility — it's an argument for purposeful minimalism. Every element should earn its place by contributing information or affordance.

The failure mode designers must resist: equating simplicity with removing functionality. Prägnanz is about visual economy, not feature removal. A complex function can be expressed simply.

## How to Implement
1. **Challenge every visual element.** For each element in a design, ask: "What information or affordance does this provide?" If the answer is "visual interest" only, remove it.
2. **Start with typography alone.** Begin designs with text-only wireframes. Add visual elements only when they carry informational weight beyond what text provides.
3. **Minimize decorative borders and dividers.** Use whitespace to separate before adding lines. Add lines only when whitespace is insufficient.
4. **Simplify icons.** Icons should be instantly recognizable at small sizes. If an icon requires 3+ seconds to decode, it's too complex. Use text labels as fallback.
5. **Reduce color count.** Use the minimum number of colors that communicates the required distinctions. Every additional color requires the user to build a new mapping.
6. **Run Tufte's data-ink test on dashboards.** Print the dashboard. Circle everything that doesn't directly represent data. Remove 50% of what you circled.

## Sources
- Wertheimer, M. — "Laws of Organization in Perceptual Forms" (1923), in *A Source Book of Gestalt Psychology* (1938)
- Tufte, E. — *The Visual Display of Quantitative Information* (1983), Graphics Press
- Lavie, T. & Tractinsky, N. — "Assessing Dimensions of Perceived Visual Aesthetics of Web Sites," *International Journal of Human-Computer Studies* 60(3), 2004
- Laws of UX — "Law of Prägnanz" (lawsofux.com)
- Nielsen Norman Group — "Visual Complexity" (nngroup.com)
