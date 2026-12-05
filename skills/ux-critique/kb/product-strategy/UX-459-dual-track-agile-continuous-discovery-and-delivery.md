---
id: UX-459
title: Dual-Track Agile — Continuous Discovery and Delivery
category: Product Strategy
subcategory: Process & Tracking
tags: [user-research, iteration, discoverability, design-thinking]
practicality: 3
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Strategic technique relevant for specific planning phases or organizational decision-making"
---

# UX-459 — Dual-Track Agile — Continuous Discovery and Delivery

**Category:** Product Strategy · Process
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Context

In traditional agile, discovery work (research, design) competes with delivery work (implementation) in the same sprint. Dual-Track Agile separates these into parallel tracks: one team discovers what to build while another builds what's already been discovered.

## What & Why

Two tracks running in parallel:
- **Discovery track**: research → problem definition → solution concepts → validation (1–2 sprints ahead of delivery)
- **Delivery track**: implementation → testing → release of validated work

Benefits:
- Delivery team never starved for work (discovery stays ahead)
- Design/research never pressured into premature solutions
- Problems validated before investment in implementation
- Separate KPIs for each track (discovery: validated opportunities; delivery: shipped features)

Challenges: requires coordination, clear handoff protocol, and enough team capacity for both tracks simultaneously.

## How to Implement

1. **Discovery team** — PMs and designers typically; researchers if available. Show the number of matching results updating in real-time as the user types or selects filters.
2. **Delivery team** — engineers + PM; implements what discovery has validated. Apply this consistently across all instances in the interface to build user expectations.
3. **Handoff ritual**: weekly (or per-sprint) review of what's ready to build; requires explicit "ready for development" sign-off.
4. **Definition of done for discovery** — a solution concept backed by at least 2–3 user validation sessions. Apply this consistently across all instances in the interface to build user expectations.
5. **Don't merge tracks under pressure**: when timelines compress, the temptation is to skip discovery — this is where the most waste happens.

## Sources

- Jeff Patton — Dual-Track Agile
- Teresa Torres — Continuous Discovery Habits
- Nielsen Norman Group — Lean UX (nngroup.com)
