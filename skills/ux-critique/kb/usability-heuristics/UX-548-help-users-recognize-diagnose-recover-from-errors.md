---
id: UX-548
title: "Help Users Recognize, Diagnose, and Recover from Errors (Nielsen Heuristic #9)"
category: Usability Heuristics
subcategory: Error Recovery
tags: [error-messages, error-recovery, plain-language, heuristic-evaluation, microcopy]
practicality: 5
wireframe: true
implementation_type: code
verifiability: checkable
practicality_reason: "Every system produces errors — how they're communicated determines whether users recover or abandon"
---

# UX-548 — Help Users Recognize, Diagnose, and Recover from Errors (Nielsen Heuristic #9)

**Category:** Usability Heuristics · Error Recovery
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Unhelpful error message:
  ┌──────────────────────────────────┐
  │  ⚠ Error 422                     │
  │  Unprocessable Entity            │
  │                                  │
  │  [ OK ]                          │
  └──────────────────────────────────┘

✓ Actionable error message:
  ┌──────────────────────────────────┐
  │  ✕ Payment failed                │
  │                                  │
  │  Your card ending in 4242 was    │
  │  declined. This usually means    │
  │  insufficient funds or an        │
  │  expired card.                   │
  │                                  │
  │  [ Try Another Card ]            │
  │  [ Contact Your Bank ↗ ]         │
  └──────────────────────────────────┘
```

---

## Context

Nielsen's Heuristic #9 states: "Error messages should be expressed in plain language (no error codes), precisely indicate the problem, and constructively suggest a solution." This heuristic addresses the moment when prevention has failed and the user is facing an error.

Most error messages in production software fail all three criteria. They use technical jargon ("Error 422", "NullPointerException"), describe the problem vaguely ("Something went wrong"), and offer no recovery path ("OK" as the only action). Each of these failures compounds the user's frustration and helplessness.

The cost of bad error messages is measurable. Research by the Baymard Institute found that 27% of users who encounter an unclear error message during checkout abandon their cart entirely. In enterprise software, unclear errors generate support tickets — each one costing $15-50 in support labor. Good error messages are one of the highest-ROI investments in user experience.

## What & Why

An effective error message answers three questions: **What happened?** (recognition), **Why did it happen?** (diagnosis), and **What can I do about it?** (recovery).

- **Plain language, not error codes** — "Your session has expired" not "Error 401: Unauthorized". Technical codes can appear in a secondary position for support purposes, but the primary message must be human-readable. Write error messages at an 8th-grade reading level.
- **Specific, not generic** — "The email address 'john@gmial.com' is not valid" not "Invalid input". Name the specific field, the specific value (when safe to display), and the specific rule that was violated. Generic messages force users to guess what went wrong.
- **Constructive, with a clear action** — Every error message should include at least one actionable next step. "Try again", "Use a different card", "Contact support", "Check your connection". The action should be a button or link, not just text. If there are multiple recovery paths, list them in order of likelihood.
- **Positioned at the point of error** — Inline field errors should appear next to the field that has the problem. Don't show a single banner at the top of a long form — the user has to hunt for which field is wrong. Scroll to and focus the first erroring field on submission.
- **Visually distinct** — Error states should use red or danger colors with an icon (⚠ or ✕) for instant recognition. But rely on more than color alone for accessibility — include an icon and text. Use `role="alert"` or `aria-live="assertive"` for screen reader announcement.
- **Persistent until resolved** — Don't auto-dismiss error messages. They should remain visible until the user takes action or the error condition is resolved. Auto-dismissing errors forces users to remember what went wrong.

## How to Implement

```jsx
function InlineError({ fieldId, message }) {
  return (
    <p
      id={`${fieldId}-error`}
      role="alert"
      className="mt-1 text-sm text-red-600 flex items-center gap-1"
    >
      <AlertCircle size={14} aria-hidden />
      {message}
    </p>
  );
}

function FormField({ id, label, error, children }) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && <InlineError fieldId={id} message={error} />}
    </div>
  );
}
```

```jsx
function PaymentError({ error, onRetry, onChangeCard }) {
  const messages = {
    card_declined: {
      title: 'Payment declined',
      body: `Your card ending in ${error.last4} was declined. This usually means insufficient funds or an expired card.`,
      actions: [
        { label: 'Try Another Card', onClick: onChangeCard, primary: true },
        { label: 'Contact Your Bank', href: error.bankUrl, external: true },
      ],
    },
    network_error: {
      title: 'Connection problem',
      body: 'We couldn\'t reach the payment processor. Check your internet connection and try again.',
      actions: [
        { label: 'Try Again', onClick: onRetry, primary: true },
      ],
    },
  };

  const msg = messages[error.code] || {
    title: 'Payment failed',
    body: 'Something unexpected happened. Please try again or contact support.',
    actions: [
      { label: 'Try Again', onClick: onRetry, primary: true },
      { label: 'Contact Support', href: '/support', external: false },
    ],
  };

  return (
    <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4">
      <h3 className="font-semibold text-red-800">{msg.title}</h3>
      <p className="mt-1 text-sm text-red-700">{msg.body}</p>
      <div className="mt-3 flex gap-2">
        {msg.actions.map(action => (
          action.href ? (
            <a key={action.label} href={action.href} className="text-sm text-red-700 underline">
              {action.label} {action.external && '↗'}
            </a>
          ) : (
            <button key={action.label} onClick={action.onClick}
              className={action.primary ? 'btn-primary text-sm' : 'btn-secondary text-sm'}>
              {action.label}
            </button>
          )
        ))}
      </div>
      {error.requestId && (
        <p className="mt-2 text-xs text-red-400">Reference: {error.requestId}</p>
      )}
    </div>
  );
}
```

**Error message content checklist:**
1. Does it say what happened in plain language?
2. Does it name the specific field or element?
3. Does it explain why (when the cause is knowable)?
4. Does it offer at least one concrete next step?
5. Is a technical reference ID available for support escalation?

## Sources

- Jakob Nielsen — 10 Usability Heuristics for User Interface Design, #9 (nngroup.com)
- Nielsen Norman Group — Error Message Guidelines (nngroup.com)
- Baymard Institute — Checkout Usability: Error Messages (baymard.com)
- Microsoft — Error Message Design Guidelines (learn.microsoft.com)
