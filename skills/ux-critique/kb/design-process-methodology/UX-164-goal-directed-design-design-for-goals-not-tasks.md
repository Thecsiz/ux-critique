---
id: UX-164
title: Goal-Directed Design — Design for Goals, Not Tasks
category: Design Process & Methodology
subcategory: Design Principles
tags: [design-thinking, workflow, personas]
practicality: 5
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Design principles guide consistent decision-making across every design touchpoint"
---

# UX-164 — Goal-Directed Design — Design for Goals, Not Tasks

**Category:** Design Process & Methodology · Design Principles
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Context
Apply when defining product requirements, prioritizing features, evaluating design options, and conducting design critique. Particularly valuable as a reframe when product teams are debating "what feature to build" — the question should be "what goal does this serve?"

## What & Why
Goal-Directed Design (GDD) is a design methodology developed by Alan Cooper and articulated in *About Face* (1995/2014). The central principle: **design for users' goals, not for the tasks they currently perform.** This is a meaningful distinction.

A **task** is what users do to accomplish something: "select a date from the calendar picker," "fill in the expense amount field," "navigate to the reports tab." A **goal** is what users are trying to achieve: "book the cheapest flight," "submit my expense report without errors," "understand whether Q3 revenue is on track."

Design that focuses on tasks produces interfaces that efficiently execute individual actions in isolation. Design that focuses on goals produces interfaces that efficiently help users achieve outcomes — which may mean eliminating tasks entirely (via automation), rearranging tasks (to reduce cognitive switching), or redesigning the task sequence (to match the natural flow of goal pursuit).

Cooper identifies three levels of user goals (expanded in UX-177):
1. **Life goals** — deeper motivations and personal aspirations
2. **End goals** — the specific outcomes users want from the product in a session
3. **Experience goals** — how users want to feel during the interaction (not overwhelmed, not confused, in control)

Most product teams design for end goals (and do it competently) but ignore experience goals — resulting in products that accomplish the task but feel unpleasant, stressful, or disempowering.

The design process implication: before designing any feature, explicitly state the user goal it serves. Features without a clear goal connection are candidates for removal or redesign.

## How to Implement
1. **For every feature, write the user goal statement.** "This feature helps [user type] achieve [goal] so that [outcome]." If you can't write this, the feature's rationale is unclear.
2. **Ask "why?" repeatedly about current tasks.** "Users click to the reports tab." Why? "To see revenue data." Why? "To know if they need to take action." The last "why" reveals the goal. Design for that.
3. **Look for tasks to eliminate, not just optimize.** If the goal is "understand revenue at a glance," the correct design may be a dashboard widget — not an optimized path to the reports tab.
4. **Design experience goals alongside end goals.** Explicitly ask: "How should users feel while doing this?" The answer is a design requirement. "Users should feel confident they didn't make an error" implies specific validation feedback design.
5. **Evaluate design options against goals, not tasks.** In design critique, the question should be: "Does this help users achieve their goal?" — not "does this make the task easier?" They often align, but not always.
6. **Revisit goals when requirements expand.** Feature requests are often task-level ("add a button for X"). Translate back to the goal: "What goal does this button serve? Is a button the right response to that goal?"

## Sources
- Cooper, A. — *About Face: The Essentials of Interaction Design* (1995/2014), Wiley — Part III: Goal-Directed Design
- Cooper, A., Reimann, R., Cronin, D. & Noessel, C. — *About Face 4* (2014), Wiley
- Norman, D. — *The Design of Everyday Things* (1988/2013), Basic Books
- Nielsen Norman Group — "Goals vs. Tasks" (nngroup.com)
- Hackos, J.T. & Redish, J.C. — *User and Task Analysis for Interface Design* (1998), Wiley
