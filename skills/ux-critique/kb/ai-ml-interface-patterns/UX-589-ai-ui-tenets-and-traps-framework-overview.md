---
id: UX-589
title: "AI UI Tenets and Traps Framework Overview"
category: AI/ML Interface Patterns
subcategory: AI Transparency
tags: [heuristic-evaluation, ai-assistance, trust, transparency, mental-model]
practicality: 4
wireframe: false
implementation_type: prose
verifiability: mixed
practicality_reason: "Provides a structured evaluation lens for any AI-powered interface — essential for systematic critique"
---

# UX-589 — AI UI Tenets and Traps Framework Overview

**Category:** AI/ML Interface Patterns · AI Transparency
**Practicality:** ⭐⭐⭐⭐ (4/5) — Broadly Applicable

---

## Context

The original UI Tenets & Traps framework was created by Michael Medlock and Steve Herbst (~2007, publicly launched 2017) as a practitioner-derived heuristic system with 9 tenets and 26 traps covering general interface design. It synthesizes 100+ years of research on perception, cognition, and ergonomics and has been adopted at Microsoft, Amazon, Google, Meta, Spotify, Tableau, and others.

In ~2024, **Shari Benko** published an AI-specific extension that combines the original T&T framework with **Microsoft's 18 Guidelines for Human-AI Interaction** (Amershi et al., CHI 2019). The Microsoft Guidelines emerged from a rigorous research process — the team surveyed 150+ AI-related design recommendations from academic and industry sources, then validated 18 guidelines through an online study with 49 design practitioners and a heuristic evaluation of 20 popular AI-infused products.

Benko's AI UI Tenets & Traps maps each Microsoft Guideline to a named "trap" under a specific tenet, making the guidelines more actionable for design critique. The result: 8 tenets, 17 AI-specific traps.

## What & Why

### The 8 AI Tenets

Benko reuses 5 tenets from the original framework (Discreet, Forgiving, Habituating, Responsive, Understandable) and introduces 3 new ones specific to AI:

1. **Discreet** — The AI respects the user's current context and does not interrupt at inappropriate times
2. **Forgiving** — The AI provides paths to correct or refine its mistakes
3. **Habituating** — The AI builds consistent patterns users can learn, even as it adapts
4. **Responsive** — The AI reacts appropriately and allows users to control its behavior
5. **Smart** — The AI learns from user behavior and feedback over time
6. **Trustworthy** — The AI communicates its capabilities, confidence, reasoning, and how feedback shapes future behavior
7. **Unbiased** — The AI avoids reinforcing social stereotypes and unfair biases
8. **Understandable** — The AI communicates clearly what it can do and how to invoke it

### How AI Traps Differ from General UI Traps

General UI traps address static interface problems — a button that's hard to find, a form that loses data, a layout that confuses grouping. AI traps address **dynamic, probabilistic systems** where:

- **The system acts autonomously** — AI makes decisions or recommendations without explicit user commands, creating new categories of interruption, control, and trust problems
- **Output is non-deterministic** — The same input may produce different outputs, making consistency and expectation-setting harder
- **The system changes over time** — AI models learn and adapt, so the interface must communicate what changed and why
- **Confidence varies** — Unlike traditional UI where a button either works or doesn't, AI outputs have degrees of certainty that must be surfaced
- **Bias is structural** — AI can encode and amplify societal biases at scale in ways static UIs cannot

### The 17 AI Traps (Summary)

| Tenet | Trap | MS Guideline |
|-------|------|-------------|
| Discreet | Poor AI Timing | G3 |
| Forgiving | Missing Recovery | G9 |
| Habituating | Disruptive AI Change | G14 |
| Responsive | Difficult AI Dismissal | G8 |
| Responsive | Forced AI Control | G10 |
| Responsive | Rigid AI | G17 |
| Smart | Dumb AI | G13 |
| Trustworthy | Hidden AI Abilities | G1 |
| Trustworthy | Invisible AI Reliability Metrics | G2 |
| Trustworthy | Ambiguous Behavior | G11 |
| Trustworthy | Missing User Feedback | G15 |
| Trustworthy | Hidden Feedback Impact | G16 |
| Trustworthy | Ambiguous Change | G18 |
| Unbiased | Social Biases | G6 |
| Understandable | Memory Challenge | G12 |
| Understandable | Expectation Mismatch | G5 |
| Understandable | Invisible Element | G7 |

## How to Implement

**Using the framework for AI interface evaluation:**

1. **Audit against all 8 tenets** — Walk through each tenet and ask: "Does this AI interface uphold this quality?" Score each on a 1-5 scale.

2. **Trap-hunt systematically** — For each of the 17 traps, attempt to trigger it through realistic usage scenarios. Document where the interface falls into a trap and the severity (how much it degrades the user experience).

3. **Map to Microsoft Guidelines** — Each trap corresponds to a specific Guideline (G1-G18). When you identify a trap, the corresponding Guideline provides the positive framing: what the interface *should* do instead.

4. **Prioritize by user impact** — Not all traps are equal. Rank findings by:
   - **Frequency** — How often will users encounter this?
   - **Severity** — How much does it degrade the experience?
   - **Recoverability** — Can users work around it?

5. **Cross-reference with original T&T** — AI interfaces are still interfaces. Check for the original 26 traps too. A chatbot can have both a "Memory Challenge" (AI trap) and a "Poor Grouping" (original trap) simultaneously.

6. **Test across AI confidence levels** — Evaluate the interface when the AI is highly confident, moderately confident, and wrong. Many traps only surface when the AI is uncertain or incorrect.

7. **Evaluate the learning loop** — Test the interface over time (not just first use). Does it improve? Does it communicate improvements? Does it break habits users have formed?

## Sources

- Shari Benko — AI UI Tenets and Traps (sharibenko.com/project/ai-ui-tenets-and-traps)
- Amershi, S., Weld, D., Vorvoreanu, M., et al. — Guidelines for Human-AI Interaction, CHI 2019
- Medlock, M. & Herbst, S. — UI Tenets & Traps (uitraps.com)
- AI UI Tenets and Traps PDF (cdn.prod.website-files.com)
