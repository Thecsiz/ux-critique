---
id: UX-160
title: Distinguish IA from Interaction Design — Design Both Explicitly
category: Design Process & Methodology
subcategory: Information Architecture
tags: [information-architecture, design-thinking, categorization, nudge]
practicality: 4
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "IA structure decisions affect findability and comprehension across the entire product"
related:
  - id: UX-158
    type: complements
---

# UX-160 — Distinguish IA from Interaction Design — Design Both Explicitly

**Category:** Design Process & Methodology · Information Architecture
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Context
Apply when planning a UX project scope, staffing a design effort, or conducting a design audit. Teams that conflate IA and interaction design often produce products with one well-designed and one neglected — typically well-designed individual screens on a poorly structured navigation foundation, or vice versa.

## What & Why
Information Architecture (IA) and Interaction Design (IxD) are distinct design disciplines that address different questions:

**Information Architecture** answers structural questions:
- What content/features exist?
- How are they organized and categorized?
- What are they called?
- How do users navigate between them?
- How do users find things they can't directly navigate to?

**Interaction Design** answers behavioral questions:
- What happens when users take actions?
- What feedback does the system provide?
- How do tasks flow step by step?
- What are the states a UI can be in?
- How do error states and edge cases behave?

The distinction matters because the skills, methods, and outputs are different:
- IA uses card sorting, tree testing, site maps, and content inventories
- IxD uses task flows, wireframes, prototypes, and state diagrams

When teams conflate the two, projects tend to design interaction patterns (how buttons behave, how forms flow) before the structural foundation (what exists and where it lives) is resolved. This produces beautifully detailed screens in a navigation structure that doesn't work — like designing beautiful rooms in a house with no hallways.

Cooper (*About Face*, 2014) articulates this as the difference between **navigation design** (the routes) and **flow design** (the steps within a route). Both are necessary; neither substitutes for the other.

In practice for smaller teams: the same designer often does both, but should do them in sequence — IA defined and validated first, then interaction design of the flows within that structure.

## How to Implement
1. **Separate IA and IxD deliverables in project plans.** IA: site map, navigation model, content inventory, labeling system. IxD: task flows, wireframes, prototypes. Schedule them in sequence.
2. **Define IA before writing any wireframes.** Any wireframe implicitly embeds IA decisions. Make those decisions explicit first.
3. **Assign clear ownership.** On larger teams, identify who is accountable for IA decisions and who is accountable for interaction design decisions. Unclear ownership means both get done implicitly by whoever happens to make each decision.
4. **Conduct separate reviews for IA and IxD.** IA review: does the structure match user mental models? Does the labeling match user vocabulary? Is everything findable? IxD review: do task flows make sense? Are states complete? Are errors handled?
5. **Validate each independently.** IA validates via card sorting and tree testing. IxD validates via task-based usability testing with prototypes.
6. **Revisit IA as interaction design reveals problems.** IxD work sometimes reveals IA issues (a task flow doesn't work because the IA doesn't support it). Create a formal feedback loop between the two disciplines.

## Sources
- Morville, P. & Rosenfeld, L. — *Information Architecture for the World Wide Web* (2006), O'Reilly
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
- Garrett, J.J. — *The Elements of User Experience* (2002/2011), New Riders
- Nielsen Norman Group — "The Difference Between Information Architecture and UX Design" (nngroup.com)
- Covert, A. — *How to Make Sense of Any Mess* (2014), Createspace
