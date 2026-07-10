---
id: UX-605
title: "Expectation Mismatch — AI Trap (Understandable Tenet, Guideline G5)"
category: AI/ML Interface Patterns
subcategory: AI Trust & Bias
tags: [ai-assistance, mental-model, jakobs-law, familiarity, trust]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: felt
practicality_reason: "AI that violates social or cultural expectations feels alien — users reject systems that don't match their norms"
---

# UX-605 — Expectation Mismatch — AI Trap (Understandable Tenet, Guideline G5)

**Category:** AI/ML Interface Patterns · AI Trust & Bias
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Expectation mismatch — AI violates norms:
  ┌──────────────────────────────────────┐
  │  Customer Service Chat               │
  │                                      │
  │  User: My father just passed away.   │
  │        I need to close his account.  │
  │                                      │
  │  AI:   Great! 😊 I'd be happy to    │
  │        help with account closure!    │
  │        First, let me verify some     │
  │        details...                    │
  │                                      │
  │  (tone-deaf response to grief;       │
  │   violates basic social norms)       │
  └──────────────────────────────────────┘

✓ Socially appropriate response:
  ┌──────────────────────────────────────┐
  │  Customer Service Chat               │
  │                                      │
  │  User: My father just passed away.   │
  │        I need to close his account.  │
  │                                      │
  │  AI:   I'm sorry for your loss.      │
  │        I can help you with the       │
  │        account closure process.      │
  │                                      │
  │        Here's what you'll need:      │
  │        • Death certificate           │
  │        • Proof of relationship       │
  │                                      │
  │        Would you prefer to speak     │
  │        with a person for this?       │
  │        [ Yes, connect me ]           │
  │        [ Continue with AI ]          │
  └──────────────────────────────────────┘
```

---

## Context

This trap maps to **Microsoft Guideline G5: Match relevant social norms** under the **Understandable** tenet. Users bring social and cultural expectations to every interaction — expectations about tone, formality, emotional sensitivity, conversational norms, and appropriate behavior. When an AI system violates these expectations, the experience feels jarring, disrespectful, or uncanny.

This is distinct from the broader concept of "user expectations" in traditional UX (which focuses on interface conventions and interaction patterns). Expectation Mismatch in AI specifically addresses the social, cultural, and emotional norms that AI systems frequently violate because they lack social intelligence.

## What & Why

AI interfaces fall into the Expectation Mismatch trap when their behavior doesn't align with the social and cultural norms users expect.

- **Tonal mismatch** — Overly casual in professional contexts, overly formal in casual ones, or inappropriately upbeat during sensitive topics (bereavement, medical emergencies, financial hardship).
- **Cultural blindness** — The AI assumes Western norms for name formats, date formats, family structures, or conversational conventions. It addresses users by first name in cultures where that's disrespectful, or uses idioms that don't translate.
- **Anthropomorphization overreach** — The AI claims to have emotions, preferences, or experiences it doesn't have ("I feel strongly that..."), creating an uncanny valley that erodes trust.
- **Pace and turn-taking violations** — The AI responds too quickly (feels robotic) or too slowly (feels broken), or doesn't respect conversational pauses where the user is thinking.
- **Inappropriate autonomy claims** — The AI says "I decided" or "I think" in contexts where users expect transparent, algorithmic processing rather than autonomous judgment.

**Real-world examples:**
- **Microsoft's Tay chatbot** infamously adopted toxic language from social media interactions, violating every social norm within hours
- **Google's LaMDA** sparked controversy when an engineer claimed it was sentient — illustrating how anthropomorphized AI creates expectation confusion
- **Replika** carefully calibrates emotional tone based on conversation context, matching empathy levels to user needs — strong pattern
- **Banking chatbots** frequently use overly casual language ("Hey there! 👋") for serious financial matters, creating dissonance

## How to Implement

**Detect emotional context and adjust tone:**

```jsx
const toneProfiles = {
  neutral: {
    greeting: 'Hello',
    acknowledgment: 'I understand.',
    closing: 'Is there anything else I can help with?',
  },
  sensitive: {
    greeting: 'Hello',
    acknowledgment: "I'm sorry to hear that.",
    closing: 'Take your time. I\'m here when you need me.',
    offerHuman: true,
  },
  celebratory: {
    greeting: 'Congratulations!',
    acknowledgment: "That's great news.",
    closing: 'Enjoy the moment!',
  },
};

function getToneProfile(context) {
  const sensitiveKeywords = [
    'passed away', 'died', 'death', 'cancer',
    'emergency', 'lost my', 'fired', 'bankruptcy'
  ];
  if (sensitiveKeywords.some(k => context.toLowerCase().includes(k))) {
    return toneProfiles.sensitive;
  }
  return toneProfiles.neutral;
}
```

**Calibrate social expectations by domain:**
- **Healthcare**: Clinical, empathetic, never dismissive, always offer human escalation
- **Finance**: Professional, precise, never frivolous about money matters
- **Social/Consumer**: Can be warmer, more casual, but never presumptuous
- **Customer service**: Match the customer's emotional state, never minimize their concern

**Avoid the uncanny valley:**
- Don't claim emotions the AI doesn't have
- Use "I can help with" rather than "I want to help" — frames capability, not desire
- Disclose AI nature upfront: "I'm an AI assistant" rather than pretending to be human
- Never use first-person emotional language ("I feel", "I believe") in high-stakes contexts

**Respect cultural differences** — Provide locale-aware behavior: name formatting (family name first vs. last), formality levels (tu/vous, 敬語), date/time formats, and conversational pacing. Default to formal when culture is unknown.

**Offer human escalation for sensitive topics** — When the conversation involves grief, health crises, domestic situations, or other sensitive topics, proactively offer to connect the user with a human. Don't make them ask for it.

**Test with diverse user groups** — Social norms vary by age, culture, region, and individual. Test AI behavior with demographically diverse user panels to catch mismatches early.

## Sources

- Shari Benko — AI UI Tenets and Traps (sharibenko.com/project/ai-ui-tenets-and-traps)
- Amershi, S., Weld, D., Vorvoreanu, M., et al. — Guidelines for Human-AI Interaction, CHI 2019 (Guideline G5)
- Medlock, M. & Herbst, S. — UI Tenets & Traps (uitraps.com)
- Nass, C. & Moon, Y. — Machines and Mindlessness: Social Responses to Computers, Journal of Social Issues, 2000
