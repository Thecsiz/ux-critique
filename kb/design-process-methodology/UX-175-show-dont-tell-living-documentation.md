---
id: UX-175
title: Show Don't Tell — Living Documentation
category: Design Process & Methodology
subcategory: Team Practices
tags: [enterprise, design-systems, stakeholders, design-thinking]
practicality: 4
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Team practices and rituals apply to any design organization scaling collaboration"
---

# UX-175 — Show Don't Tell — Living Documentation

**Category:** Design Process & Methodology · Design Communication
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Context
Apply when creating design system documentation, design guidelines, UX principles documents, and onboarding materials for design teams. Also applies to design critique and stakeholder presentations where abstract principles are being communicated. Any time the gap between stated principle and actual application must be closed.

## What & Why
The "show don't tell" principle in design documentation means that design guidelines should demonstrate their principles through concrete examples — not just describe them in prose. This is the documentation equivalent of the UX principle that visible affordances are more effective than instructions.

The failure mode of "tell without show": A design system document says "use consistent spacing." Every designer interprets this differently. The document then lists violations, and the cycle repeats. A document that says "use consistent spacing" and shows a correct example vs. an incorrect example — with specific spacing values — resolves 90% of the interpretation variation.

This connects to Nielsen's recognition-over-recall heuristic (UX-127): documentation that shows examples enables recognition ("that looks right/wrong") while documentation that only describes principles requires recall ("what does 'consistent spacing' mean in context X?").

**Living documentation** extends the principle to maintenance: documentation should be continuously updated to reflect current practice, not authored once and abandoned. Stale documentation is worse than no documentation — it misleads new team members and erodes trust in the document system.

Three documentation types that benefit most from show-don't-tell:
1. **Design system component documentation:** Each component variant shown rendered, with annotations, correct usage examples, and incorrect usage examples
2. **Design principles:** Each principle illustrated with real product screenshots showing the principle applied vs. violated
3. **Interaction patterns:** Showing the full state machine (default, hover, active, disabled, error) not just describing it

The "living" requirement: documentation maintained in the same tools the team uses (Figma, Notion, Storybook) with assigned ownership for keeping it current. Documentation that requires manual export to a static site will always be stale.

## How to Implement
1. **Add before/after examples to every guideline.** For each written principle, add at minimum: one correct example and one incorrect example. The contrast makes the principle concrete.
2. **Use real product screenshots where possible.** Abstract examples designed for documentation don't build muscle memory as effectively as actual product UI annotated with principles.
3. **Embed documentation in the tools teams use.** Figma component documentation, Storybook, or in-line Notion pages — wherever designers and engineers work. Documentation requiring a separate system trip won't be consulted.
4. **Assign documentation owners.** Each section of the design system should have a named owner responsible for keeping it current. Ownership without names means no one owns it.
5. **Automate what can be automated.** Design token documentation, component variant listings, and code snippets should be auto-generated from source, not manually maintained.
6. **Run quarterly documentation audits.** Check documentation against current product. Flag anything that's diverged. Close the gaps before they erode documentation trust.

## Sources
- Nielsen, J. — *Usability Engineering* (1993), Heuristic #6: Recognition Rather Than Recall
- Nielsen Norman Group — "Writing Style for Print vs. Web" (nngroup.com)
- Kholmatova, A. — *Design Systems: A Practical Guide* (2017), Smashing Magazine
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
- Google Material Design — "Material Design Documentation" (m3.material.io) — exemplar of show-don't-tell documentation
