---
id: UX-111
title: Attention is Selective — Design for Salience
category: Cognitive Psychology
subcategory: Attention & Perception
tags: [attention, salience, visual-hierarchy, focus-management]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Perceptual attention limits govern what users notice on every screen they encounter"
related:
  - id: UX-107
    type: complements
  - id: UX-430
    type: complements
---

# UX-111 — Attention is Selective — Design for Salience

**Category:** Cognitive Psychology · Attention & Perception
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT — Everything competes for attention
┌─────────────────────────────────────────────────────────────┐
│  Save Draft   Submit Form   Cancel   Help   Preview   Reset │
│  ─────────────────────────────────────────────────────────  │
│  [Input]  [Input]  [Input]  [Input]  [Input]  [Input]       │
└─────────────────────────────────────────────────────────────┘

✓ CORRECT — Primary action has salience; secondary recedes
┌─────────────────────────────────────────────────────────────┐
│                                    [Cancel]  [████ Submit ██]│[1]
│  ─────────────────────────────────────────────────────────  │
│  [Input field          ]  [Input field          ]           │
│  [Input field          ]  [Input field          ]           │
└─────────────────────────────────────────────────────────────┘

[1] Primary CTA: filled, high-contrast color — pops preattentively
```

---

## Context
Apply on any screen with multiple interactive elements: forms, dashboards, landing pages, onboarding flows. Especially critical when users are scanning quickly or under cognitive load.

## What & Why
Human attention is not a spotlight that sweeps evenly — it is a filter. The visual system operates in two stages: **preattentive processing** (< 200ms, automatic, parallel) and **attentive processing** (serial, effortful). Preattentive attributes — color, size, orientation, motion — are detected before conscious thought. Everything else requires deliberate focus.

Anne Treisman's Feature Integration Theory (1980) established that certain visual features are processed in parallel across the entire visual field. Later work by Colin Ware (*Information Visualization*, 2004) catalogued the full set of preattentive attributes. Daniel Kahneman's System 1/System 2 model (*Thinking, Fast and Slow*, 2011) explains why low-effort visual recognition dominates early page scanning.

If every element on a screen is equally prominent, users must allocate attention arbitrarily. Cognitive overhead rises. Error rates climb. The intended action is missed. Salience is not decoration — it is navigation.

## How to Implement
1. **Audit your visual hierarchy.** Screenshot the UI, squint or blur it. The most important element should remain identifiable. If it disappears into noise, it lacks salience.
2. **Assign one primary action per screen region.** Use a filled, high-contrast button. All other actions get ghost/text/outlined variants.
3. **Use preattentive attributes intentionally:** color for status (red = error), size for importance, motion sparingly for time-sensitive alerts.
4. **Establish a 3-tier hierarchy:** primary (one), secondary (few), tertiary (many). Never mix tiers visually.
5. **Reserve high-salience treatments.** If everything is bold/colored/large, nothing is. Police dilution across the design system.
6. **Test with the 5-second test:** show users the screen for 5 seconds, ask what they remember. The primary action should almost always be mentioned.

## Sources
- Kahneman, D. — *Thinking, Fast and Slow* (2011), Farrar, Straus and Giroux
- Ware, C. — *Information Visualization: Perception for Design* (2004), Morgan Kaufmann
- Treisman, A. & Gelade, G. — "A Feature-Integration Theory of Attention," *Cognitive Psychology* 12(1), 1980
- Nielsen Norman Group — "Visual Hierarchy: Organizing Principles" (nngroup.com)
- Nielsen, J. — *Usability Engineering* (1993), Academic Press
