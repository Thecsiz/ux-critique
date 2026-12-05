---
id: UX-171
title: Prototype Fidelity Matching the Question
category: Design Process & Methodology
subcategory: Design Process
tags: [prototyping, usability-testing, design-thinking, validation]
practicality: 5
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Foundational design practice — every product team benefits regardless of domain or scale"
related:
  - id: UX-372
    type: complements
---

# UX-171 — Prototype Fidelity Matching the Question

**Category:** Design Process & Methodology · Prototyping
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Context
Apply when deciding what to build to test a design hypothesis, validate a design direction, or get user feedback. The wrong fidelity level wastes time (too high) or produces unreliable data (too low for the question being asked).

## What & Why
Prototype fidelity — the degree of visual, functional, and content completeness of a prototype — should be calibrated to the question being answered. Building a high-fidelity prototype to answer a structural question wastes significant effort; building a low-fidelity prototype to test visual design response produces misleading data.

Bill Buxton's *Sketching User Experiences* (2007) establishes the canonical framing: different design questions require different prototype resolutions. A sketch answers "Is this the right idea?" A wireframe answers "Is this the right structure?" A polished mockup answers "Is this the right visual direction?" A functional prototype answers "Does this interaction feel right?"

**Fidelity spectrum and appropriate questions:**

| Fidelity | Format | Questions answered |
|---|---|---|
| Paper sketch | Hand-drawn | Is this concept worth pursuing? |
| Lo-fi wireframe | Gray boxes, no visual design | Is this the right layout and structure? |
| Hi-fi mockup | Pixel-perfect, no interaction | Is this the right visual design? |
| Click-through prototype | Linked screens, no real data | Does this flow make sense? Can users complete tasks? |
| Coded prototype | Real interaction, limited data | Does this interaction feel right? Performance OK? |
| Production build | Full feature | Does this work at scale? |

The common mismatch: teams build hi-fi click-through prototypes to test structural questions — then can't change the structure because of the visual polish investment. Or they build paper sketches to test visual reaction — then can't measure what they actually care about.

The **fastest prototype that can answer the question** is the correct fidelity level. For most structural and flow questions, a lo-fi click-through Figma prototype is sufficient. For visual design questions, a static hi-fi mockup may be enough without any interactivity.

## How to Implement
1. **Write the test question before building the prototype.** "We want to know if users can find the export function" is a navigation/IA question — lo-fi suffices. "We want to know if users trust this payment UI" is a visual design question — hi-fi required.
2. **Default to the lowest fidelity that can answer the question.** This is always faster to build and easier to revise.
3. **Use paper prototypes for concept validation.** When testing "is this the right idea?" — paper sketches are sufficient and can be created in an hour.
4. **Use lo-fi click-throughs for task and flow testing.** Figma with simple gray wireframes, linked to create a navigable flow, tests navigation and task completion without visual design overhead.
5. **Use hi-fi mockups for visual design feedback.** Static screenshots presented in sequence, or a Figma prototype with visual polish, for testing visual direction, emotional response, and trust.
6. **Avoid Wizard-of-Oz when it's not needed.** For simple flows, scripted prototypes are sufficient. Reserve live Wizard-of-Oz simulation for complex AI/conversational interactions where scripted prototypes can't capture the experience.
7. **Document prototype limitations when sharing.** When presenting prototype results, state explicitly what fidelity was used and what questions it was designed to answer. Prevents over-interpretation.

## Sources
- Buxton, B. — *Sketching User Experiences* (2007), Morgan Kaufmann
- Nielsen Norman Group — "Prototype Testing" (nngroup.com)
- Knapp, J., Zeratsky, J. & Kowitz, B. — *Sprint* (2016), Simon & Schuster
- Rudd, J., Stern, K. & Isensee, S. — "Low vs. High Fidelity Prototyping Debate," *ACM Interactions* 3(1), 1996
- Gothelf, J. & Seiden, J. — *Lean UX* (2013), O'Reilly
