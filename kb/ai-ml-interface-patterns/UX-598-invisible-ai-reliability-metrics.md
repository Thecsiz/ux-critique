---
id: UX-598
title: "Invisible AI Reliability Metrics — AI Trap (Trustworthy Tenet, Guideline G2)"
category: AI/ML Interface Patterns
subcategory: AI Transparency
tags: [ai-assistance, trust, transparency, feedback, metrics]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Users can't calibrate their trust without knowing how confident the AI is — confidence display prevents over-reliance"
---

# UX-598 — Invisible AI Reliability Metrics — AI Trap (Trustworthy Tenet, Guideline G2)

**Category:** AI/ML Interface Patterns · AI Transparency
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ No confidence indication:
  ┌──────────────────────────────────────┐
  │  Medical Image Analysis              │
  │                                      │
  │  Result: No abnormalities detected   │
  │                                      │
  │  (is this 99% certain or 51%?        │
  │   user has no way to calibrate       │
  │   their trust in this result)        │
  └──────────────────────────────────────┘

✓ Confidence clearly communicated:
  ┌──────────────────────────────────────┐
  │  Medical Image Analysis              │
  │                                      │
  │  Result: No abnormalities detected   │
  │  ━━━━━━━━━━━━━━━━━━━━ 94% confident │
  │                                      │
  │  ┌────────────────────────────────┐  │
  │  │ What this means:               │  │
  │  │ ● High confidence (>90%)       │  │
  │  │   Consistent with normal       │  │
  │  │                                │  │
  │  │ ⚠ Areas of lower certainty:   │  │
  │  │   • Upper-left quadrant (78%)  │  │
  │  │     [View region]              │  │
  │  └────────────────────────────────┘  │
  │                                      │
  │  Model: v3.2 · Accuracy: 96.1%      │
  │  [View model details]               │
  └──────────────────────────────────────┘
```

---

## Context

This trap maps to **Microsoft Guideline G2: Make clear how well the system can do what it can do** under the **Trustworthy** tenet. AI outputs are probabilistic — they carry varying degrees of certainty. When the interface presents AI results as binary (yes/no, here's the answer) without indicating confidence, users either over-trust weak predictions or under-trust strong ones.

This is distinct from Hidden AI Abilities (UX-597), which addresses *what* the AI can do. Invisible AI Reliability Metrics addresses *how well* the AI performs — its accuracy, confidence, and the conditions under which it's more or less reliable.

## What & Why

AI interfaces fall into this trap when they present AI output without any indication of the system's confidence, accuracy, or reliability context.

- **Binary presentation of probabilistic output** — The AI classifies an email as "spam" or "not spam" without showing the 65% vs. 99% confidence behind those classifications. The user treats both with equal certainty.
- **No accuracy context** — The AI diagnoses a medical image but doesn't disclose the model's overall accuracy rate, false positive rate, or the types of conditions where it performs poorly.
- **Uniform confidence styling** — All AI suggestions look identical regardless of the system's internal confidence score. A suggestion the model is 95% confident about looks the same as one at 55%.
- **No degradation indicators** — The AI's performance drops under certain conditions (poor input data, edge cases, domain shift), but the interface doesn't warn users when these conditions exist.

**Real-world examples:**
- **Weather apps** do this well — showing "80% chance of rain" rather than just "rain expected"
- **Google Search** shows confidence implicitly through featured snippets (high confidence) vs. regular results (lower certainty)
- **Self-driving cars** display a confidence/readiness indicator for autonomous mode, communicating when the system is less certain about road conditions
- **Medical AI tools** like PathAI show confidence heatmaps overlaid on tissue samples, highlighting regions of uncertainty

## How to Implement

**Visual confidence indicators scaled to context:**

```jsx
function ConfidenceIndicator({ score, label }) {
  const level = score >= 90 ? 'high' : score >= 70 ? 'medium' : 'low';
  const colors = {
    high: 'bg-green-500',
    medium: 'bg-yellow-500',
    low: 'bg-red-400'
  };
  const labels = {
    high: 'High confidence',
    medium: 'Moderate confidence',
    low: 'Low confidence — review recommended'
  };

  return (
    <div className="flex items-center gap-2">
      <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${colors[level]}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className="text-sm text-gray-600">
        {labels[level]} ({score}%)
      </span>
      {level === 'low' && (
        <span className="text-xs text-red-500" role="alert">
          ⚠ Consider manual review
        </span>
      )}
    </div>
  );
}
```

**Match confidence display to decision stakes:**
- **Low stakes** (content recommendations, autocomplete): Subtle indicators — font weight, opacity, or ordering by confidence
- **Medium stakes** (email classification, scheduling suggestions): Explicit confidence labels ("Likely spam — 87%")
- **High stakes** (medical, financial, legal): Detailed confidence with breakdown, limitations, and recommended human review thresholds

**Show when confidence degrades** — If the AI receives ambiguous input, is operating outside its training distribution, or has limited data, explicitly warn: "This prediction is less reliable because [reason]."

**Provide model-level stats** — Make overall accuracy, precision, and recall accessible (not necessarily prominent, but findable). Power users and domain experts need this to calibrate trust.

**Differentiate visual styling by confidence level** — High-confidence AI suggestions should look more assertive (bolder, more prominent). Low-confidence suggestions should look more tentative (lighter, with qualifiers).

**Never round up uncertainty** — If the model is 51% confident, don't present the result as definitive. Use language like "slightly more likely" or "possible" rather than assertive language.

## Sources

- Shari Benko — AI UI Tenets and Traps (sharibenko.com/project/ai-ui-tenets-and-traps)
- Amershi, S., Weld, D., Vorvoreanu, M., et al. — Guidelines for Human-AI Interaction, CHI 2019 (Guideline G2)
- Medlock, M. & Herbst, S. — UI Tenets & Traps (uitraps.com)
- Yin, M., Wortman Vaughan, J., Wallach, H. — Understanding the Effect of Accuracy on Trust in Machine Learning Models, CHI 2019
