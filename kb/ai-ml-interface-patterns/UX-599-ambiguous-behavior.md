---
id: UX-599
title: "Ambiguous Behavior — AI Trap (Trustworthy Tenet, Guideline G11)"
category: AI/ML Interface Patterns
subcategory: AI Transparency
tags: [ai-assistance, transparency, mental-model, trust, feedback]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Users who don't understand why the AI did something can't predict what it will do next — explainability is table stakes"
---

# UX-599 — Ambiguous Behavior — AI Trap (Trustworthy Tenet, Guideline G11)

**Category:** AI/ML Interface Patterns · AI Transparency
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ No explanation — opaque decision:
  ┌──────────────────────────────────────┐
  │  Loan Application                    │
  │                                      │
  │  ❌ Application Denied               │
  │                                      │
  │  Your application has been           │
  │  reviewed and was not approved.      │
  │                                      │
  │  (why? what factors? what can        │
  │   the user change?)                  │
  └──────────────────────────────────────┘

✓ Transparent reasoning:
  ┌──────────────────────────────────────┐
  │  Loan Application                    │
  │                                      │
  │  ❌ Application Not Approved          │
  │                                      │
  │  Key factors in this decision:       │
  │  ┌────────────────────────────────┐  │
  │  │ ■■■■■■■■░░ Credit utilization │  │
  │  │            73% (target: <30%) │  │
  │  │ ■■■■■░░░░░ Account age        │  │
  │  │            2.1 yrs (avg: 5+)  │  │
  │  │ ■■░░░░░░░░ Recent inquiries   │  │
  │  │            4 in 6 months      │  │
  │  └────────────────────────────────┘  │
  │                                      │
  │  What you can do:                    │
  │  • Pay down balances below 30%       │
  │  • Wait 6+ months before reapplying  │
  │  [Learn more about scoring factors]  │
  └──────────────────────────────────────┘
```

---

## Context

This trap maps to **Microsoft Guideline G11: Make clear why the system did what it did** under the **Trustworthy** tenet. When an AI system takes an action, makes a recommendation, or renders a decision without explaining its reasoning, users cannot build accurate mental models. They can't predict future behavior, can't identify errors in the system's logic, and can't take corrective action.

Explainability has become a regulatory requirement in many domains. The EU AI Act, GDPR's "right to explanation," and US financial regulations (Equal Credit Opportunity Act) all require that AI-driven decisions affecting individuals must be explainable.

## What & Why

AI interfaces fall into the Ambiguous Behavior trap when they present AI decisions as final pronouncements with no insight into the reasoning process.

- **Black box decisions** — The AI makes a classification, recommendation, or prediction and shows only the result. "Denied." "Recommended." "Flagged." No reasoning, no factors, no weights.
- **Vague explanations** — The system offers a token explanation that doesn't actually clarify: "Based on multiple factors" or "Our algorithm determined this was the best match." These are non-explanations.
- **Missing counterfactuals** — The user can't determine what would need to change to get a different result. "What would I need to do to be approved?" has no answer in the interface.
- **Inconsistent outcomes without reasoning** — Two seemingly similar inputs produce different AI outputs, and the user has no way to understand why (e.g., two similar job candidates get different AI screening scores).

**Real-world examples:**
- **Credit-score monitoring products** can show contributing factors (high utilization, short history) — effective explainability that helps users take action
- **YouTube's "Why this ad?"** button explains ad targeting criteria — basic but functional transparency
- **Amazon's "Why recommended?"** shows "Because you purchased X" — clear causal link between user behavior and output
- **Many hiring AI tools** have faced legal challenges for providing no explanation for candidate screening decisions

## How to Implement

**Show top contributing factors with relative weight:**

```jsx
function AIDecisionExplanation({ decision, factors, actions }) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold">{decision.title}</h3>
        <p className="text-gray-600">{decision.summary}</p>
      </div>

      <div>
        <h4 className="text-sm font-medium text-gray-500 uppercase">
          Key factors
        </h4>
        <ul className="mt-2 space-y-2">
          {factors.map(factor => (
            <li key={factor.id} className="flex items-center gap-3">
              <div className="w-32 h-2 bg-gray-200 rounded-full">
                <div
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${factor.weight}%` }}
                />
              </div>
              <span className="text-sm">
                {factor.name}: {factor.value}
                {factor.target && (
                  <span className="text-gray-400">
                    {' '}(target: {factor.target})
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {actions.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-gray-500 uppercase">
            What you can do
          </h4>
          <ul className="mt-2 space-y-1">
            {actions.map((action, i) => (
              <li key={i} className="text-sm flex gap-2">
                <span>•</span>
                <span>{action}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
```

**Layer explanations by audience:**
1. **Inline summary** — One sentence: "Recommended because you frequently read articles about machine learning"
2. **Expanded detail** — Top 3-5 factors with weights, accessible on click/tap
3. **Full transparency** — Technical details for power users (feature importance, model version, data sources)

**Provide counterfactual explanations** — "If your credit utilization were below 30%, this would likely be approved." Counterfactuals are the most actionable form of explanation because they tell users what to change.

**Explain in the user's language** — Technical factor names ("feature_loan_dti_ratio: 0.42") must be translated to human terms ("Your debt-to-income ratio is 42%, which is above the recommended 36%").

**Show reasoning for positive outcomes too** — Don't just explain denials and errors. Explain why something was recommended, approved, or ranked highly. This builds calibrated trust rather than only explaining failures.

**Timestamp explanations** — AI reasoning can change as models update. Include "as of [date]" so users know the explanation reflects a specific point in time.

## Sources

- Shari Benko — AI UI Tenets and Traps (sharibenko.com/project/ai-ui-tenets-and-traps)
- Amershi, S., Weld, D., Vorvoreanu, M., et al. — Guidelines for Human-AI Interaction, CHI 2019 (Guideline G11)
- Medlock, M. & Herbst, S. — UI Tenets & Traps (uitraps.com)
- Liao, Q.V., Gruen, D., Miller, S. — Questioning the AI: Informing Design Practices for Explainable AI User Experiences, CHI 2020
