---
id: UX-600
title: "Missing User Feedback — AI Trap (Trustworthy Tenet, Guideline G15)"
category: AI/ML Interface Patterns
subcategory: AI Trust & Bias
tags: [ai-assistance, feedback, engagement, trust, self-determination]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "AI that doesn't accept user feedback forces a one-way relationship — users need voice to build trust and improve output"
---

# UX-600 — Missing User Feedback — AI Trap (Trustworthy Tenet, Guideline G15)

**Category:** AI/ML Interface Patterns · AI Trust & Bias
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ No feedback mechanism:
  ┌──────────────────────────────────────┐
  │  AI Content Recommendations          │
  │                                      │
  │  ┌──────────────┐ ┌──────────────┐  │
  │  │ Article A    │ │ Article B    │  │
  │  │ "10 Tips..." │ │ "How to..."  │  │
  │  └──────────────┘ └──────────────┘  │
  │  ┌──────────────┐ ┌──────────────┐  │
  │  │ Article C    │ │ Article D    │  │
  │  │ "Why You..." │ │ "Best of..." │  │
  │  └──────────────┘ └──────────────┘  │
  │                                      │
  │  (no way to say "more like A" or     │
  │   "less like C" — take it or leave)  │
  └──────────────────────────────────────┘

✓ Granular feedback at every touchpoint:
  ┌──────────────────────────────────────┐
  │  AI Content Recommendations          │
  │                                      │
  │  ┌──────────────────────────────┐    │
  │  │ Article A: "10 Tips..."     │    │
  │  │ [❤️ More] [👎 Less] [··· ]  │    │
  │  └──────────────────────────────┘    │
  │  ┌──────────────────────────────┐    │
  │  │ Article B: "How to..."      │    │
  │  │ [❤️ More] [👎 Less] [··· ]  │    │
  │  │  └─ [Not interested in       │    │
  │  │      this topic]             │    │
  │  │     [Already read this]      │    │
  │  │     [Content quality issue]  │    │
  │  └──────────────────────────────┘    │
  │                                      │
  │  ┌────────────────────────────────┐  │
  │  │ How are recommendations?      │  │
  │  │ 😞  😐  🙂  😀  🤩           │  │
  │  └────────────────────────────────┘  │
  └──────────────────────────────────────┘
```

---

## Context

This trap maps to **Microsoft Guideline G15: Encourage granular feedback** under the **Trustworthy** tenet. AI systems that don't provide mechanisms for users to express preferences during regular interaction miss the most valuable training signal available: direct human feedback telling the system what's working and what isn't.

This trap is closely related to Dumb AI (UX-596) but focuses on the *interface-level* problem: the absence of feedback affordances. Dumb AI addresses the *system-level* failure to learn from the feedback that does exist. Both traps often co-occur — a system with no feedback UI naturally can't learn from feedback.

## What & Why

AI interfaces fall into the Missing User Feedback trap when they offer no way for users to indicate preferences, rate output quality, or signal that the AI's behavior doesn't match their needs.

- **No per-item feedback** — Individual AI outputs (recommendations, suggestions, search results) have no feedback mechanism. The user can only engage or not engage — a weak, ambiguous signal.
- **Binary-only feedback** — The system offers thumbs up/thumbs down but nothing more granular. "I don't like this recommendation" doesn't tell the system *why* — was it the topic? The source? The timing? The format?
- **Feedback disconnected from context** — The only feedback mechanism is a survey sent days later, disconnected from the specific moment and content that prompted the reaction.
- **No preference expression** — The user can't tell the system "I prefer short articles over long ones" or "Show me more from this author" — there's no proactive preference input, only reactive signals.
- **Feedback feels futile** — Even when feedback mechanisms exist, if the user sees no change after providing feedback (see UX-601, Hidden Feedback Impact), they stop giving it.

**Real-world examples:**
- **Netflix** uses thumbs up/down plus a "Not for me" option — simple but functional per-item feedback
- **ChatGPT** provides thumbs up/down on every response with an optional text field for detail — good granularity
- **Spotify** uses hearts, hides, and "don't play this artist" — multiple levels of feedback granularity
- **Google Search** has almost no feedback mechanism on individual results, relying entirely on implicit signals (clicks, bounces)

## How to Implement

**Provide three feedback tiers:**

```jsx
function AIOutputFeedback({ itemId, onFeedback }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex items-center gap-1">
      {/* Tier 1: Quick binary */}
      <button
        onClick={() => onFeedback(itemId, { type: 'positive' })}
        className="p-1.5 hover:bg-green-50 rounded"
        aria-label="More like this"
      >
        👍
      </button>
      <button
        onClick={() => setExpanded(true)}
        className="p-1.5 hover:bg-red-50 rounded"
        aria-label="Less like this"
      >
        👎
      </button>

      {/* Tier 2: Reason selection */}
      {expanded && (
        <div className="ml-2 flex gap-1 flex-wrap">
          {['Not relevant', 'Already seen', 'Low quality', 'Wrong topic'].map(
            reason => (
              <button
                key={reason}
                onClick={() => {
                  onFeedback(itemId, { type: 'negative', reason });
                  setExpanded(false);
                }}
                className="text-xs px-2 py-1 bg-gray-100 rounded-full hover:bg-gray-200"
              >
                {reason}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}
```

**Design feedback that is:**
- **Low friction** — One tap for the common case (like/dislike). Additional detail is optional, never required.
- **Contextual** — The feedback mechanism appears next to the AI output it applies to, not in a separate location.
- **Granular** — Beyond binary, let users express *why* with pre-set reasons (faster than free text).
- **Non-blocking** — Giving feedback shouldn't interrupt the user's task. No modals, no required fields, no page redirects.

**Offer proactive preference setting** — Beyond reactive feedback, provide a preference surface where users can proactively tell the system what they want: topics of interest, preferred formats, frequency preferences, content types to avoid.

**Acknowledge feedback immediately** — When the user provides feedback, confirm receipt: "Got it — we'll show less of this." Even a micro-animation (checkmark, brief color change) validates the effort.

**Ask periodically, not constantly** — A persistent "Rate this!" prompt on every output creates fatigue. Ask for quality ratings at natural intervals (weekly, after milestones, after a batch of interactions) — not on every single item.

## Sources

- Shari Benko — AI UI Tenets and Traps (sharibenko.com/project/ai-ui-tenets-and-traps)
- Amershi, S., Weld, D., Vorvoreanu, M., et al. — Guidelines for Human-AI Interaction, CHI 2019 (Guideline G15)
- Medlock, M. & Herbst, S. — UI Tenets & Traps (uitraps.com)
- Stumpf, S., et al. — Interacting Meaningfully with Machine Learning Systems, CHI 2009
