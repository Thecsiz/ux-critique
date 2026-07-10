---
id: UX-120
title: Jakob's Law — Leverage Familiar Patterns From Other Products
category: Cognitive Psychology
subcategory: Mental Models
tags: [jakobs-law, familiarity, consistency, mental-model]
practicality: 5
wireframe: true
implementation_type: prose
verifiability: checkable
practicality_reason: "Mental model alignment determines whether users can predict system behavior — applies to all products"
related:
  - id: UX-342
    type: complements
  - id: UX-181
    type: complements
  - id: UX-106
    type: complements
  - id: UX-101
    type: complements
---

# UX-120 — Jakob's Law — Leverage Familiar Patterns From Other Products

**Category:** Cognitive Psychology · Mental Models & Schema
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ INCORRECT — Novel patterns where conventions exist
┌──────────────────────────────────────────────────────────────┐
│  NAVIGATION: [Explore] [Discover] [Your Space] [Pulse] [Me] │
│  SEARCH: Type to illuminate…                                 │
│  SAVE: ♥ Bookmark to collection                             │
└──────────────────────────────────────────────────────────────┘
  (Novel labels for standard functions — forces relearning)

✓ CORRECT — Familiar patterns with minimal relearning cost
┌──────────────────────────────────────────────────────────────┐
│  [Home] [Search] [Notifications] [Messages] [Profile ▾]     │
│  ─────────────────────────────────────────────────────────  │
│  🔍 Search…                              [☆ Save] [Share]   │
└──────────────────────────────────────────────────────────────┘
  (Matches user's existing mental model from other apps)
```

---

## Context
Apply when designing navigation structure, core interaction patterns, icon usage, and terminology choices. Most critical for new products entering established categories (e-commerce, productivity, social, finance). Also applies when redesigning existing products — avoid changing familiar patterns without strong evidence of benefit.

## What & Why
Jakob Nielsen's law, formalized in *Usability Engineering* (1993) and later popularized via lawsofux.com, states: **"Users spend most of their time on other sites. This means that users prefer your site to work the same way as all the other sites they already know."**

The cognitive mechanism is schema transfer: when a product matches patterns from other products the user already knows, they can apply existing mental models without learning new ones. When products deviate from conventions without providing clear advantages, they force unnecessary relearning — increasing cognitive load and error rates.

The research basis: Hick's Law shows that decision time increases with option novelty; Miller's work on chunking shows existing schemas enable faster processing. Both predict that familiar patterns reduce cognitive overhead.

This law is frequently misunderstood as "never innovate." That is not the implication. The implication is: **innovate where it creates genuine user value, follow convention everywhere else.** The shopping cart metaphor, the hamburger menu icon, the star for favorites, the magnifying glass for search — these conventions have been learned by billions of users. Replacing them with novel alternatives forces every user to relearn, with no benefit beyond designer distinctiveness.

The cost of convention-breaking compounds: the more your product deviates from conventions, the longer onboarding takes, the higher support costs climb, and the more users bounce before they understand what you're offering.

## How to Implement
1. **Audit your UI against category conventions.** For your product category (e-commerce, SaaS, mobile app, etc.), identify the standard patterns for navigation, search, content creation, and saving. Default to them.
2. **Use standard iconography.** Home = house, Search = magnifying glass, Settings = gear, Profile = person, Notifications = bell. Don't invent new icons for established concepts.
3. **Follow platform conventions.** iOS and Android have HIG and Material Design guidelines respectively. Following them means users arrive with pre-built mental models.
4. **Apply familiar terminology.** "Save," "Delete," "Share," "Edit" are established. Branded replacements ("Stash," "Zap," "Beam") add relearning cost with no usability benefit.
5. **Reserve novelty for your core differentiator.** If your product's value is in a new interaction paradigm, invest in teaching that one thing. Don't add novelty everywhere.
6. **Validate deviations with usability testing.** If you believe a novel pattern is genuinely better, test it. Confirmation bias is real; your novel pattern is probably harder, not better.

## Sources
- Nielsen, J. — "Jakob's Law of Internet User Experience" (nngroup.com, 2000)
- Nielsen, J. — *Usability Engineering* (1993), Academic Press
- Laws of UX — "Jakob's Law" (lawsofux.com)
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
- Norman, D. — *The Design of Everyday Things* (2013), Basic Books
