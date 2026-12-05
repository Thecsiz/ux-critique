---
id: UX-491
title: "Plain Language: Replace Jargon with Clarity"
category: Reading Psychology
subcategory: UX Writing
tags: [plain-language, simplicity, readability]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "Microcopy and UX writing guide every user interaction — unclear text causes errors and abandonment"
---

# UX-491 — Plain Language: Replace Jargon with Clarity

**Category:** Reading Psychology · UX Writing
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
┌─────────────────────────────────────────────────────────┐
│ ✗ Jargon / technical:                                   │
│   "Configure your SSO IdP integration parameters"       │
│   "Instantiate a new entity record"                     │
│   "Your session token has expired"                      │
│                                                         │
│ ✓ Plain language:                                       │
│   "Connect your company's sign-in system"               │
│   "Create a new contact"                                │
│   "You've been signed out — log in again"               │
│                                                         │
│ Simple words for the concept, not the technical term.   │
└─────────────────────────────────────────────────────────┘
```

---

## Context

Plain language means using the simplest, most direct words that accurately convey the meaning — avoiding jargon, technical terms, and bureaucratic language. Plain language reduces cognitive processing effort and errors, and increases trust (cognitive fluency, UX-476).

## What & Why

The US government's Plain Language Act defines it as "communication that the audience can understand the first time they read or hear it." The same principle applies to software:

- **Jargon** (technical, domain, or internal): understood only by specialists
- **Bureaucratic language**: formal, passive, indirect
- **Plain language**: the word a user would use to describe the concept themselves

Plain language does NOT mean dumbing down — it means choosing the clearest way to express the same information.

## How to Implement

1. **User vocabulary test**: what words do users use when describing this feature in their own words? Use those.
2. **Replace technical terms**: "SSO" → "company sign-in"; "entity" → "contact"; "token" → [don't expose this to users at all].
3. **Active voice** — "You'll receive an email" not "An email will be sent.". Apply this consistently across all instances in the interface to build user expectations.
4. **Short words** — "use" not "utilize"; "help" not "facilitate"; "start" not "initiate.". Apply this consistently across all instances in the interface to build user expectations.
5. **Grade level targeting** — aim for 6th–8th grade reading level for most enterprise UI copy. Test labels with 5 representative users — if any misinterpret the meaning, revise.
6. **Proofread from a user's perspective** — would someone who just started using this product understand this?. Apply this consistently across all instances in the interface to build user expectations.

## Sources

- Nielsen Norman Group — Plain Language for the Web (nngroup.com)
- US Government — PlainLanguage.gov
