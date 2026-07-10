---
id: UX-158
title: Define Information Architecture Before Designing
category: Design Process & Methodology
subcategory: Information Architecture
tags: [information-architecture, navigation, categorization, content-priority]
practicality: 5
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Foundational design practice — every product team benefits regardless of domain or scale"
related:
  - id: UX-160
    type: complements
---

# UX-158 — Define Information Architecture Before Designing

**Category:** Design Process & Methodology · Information Architecture
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Context
Apply at the start of any product, major feature, or redesign effort. Information architecture should be defined (and validated) before wireframes are created. Violating this sequence — designing screens before the IA is settled — produces navigation redesigns mid-design that waste significant effort.

## What & Why
Information architecture (IA) is the structural design of shared information environments. In product design, it answers: what content/features exist, how they are organized, how they are labeled, and how users navigate between them.

Peter Morville and Louis Rosenfeld's *Information Architecture for the World Wide Web* (1998/2006) established the canonical framework: IA consists of **organization systems** (how content is categorized), **labeling systems** (how categories are named), **navigation systems** (how users move between categories), and **search systems** (how users find content directly).

The argument for defining IA before UI design is straightforward: screen designs are built on an IA foundation. If the IA changes after screens are designed, screens must be redesigned. If the IA is wrong (doesn't match user mental models), the product is difficult to navigate regardless of how well individual screens are designed.

The failure mode: teams jump directly from user stories to wireframes, making IA decisions implicitly, incrementally, and inconsistently. The result is a product that works screen-by-screen but fails holistically — navigation that doesn't add up, features that are hard to find, labels that don't match user vocabulary.

Three artifacts define IA before design:
1. **Content inventory:** What exists (complete list of content/features)
2. **Site map / navigation model:** How it's organized and how users move between it
3. **Labeling dictionary:** What each navigation item and section is called (validated against user vocabulary via card sorting)

Validate the IA structure via tree testing before committing to it in visual design.

## How to Implement
1. **Create a content inventory.** List every page, feature, and content type in the product. For new products, list every planned element. This prevents "we forgot to include X" discoveries mid-design.
2. **Group content by user tasks, not organizational structure.** The IA should reflect how users think about and look for things, not how the company is organized or how the database is structured.
3. **Define the navigation model explicitly.** What are the top-level navigation categories? What lives under each? How deep does the hierarchy go? Document this before opening a design tool.
4. **Validate labels with users.** Run a card sort (UX-153) to confirm that category labels match user vocabulary. Re-label based on the words users actually use.
5. **Run tree testing.** Present the proposed navigation structure to users and ask them to find specific items. Success rates below 80% indicate IA problems that should be fixed before visual design begins.
6. **Lock the IA before wireframing.** "Lock" means: agreed by all stakeholders, validated with users, committed to paper/Confluence/Notion. Changes after this point are formal scope changes with explicit cost.

## Sources
- Morville, P. & Rosenfeld, L. — *Information Architecture for the World Wide Web* (1998/2006), O'Reilly
- Nielsen Norman Group — "Information Architecture: Study Guide" (nngroup.com)
- Covert, A. — *How to Make Sense of Any Mess* (2014), Createspace
- Spencer, D. — *Card Sorting: Designing Usable Categories* (2009), Rosenfeld Media
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
