---
id: UX-152
title: Breadboarding for Interaction Flow Design
category: Design Process & Methodology
subcategory: Design Methods
tags: [prototyping, affordance]
practicality: 3
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Process technique valuable in specific project phases or team configurations"
---

# UX-152 — Breadboarding for Interaction Flow Design

**Category:** Design Process & Methodology · Design Methods
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Context
Use during early interaction design when you need to map the connections between screens and actions without committing to visual layout. Ideal for complex multi-step flows, new product features with unclear navigation, and design reviews focused on logic and flow rather than visual design.

## What & Why
Breadboarding is a low-fidelity technique for designing and communicating interaction flows using a simplified notation: **places** (screens/states), **affordances** (interactive elements), and **connection lines** (what action leads where). It was formalized by Ryan Singer in *Shape Up* (Basecamp, 2019) as the lean alternative to high-fidelity wireframing for early-stage design work.

The name derives from electronics: breadboards are stripped-down prototypes used to test circuit logic before building the final product. Breadboarding in UX is analogous — test the interaction logic before investing in visual design.

The technique has two key advantages over wireframing in early stages:
1. **Speed:** A breadboard can be sketched in 15 minutes; a wireframe takes hours. Rapid iteration is possible.
2. **Focus:** Breadboards strip away visual design decisions, forcing discussion to focus on interaction logic — what connects to what, what actions exist, what information is displayed. Teams stop debating font sizes and start debating flows.

The notation:
- **Place:** Named box — represents a screen, page, or significant state
- **Affordance:** Item listed under a place — represents an interactive element (button, link, input)
- **Connection line:** Arrow from an affordance to a place — represents the navigation or action that affordance triggers

Unlike flowcharts (which map business process) or wireframes (which map visual layout), breadboards specifically map **what users can do from each place and where each action leads**.

## How to Implement
1. **Start with the "core" interaction.** Identify the primary screen (the place where the most important action happens) and list its affordances. Work outward from there.
2. **Use text labels, not visual representations.** "Dashboard" as a box label, "Create new project" as an affordance — text only. Resist adding visual detail.
3. **Connect every affordance to a place.** An affordance that doesn't go anywhere is an incomplete design decision, not a deferred one.
4. **Identify all flows:** Happy path, error paths, empty states. Breadboards should capture the full interaction surface, not just the ideal flow.
5. **Use breadboards in design reviews.** Walk stakeholders through the breadboard to review interaction logic. This is a much more efficient conversation than reviewing visual mockups when the underlying flow is still in question.
6. **Transition to wireframes only after breadboard is agreed.** The breadboard is the contract on what exists and where it goes. Wireframes then define how it looks.

## Sources
- Singer, R. — *Shape Up: Stop Running in Circles and Ship Work that Matters* (2019), Basecamp (basecamp.com/shapeup)
- Nielsen Norman Group — "Wireframing User Experiences" (nngroup.com)
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
- Buxton, B. — *Sketching User Experiences* (2007), Morgan Kaufmann
