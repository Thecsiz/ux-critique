---
id: UX-118
title: Gestalt — Uniform Connectedness for Process and Relationship Visualization
category: Cognitive Psychology
subcategory: Gestalt Principles
tags: [proximity, element-connectedness, workflow, data-visualization]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Well-established cognitive finding that applies across most product surfaces"
---

# UX-118 — Gestalt — Uniform Connectedness for Process and Relationship Visualization

**Category:** Cognitive Psychology · Gestalt Principles
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
✗ INCORRECT — Steps presented as isolated elements
┌──────────────────────────────────────────────────────────────┐
│  [1. Account]   [2. Details]   [3. Payment]   [4. Confirm]  │
│   ✓ Complete     ● Current       ○ Pending      ○ Pending   │
└──────────────────────────────────────────────────────────────┘
  (Are these tabs? Steps? Sections? The relationship is unclear.)

✓ CORRECT — Uniform connectedness shows sequential relationship
┌──────────────────────────────────────────────────────────────┐
│  ① Account ──────── ② Details ──────── ③ Payment ─── ④ Confirm │[1]
│  ✓ Complete         ● Active            ○ Pending     ○ Pending │
└──────────────────────────────────────────────────────────────┘
[1] Connecting lines encode: these nodes are part of the same sequence
```

---

## Context
Apply when visualizing multi-step processes, workflows, decision trees, data relationships, org charts, timelines, and dependency diagrams. Any time the relationship between elements is as important as the elements themselves.

## What & Why
Uniform Connectedness was proposed by Stephen Palmer (1992) as an extension of classical Gestalt theory: **elements connected by a uniform visual link (line, path, region) are perceived as belonging together more strongly than any other grouping cue.** It is the strongest grouping principle in the Gestalt hierarchy.

The mechanism is direct: a line between two objects creates a perceptual "object" that includes both nodes. The brain treats connected things as a system, not as independent entities. This is why:
- Org charts use lines to show reporting relationships
- Flowcharts use arrows to show decision paths
- Progress steppers use connecting lines to encode sequence
- Network diagrams use edges to encode dependencies

In process visualization specifically, connectedness communicates two things simultaneously: **membership** (these steps are part of the same process) and **order** (the direction of the connection encodes sequence).

Palmer's research showed connectedness overrides proximity — two distant elements connected by a line are grouped more strongly than two nearby elements without a connection. This gives designers the ability to create meaningful groupings across spatial distance.

The practical failure mode is using step indicators without connections, leaving users to infer that the steps are sequential rather than parallel tabs. The connection removes ambiguity.

## How to Implement
1. **Add connecting lines to all multi-step progress indicators.** A stepper without connecting lines is ambiguous. A stepper with lines unambiguously encodes sequence.
2. **Use arrow direction to encode process direction.** Horizontal left-to-right for most Western contexts; vertical top-to-bottom for mobile or hierarchical processes.
3. **Vary connection weight or style to encode relationship type.** Solid line = direct sequence; dashed line = optional/conditional path; different weights = primary vs. secondary paths.
4. **In data relationships, use explicit edges.** Network graphs, entity relationship diagrams, and dependency maps require visual connections between nodes. Proximity alone is insufficient.
5. **Apply to breadcrumbs.** The ">" or "/" separator in breadcrumbs is a minimal connectedness signal encoding hierarchy and path.
6. **Don't overuse.** Not every list needs connecting lines. Apply when the relationship type (sequence, dependency, hierarchy) must be communicated — not just membership.

## Sources
- Palmer, S.E. — "Common Region: A New Principle of Perceptual Grouping," *Cognitive Psychology* 24(3), 1992
- Wertheimer, M. — "Laws of Organization in Perceptual Forms" (1923), in *A Source Book of Gestalt Psychology* (1938)
- Laws of UX — "Uniform Connectedness" (lawsofux.com)
- Ware, C. — *Information Visualization: Perception for Design* (2004), Morgan Kaufmann
- Nielsen Norman Group — "Indicators, Validations, and Notifications: Pick the Correct Communication Option" (nngroup.com)
