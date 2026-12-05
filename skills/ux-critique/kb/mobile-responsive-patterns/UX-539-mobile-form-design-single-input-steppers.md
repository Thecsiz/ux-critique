---
id: UX-539
title: "Mobile Form Design — Single-Input Steppers Over Long Scrolling Forms"
category: Mobile & Responsive Patterns
subcategory: Mobile Forms
tags: [mobile, forms, multi-step-form, form-layout]
practicality: 5
wireframe: true
implementation_type: code
verifiability: checkable
practicality_reason: "Long forms are the #1 mobile conversion killer — steppers consistently outperform scrolling forms on phones"
---

# UX-539 — Mobile Form Design — Single-Input Steppers Over Long Scrolling Forms

**Category:** Mobile & Responsive Patterns · Mobile Forms
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Long scrolling form (avoid on mobile)
┌───────────────────────┐
│ Full Name             │
│ [___________________] │
│ Email                 │
│ [___________________] │
│ Phone                 │
│ [___________________] │
│ Address Line 1        │
│ [___________________] │
│ Address Line 2        │  ← Keyboard covers lower fields
│ [___________________] │  ← User can't see submit button
│ City                  │
│ [___________________] │
│ [ Submit ]            │  ← Hidden behind keyboard
└───────────────────────┘

Single-input stepper (preferred)
┌───────────────────────┐
│ Step 1 of 4  ●●○○     │
│                       │
│ What's your name?     │
│                       │
│ [___________________] │
│                       │
│                       │
│                       │
│ ┌───────────────────┐ │
│ │      Next →       │ │
│ └───────────────────┘ │
│ ← Back                │
└───────────────────────┘
```

---

## Context

On mobile, long scrolling forms are hostile to users. The virtual keyboard consumes 40–60% of the screen, hiding fields below the current input. Users lose context about which field they're filling and can't see the submit button. Scroll position jumps unpredictably as fields gain and lose focus. Baymard Institute found that checkout abandonment rates are 17% higher on mobile than desktop, and form friction is the primary cause.

Single-input steppers — showing one question per screen with a clear progress indicator — solve these problems. Each step gets the full screen: a clear question, a single input, and a large next button. The keyboard is always visible and appropriate (email keyboard for email, number pad for phone, etc.). Users feel progress at each step rather than dread at a wall of fields.

Luke Wroblewski's research at Google showed that multi-step mobile forms can reduce completion time by 10–15% and reduce error rates significantly, because users focus on one task at a time. The perceived effort is lower even when the actual number of fields is the same.

## What & Why

- **One question per screen** — Each step should ask for one piece of information (or one tightly related group, like first name + last name).
- **Progress indicator at the top** — Show step count (Step 2 of 5) or a segmented progress bar. Users need to know how much is left.
- **Appropriate keyboard type** — Set `inputMode` or `type` to trigger the right keyboard: `email`, `tel`, `numeric`, `url`. This alone reduces input errors by 30%+.
- **Enable autofill** — Use `autocomplete` attributes (`name`, `email`, `tel`, `street-address`, `postal-code`) so the browser or OS can pre-fill fields.
- **Large, full-width action buttons** — The "Next" button should be at the bottom of the screen, sized for thumb tapping (min 48dp height, full width on mobile).
- **Allow backward navigation** — Users must be able to go back and edit previous answers without losing data.
- **Validate inline per step** — Don't wait until the end to show errors. Validate each field before allowing the user to proceed to the next step.

## How to Implement

```tsx
// React stepper form pattern
const steps = [
  { label: "What's your name?", field: "name", type: "text", autoComplete: "name" },
  { label: "What's your email?", field: "email", type: "email", autoComplete: "email" },
  { label: "Phone number", field: "phone", type: "tel", autoComplete: "tel" },
  { label: "Your zip code", field: "zip", type: "text", inputMode: "numeric", autoComplete: "postal-code" },
];

function MobileStepper() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({});
  const current = steps[step];

  return (
    <div className="flex flex-col min-h-screen p-6">
      {/* Progress */}
      <div className="flex gap-1 mb-8">
        {steps.map((_, i) => (
          <div key={i} className={`h-1 flex-1 rounded-full ${
            i <= step ? 'bg-blue-600' : 'bg-gray-200'
          }`} />
        ))}
      </div>

      {/* Question */}
      <label className="text-2xl font-semibold mb-4">{current.label}</label>
      <input
        type={current.type}
        inputMode={current.inputMode}
        autoComplete={current.autoComplete}
        value={data[current.field] || ''}
        onChange={(e) => setData({ ...data, [current.field]: e.target.value })}
        className="text-lg p-4 border rounded-lg w-full"
        autoFocus
      />

      {/* Actions — pinned to bottom */}
      <div className="mt-auto pt-6">
        <button
          onClick={() => setStep(step + 1)}
          className="w-full py-4 bg-blue-600 text-white rounded-lg text-lg font-medium"
        >
          {step < steps.length - 1 ? 'Next' : 'Submit'}
        </button>
        {step > 0 && (
          <button
            onClick={() => setStep(step - 1)}
            className="w-full py-3 text-blue-600 mt-2"
          >
            ← Back
          </button>
        )}
      </div>
    </div>
  );
}
```

Key details:
1. **Auto-focus the input** on each step so the keyboard appears immediately.
2. **Store all data in state** so back navigation preserves previous answers.
3. **Use `inputMode="numeric"`** for zip codes and other numeric-but-not-number fields (avoids the spinner buttons of `type="number"`).

## Sources

- Baymard Institute — "Mobile Checkout Usability" (baymard.com/research/checkout-usability)
- Luke Wroblewski — "Mobile Input Types" (lukew.com)
- Google Web Fundamentals — "Create Amazing Forms" (web.dev/learn/forms)
- Adam Silver — *Form Design Patterns* (Smashing Magazine, 2018)
