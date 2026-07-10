---
id: UX-170
title: Process-Oriented Journey Maps for Enterprise Systems
category: Design Process & Methodology
subcategory: Research Methods
tags: [journey-mapping, enterprise, service-design, workflow]
practicality: 3
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Process technique valuable in specific project phases or team configurations"
---

# UX-170 — Process-Oriented Journey Maps for Enterprise Systems

**Category:** Design Process & Methodology · Research Methods
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Context
Apply when designing or auditing enterprise software workflows that span multiple systems, departments, or roles. Most applicable in healthcare, logistics, finance, manufacturing, and any domain where complex business processes are partially automated and partially manual. Distinct from customer-focused journey maps (UX-157) by its emphasis on cross-system process flow, not just single-user emotional arc.

## What & Why
Enterprise systems serve workflows that are fundamentally different from consumer experiences: they involve multiple actors, multiple systems, defined procedural sequences, compliance requirements, and handoffs between people and automated processes. Standard customer journey maps — focused on a single user's emotional experience — don't capture this complexity.

Process-oriented journey maps (related to service blueprints, Shostack, 1984) extend the journey map format to capture:
1. **Multiple actor lanes:** Different roles (data entry clerk, supervisor, system, external party) each have their own row — showing what each is doing at each stage
2. **System touchpoints:** What software each actor uses at each stage — surfacing the places where actors must move between systems or re-enter data
3. **Handoff points:** Where work transfers from one actor to another — the most common locations of errors, delays, and information loss
4. **Process exceptions:** What happens when the standard flow breaks — the 20% of cases that consume 80% of effort in enterprise workflows

G. Lynn Shostack's service blueprint methodology (Harvard Business Review, 1984) established the foundational format: customer actions above the "line of visibility," backstage processes below it. Enterprise process maps extend this to the full operational system.

The specific problems these maps reveal:
- **Re-keying:** Data entered in System A must be manually re-entered in System B — a reliability failure and productivity cost
- **Information gaps:** A handoff occurs, but the receiving actor doesn't have the information they need to proceed
- **Bottleneck identification:** Steps where work queues up — usually where one actor is awaiting input from another
- **Compliance dead-zones:** Steps where the required procedure is documented but not enforced by any system

## How to Implement
1. **Observe the process before mapping it.** Documented procedures rarely match actual practice in enterprise environments. Map what actually happens, not what the manual says.
2. **Use role lanes, not just a single user flow.** Create a horizontal lane for each actor role. Show what each role is doing at each process stage simultaneously.
3. **Add a systems lane.** Below each actor lane, list the systems they're using at each step. This surfaces re-keying and multi-system handoff problems.
4. **Mark handoffs explicitly.** Every time work moves from one actor to another, mark it with a visible handoff indicator. Each handoff is a potential information loss point.
5. **Identify and document exceptions.** For each major process stage, ask: "What happens when this step fails or doesn't go as expected?" Document the exception path alongside the standard path.
6. **Quantify bottlenecks where possible.** If you can get data on average dwell time at each stage, add it to the map. This transforms the map from a qualitative tool to a productivity optimization tool.
7. **Present to cross-functional stakeholders.** Enterprise process maps are most valuable when they include all the stakeholders whose processes are mapped — operations, IT, compliance, and end users. Each will see problems invisible to the others.

## Sources
- Shostack, G.L. — "Designing Services That Deliver," *Harvard Business Review* 62(1), 1984
- Kalbach, J. — *Mapping Experiences: A Guide to Creating Value Through Journeys, Blueprints, and Diagrams* (2016), O'Reilly
- Beyer, H. & Holtzblatt, K. — *Contextual Design: Defining Customer-Centered Systems* (1998), Morgan Kaufmann
- Nielsen Norman Group — "Service Blueprints" (nngroup.com)
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
