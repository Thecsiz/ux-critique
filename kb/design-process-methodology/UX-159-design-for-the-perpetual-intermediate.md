---
id: UX-159
title: Design for the Perpetual Intermediate
category: Design Process & Methodology
subcategory: Design Principles
tags: [power-users, progressive-disclosure, design-thinking]
practicality: 5
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Design principles guide consistent decision-making across every design touchpoint"
related:
  - id: UX-094
    type: complements
---

# UX-159 — Design for the Perpetual Intermediate

**Category:** Design Process & Methodology · Design Principles
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Context
Apply when defining the primary design target for any product used repeatedly over time. Most relevant for productivity tools, enterprise software, professional applications, and any product where users invest in learning and develop competency through repeated use. Helps resolve the recurring tension between "make it simple for new users" and "make it powerful for experts."

## What & Why
Alan Cooper introduced the concept of the **Perpetual Intermediate** in *About Face* (1995/2014) as the correct primary design target for most products. The reasoning:

Users exist on a learning curve. They start as **novices** — unfamiliar with the product, cautious, needing guidance. Over time they move through **intermediate** competency and eventually some reach **expert** level — fluent, fast, using keyboard shortcuts and advanced features.

The critical observation: **users don't stay novices for long.** Even users who feel like novices are almost always intermediate users of specific features within a few sessions. And most users never become true experts — they plateau at a comfortable intermediate level where they can accomplish their goals efficiently without mastery of every feature.

Design failure modes at each extreme:
- **Designed for novices:** Overly simplified, hand-holding interfaces that frustrate intermediate users with excessive prompts, confirmation dialogs, and constrained workflows. Novice-focused design patronizes the majority of users who are already past novice.
- **Designed for experts:** Opaque, keyboard-driven, undiscoverable interfaces that work beautifully for the 5% who achieve expert fluency but are impenetrable to the 95% who don't.

**The perpetual intermediate** is the design target: someone who has basic competency with the product, uses it regularly, and wants to work efficiently without needing expert-level knowledge. They appreciate discoverable advanced features but don't require them. They don't need hand-holding but do appreciate confirmation that they've made the right choice.

In practice: design for competent efficiency as the default experience. Make novice support available but non-intrusive (tooltips, empty states, help docs). Make expert features accessible but not required (keyboard shortcuts, bulk actions, advanced filters — discoverable but not in the way).

## How to Implement
1. **Define "perpetual intermediate" for your specific product.** What does 3-week-experienced use look like for your product? Design for that user, not for day-1 onboarding.
2. **Move novice support to on-demand access.** Onboarding tours, help tooltips, and beginner guides should be available but not forced on experienced users. A "?" button is better than an inescapable tutorial.
3. **Expose expert features through progressive disclosure.** Advanced features should be accessible but not prominent. Keyboard shortcuts surface in tooltips; bulk actions in overflow menus; advanced settings in secondary panels.
4. **Audit your confirmation dialogs.** Intermediate users don't need to confirm routine actions. Reserve confirmations for irreversible operations only.
5. **Design for efficiency on the 5 most common tasks.** Identify the tasks users do most frequently and make those paths as short and efficient as possible. Don't accept "5 clicks is fine" for daily tasks.
6. **Test with intermediate users, not just new users.** Usability testing with day-1 users reveals novice problems. Test with 3-week or 3-month users to reveal intermediate user friction.

## Sources
- Cooper, A. — *About Face: The Essentials of Interaction Design* (1995/2014), Wiley — Ch. 7: Designing for Intermediates
- Nielsen Norman Group — "Novice vs. Expert Users" (nngroup.com)
- Nielsen, J. — *Usability Engineering* (1993), Academic Press
- Norman, D. — *The Design of Everyday Things* (1988/2013), Basic Books
- Krug, S. — *Don't Make Me Think* (2000/2014), New Riders
