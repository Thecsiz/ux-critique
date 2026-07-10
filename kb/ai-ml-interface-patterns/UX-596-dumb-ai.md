---
id: UX-596
title: "Dumb AI — AI Trap (Smart Tenet, Guideline G13)"
category: AI/ML Interface Patterns
subcategory: AI Adaptation
tags: [ai-assistance, habit-formation, feedback, engagement, iteration]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "AI that never improves from interaction trains users to stop giving feedback — a death spiral for AI products"
---

# UX-596 — Dumb AI — AI Trap (Smart Tenet, Guideline G13)

**Category:** AI/ML Interface Patterns · AI Adaptation
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Dumb AI — never learns:
  ┌──────────────────────────────────────┐
  │  Music Recommendations               │
  │                                      │
  │  ♪ Country Roads       [ 👎 Skip ]  │
  │  ♪ Achy Breaky Heart   [ 👎 Skip ]  │
  │  ♪ Jolene              [ 👎 Skip ]  │
  │  ♪ Ring of Fire        [ 👎 Skip ]  │
  │                                      │
  │  (user has skipped 200+ country      │
  │   songs, AI keeps recommending them) │
  └──────────────────────────────────────┘

✓ AI learns from behavior over time:
  ┌──────────────────────────────────────┐
  │  Music Recommendations               │
  │                                      │
  │  ♪ Bohemian Rhapsody   [ ❤️ ] [→]  │
  │  ♪ Stairway to Heaven  [ ❤️ ] [→]  │
  │  ♪ Hotel California    [ ❤️ ] [→]  │
  │                                      │
  │  ┌────────────────────────────────┐  │
  │  │ 📈 Learning from your taste   │  │
  │  │ Reduced country suggestions   │  │
  │  │ by 90% based on your skips.   │  │
  │  │ Added more classic rock.      │  │
  │  └────────────────────────────────┘  │
  └──────────────────────────────────────┘
```

---

## Context

This trap maps to **Microsoft Guideline G13: Learn from user behavior** under the **Smart** tenet. An AI system that never adapts based on user interactions — whether explicit feedback (thumbs up/down, corrections) or implicit signals (skips, ignores, time-on-task) — stagnates. Users quickly realize the AI isn't learning and stop engaging with it, creating a negative feedback loop where the AI has even less data to improve.

The Smart tenet is one of three new tenets Benko introduced specifically for AI (alongside Trustworthy and Unbiased). It addresses the unique expectation users have of AI systems: they should get smarter over time.

## What & Why

AI interfaces fall into the Dumb AI trap when they have no mechanism to incorporate user signals into future behavior, or when they do learn but so slowly that users can't perceive the improvement.

- **No learning from implicit signals** — The user consistently ignores, skips, or dismisses certain types of suggestions, but the system keeps showing them. Skipping is feedback — the system should be listening.
- **No learning from explicit feedback** — The user rates, corrects, or annotates AI output, but future output shows no improvement. This is the fastest way to kill user investment in providing feedback.
- **Cold restart after updates** — Model retraining or updates reset personalization, forcing users to re-teach preferences from scratch. Prior learning is lost.
- **Static recommendations** — The same suggestions appear week after week regardless of what the user has done, consumed, or achieved. No temporal awareness.
- **No learning across contexts** — The AI learns preferences in one domain (email) but doesn't apply relevant signals to related domains (calendar scheduling) within the same product.

**Real-world examples:**
- **Spotify** excels here — Discover Weekly visibly evolves based on listening patterns, and users can see the connection between their behavior and recommendations
- **YouTube** learns from watch history but sometimes gets stuck in recommendation loops, re-suggesting content the user has already watched
- **Siri** was widely criticized for years for not improving with use — the same queries produced the same mediocre results regardless of correction history
- **Amazon** recommendations learn well from purchase history but struggle with gift purchases (the user buys a baby item once and gets baby recommendations for months)

## How to Implement

**Capture multiple feedback signals:**

```jsx
function AIRecommendationCard({ item, onFeedback }) {
  return (
    <div className="flex items-center justify-between p-3 border rounded">
      <div>
        <p className="font-medium">{item.title}</p>
        <p className="text-sm text-gray-500">{item.reason}</p>
      </div>
      <div className="flex gap-1">
        {/* Explicit feedback */}
        <button
          onClick={() => onFeedback(item.id, 'like')}
          aria-label="More like this"
          className="p-2 hover:bg-green-50 rounded"
        >
          👍
        </button>
        <button
          onClick={() => onFeedback(item.id, 'dislike')}
          aria-label="Less like this"
          className="p-2 hover:bg-red-50 rounded"
        >
          👎
        </button>
        <button
          onClick={() => onFeedback(item.id, 'not-relevant')}
          aria-label="Not relevant"
          className="p-2 hover:bg-gray-50 rounded text-sm"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
```

**Design a multi-signal learning pipeline:**
- **Implicit signals:** Time spent, scroll depth, skips, dismissals, re-visits, completion rates
- **Explicit signals:** Thumbs up/down, star ratings, corrections, "more/less like this"
- **Behavioral signals:** What the user does *after* an AI suggestion (follow it? modify it? ignore it?)

**Show learning progress** — Periodically surface evidence that the AI is adapting: "Based on your recent activity, we've adjusted your recommendations." This closes the feedback loop and motivates continued engagement (see UX-601, Hidden Feedback Impact).

**Preserve learning across updates** — When retraining models, carry forward personalization signals. If a full reset is unavoidable, notify the user and offer to re-import their preference history.

**Weight recent behavior higher** — User preferences change over time. A user who loved cooking content last year may have shifted to fitness. Use time-decay weighting so recent signals matter more than old ones.

**Provide "this was a one-time thing" controls** — Let users flag purchases, views, or interactions as atypical so the AI doesn't over-index on anomalous behavior (gift purchases, research for someone else).

## Sources

- Shari Benko — AI UI Tenets and Traps (sharibenko.com/project/ai-ui-tenets-and-traps)
- Amershi, S., Weld, D., Vorvoreanu, M., et al. — Guidelines for Human-AI Interaction, CHI 2019 (Guideline G13)
- Medlock, M. & Herbst, S. — UI Tenets & Traps (uitraps.com)
- Krause, M., et al. — A Playful Game Changer: Fostering Student Retention through Gamification, ACM L@S 2015
