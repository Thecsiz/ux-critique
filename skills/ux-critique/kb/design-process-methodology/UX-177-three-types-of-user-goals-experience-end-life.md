---
id: UX-177
title: Three Types of User Goals (Experience / End / Life)
category: Design Process & Methodology
subcategory: Design Principles
tags: [design-thinking]
practicality: 4
wireframe: false
implementation_type: prose
verifiability: checkable
practicality_reason: "Widely adopted methodology applicable to most product development workflows"
---

# UX-177 — Three Types of User Goals (Experience / End / Life)

**Category:** Design Process & Methodology · Design Principles
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Context
Apply when conducting user research, building personas, defining success metrics, and evaluating design options. Understanding which goal type a design feature primarily serves helps prioritize design effort and articulate design rationale to stakeholders.

## What & Why
Alan Cooper's goal-directed design methodology (*About Face*, 2014) identifies three types of user goals that operate at different levels of abstraction and time horizon:

**1. Life Goals** — Long-horizon personal aspirations
These are the deepest motivations that give context to why users choose certain products. Life goals are not product-specific — they describe what users want for their lives and identities. Examples:
- "I want to be financially secure."
- "I want to be seen as competent at my job."
- "I want to spend more time with my family."

Products rarely address life goals directly, but understanding them helps explain why certain features feel meaningful to users while technically equivalent features don't. A financial planning app that frames goals as "securing your family's future" is speaking to life goals; one that frames them as "portfolio management" is not.

**2. End Goals** — Session-level task objectives
These are the specific outcomes users want to achieve in a given interaction with the product. End goals are what motivates users to open the app or visit the site.
- "Submit this expense report."
- "Find a flight to Chicago for Tuesday."
- "Get the Q3 revenue number."

Most product features and UX improvements target end goals. The test: "Did the user accomplish what they came to do?"

**3. Experience Goals** — Desired emotional states during interaction
These describe how users want to feel while using the product. Experience goals are often unstated by users but powerfully influence satisfaction and retention.
- "Feel in control."
- "Not feel stupid."
- "Feel like I'm making progress."
- "Not feel anxious about making a mistake."

Experience goals are the most frequently neglected in product design. A product can achieve excellent end goal support (users complete tasks) while systematically failing experience goals (users feel anxious or confused throughout). The result: technically competent products that users dislike.

The hierarchy: Life goals provide context; end goals define the feature requirements; experience goals define the interaction quality requirements.

## How to Implement
1. **Document all three goal types in your personas.** Life goals provide context for why users care; end goals define what they're trying to do; experience goals define how the interaction should feel.
2. **Use experience goals to write quality requirements.** "Users should feel confident they didn't make an error" is an experience goal that implies specific design requirements: confirmation messaging, undo availability, visible validation.
3. **Evaluate design options against all three goal types.** "This design helps users achieve the end goal (submit the form) but violates the experience goal (feel in control) because it provides no feedback during processing."
4. **Measure experience goal fulfillment in research.** Ask users not just "Did you complete the task?" (end goal) but "How did you feel while doing this?" and "Were there moments where you felt uncertain?" (experience goals).
5. **Use life goals in marketing and onboarding copy.** While product design primarily serves end and experience goals, marketing and onboarding connect product features to life goals — the deepest motivations.
6. **Defend experience goals in sprint planning.** Experience goal violations (a feature that feels stressful or confusing) often don't generate user complaints (they generate churn instead). Advocate for them explicitly.

## Sources
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley — Ch. 3: Modeling Users
- Cooper, A. & Reimann, R. — *About Face 2.0* (2003), Wiley
- Nielsen Norman Group — "User Goals in Design" (nngroup.com)
- Norman, D. — *Emotional Design* (2004), Basic Books — discusses visceral/behavioral/reflective levels
- Kahneman, D. — *Thinking, Fast and Slow* (2011) — experiencing self vs. remembering self distinction
