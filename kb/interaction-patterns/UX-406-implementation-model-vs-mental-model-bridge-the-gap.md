---
id: UX-406
title: Implementation Model vs. Mental Model — Bridge the Gap
category: Interaction Patterns
subcategory: Decision Support
tags: [mental-model, design-thinking]
practicality: 4
wireframe: true
implementation_type: prose
verifiability: felt
practicality_reason: "Decision support frameworks help product teams prioritize features and allocate resources effectively"
---

# UX-406 — Implementation Model vs. Mental Model — Bridge the Gap

**Category:** Interaction Patterns · Conceptual Models
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
┌───────────────────────────────────────────────────────────────┐
│ Implementation model (how the system works):                  │
│   DB table: invoices → line_items → tax_codes → GL accounts   │
│                                                               │
│ User's mental model (how they think about it):                │
│   "I send invoices to clients and they pay me"                │
│                                                               │
│ UI should express the mental model, not the database:         │
│   ✗  CREATE RECORD type:invoice parent_id:cust_001            │
│   ✓  [+ New Invoice] for Acme Corp                            │
└───────────────────────────────────────────────────────────────┘
```

---

## Context

Software is built by developers who understand the underlying data model. This implementation model often leaks into UIs — exposing database concepts, IDs, join tables, and system terminology that users have no framework to understand.

## What & Why

Don Norman distinguishes between:
- **Implementation model**: how the system actually works internally
- **Mental model**: the conceptual model in the user's head about how the system works
- **Represented model**: what the interface communicates (ideally aligns with mental model)

Good UX matches the represented model to the user's mental model, abstracting away implementation details. When these are misaligned:
- Users make errors based on wrong assumptions
- Concepts require memorization rather than intuition
- Training time increases
- User confidence is low

## How to Implement

1. **Conduct mental model research** — ask users to describe their workflow in their own words. Recruit 5-8 representative users for sufficient coverage of common patterns.
2. **Map user vocabulary to system concepts** — use users' terms in the UI, not database field names. Apply this consistently across all instances in the interface to build user expectations.
3. **Hide implementation details** — don't expose foreign keys, system IDs, or technical states. Violations of this rule should be flagged in design reviews as high-priority issues.
4. **Group features by user tasks** — , not by data architecture. Aim for 3-5 items per group — this aligns with working memory capacity limits.
5. **Use real-world analogies** — a "Folder" is more intuitive than a "Container Entity.". Apply this consistently across all instances in the interface to build user expectations.
6. **Review copy for jargon** — terms like "entity", "record type", "object" are implementation language — replace with domain terms.

## Sources

- Don Norman — The Design of Everyday Things
- Nielsen Norman Group — Mental Models (nngroup.com)
- Alan Cooper — About Face
