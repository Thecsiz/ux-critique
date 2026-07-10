---
id: UX-559
title: "Secure Data Entry — Masking, Revealing, and Confirming Sensitive Input"
category: "Trust, Security & Privacy"
subcategory: Privacy Patterns
tags: [forms, safety, trust, validation, accessibility]
practicality: 5
wireframe: true
implementation_type: code
verifiability: checkable
practicality_reason: "Every product with sensitive fields must balance visibility for accuracy against masking for security"
---

# UX-559 — Secure Data Entry — Masking, Revealing, and Confirming Sensitive Input

**Category:** Trust, Security & Privacy · Privacy Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
Sensitive field patterns:
  ┌──────────────────────────────────────────┐
  │  Password:                                │
  │  ┌────────────────────────────┐           │
  │  │ ●●●●●●●●●●●●   [ 👁 Show ]│  ← toggle │
  │  └────────────────────────────┘           │
  │                                           │
  │  Social Security Number:                  │
  │  ┌────────────────────────────┐           │
  │  │ ●●●-●●-[____]             │  ← partial│
  │  └────────────────────────────┘   reveal  │
  │  Only last 4 digits shown after entry     │
  │                                           │
  │  Credit Card Number:                      │
  │  ┌────────────────────────────┐           │
  │  │ 4242  4242  4242  [____]   │  ← format │
  │  └────────────────────────────┘   as you  │
  │  Visa ····4242                    type    │
  │                                           │
  │  Confirm Email:                           │
  │  ┌────────────────────────────┐           │
  │  │ user@example.com           │  ← visible│
  │  └────────────────────────────┘           │
  │  ┌────────────────────────────┐           │
  │  │ user@example.com       ✓   │  ← match  │
  │  └────────────────────────────┘   check   │
  └──────────────────────────────────────────┘
```

---

## Context

Sensitive data entry is where security, usability, and accessibility collide. Masking input (showing dots instead of characters) protects against shoulder-surfing but causes typos that lead to lockouts, failed payments, and user frustration. Research from the Baymard Institute shows that 18.75% of users make at least one error when entering a masked password, and on mobile (where typing accuracy is already lower), the error rate climbs higher.

The challenge is that different types of sensitive data have different masking needs. Passwords need masking by default with an option to reveal. Social Security numbers need masking after entry but visibility during entry. Credit card numbers need formatting for readability and partial masking for confirmation. Email addresses should never be masked because typos in email fields are the #1 cause of failed account creation.

OWASP guidelines address the security side — how to handle sensitive input in memory, in transit, and at rest. But the UX challenge is the display layer: how to show enough information for users to verify their input is correct while showing little enough to protect against visual eavesdropping.

## What & Why

Each sensitive data type requires a tailored masking and reveal strategy based on its risk profile and verification needs.

- **Password fields: mask by default, reveal on demand** — Show a show/hide toggle (eye icon) adjacent to the field. Default to masked. When revealed, show the actual characters. On mobile, briefly show the last typed character (iOS convention) before masking it. Never disable paste in password fields — password managers depend on it. NIST 800-63B explicitly requires allowing paste.
- **SSN fields: format and partial mask** — Accept input with or without dashes. Auto-format as the user types (XXX-XX-XXXX). During entry, show all digits so the user can verify accuracy. After the field loses focus or the form is submitted, mask to show only the last 4 digits (•••-••-1234). This protects the full SSN while allowing the user to confirm they entered the right number.
- **Credit card fields: format and identify** — Auto-format with spaces every 4 digits for readability. Detect the card network (Visa, Mastercard, Amex) from the first digits and show the logo. After entry, display only the last 4 digits with the card logo (Visa ····4242). Include the Luhn check for instant validation before submission.
- **Email fields: never mask** — Emails should always be fully visible because typos are common and the consequences of an incorrect email (failed verification, lost account) are severe. For critical flows (account creation, payment receipts), use a confirmation field that checks for exact match.
- **Phone number fields: format with country code** — Auto-format based on the selected country code. Show the full number during entry. After submission, mask the middle digits for display purposes (e.g., +1 (***) ***-4567).
- **Confirmation fields for irreversible data** — For data that's expensive to fix after submission (email, bank routing number, SSN), use a "type it twice" confirmation field. Show a real-time match indicator. Don't allow copy-paste between the two fields to force deliberate re-entry.

## How to Implement

**Password field with show/hide toggle**

```jsx
function PasswordField({ id, label, value, onChange }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          autoComplete="current-password"
          value={value}
          onChange={onChange}
          className="w-full rounded border px-3 py-2 pr-12"
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}
```

**SSN field with auto-format and blur masking**

```jsx
function SSNField({ id, value, onChange }) {
  const [isFocused, setIsFocused] = useState(false);
  const [rawValue, setRawValue] = useState('');

  function handleChange(e) {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 9);
    setRawValue(digits);
    const formatted = digits.replace(/^(\d{3})(\d{2})(\d{0,4})/, '$1-$2-$3').replace(/-$/, '');
    onChange(formatted);
  }

  function displayValue() {
    if (isFocused || rawValue.length < 9) return value;
    return `•••-••-${rawValue.slice(5)}`;
  }

  return (
    <input
      id={id}
      type="text"
      inputMode="numeric"
      autoComplete="off"
      value={displayValue()}
      onChange={handleChange}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      placeholder="XXX-XX-XXXX"
      className="w-full rounded border px-3 py-2 font-mono"
    />
  );
}
```

**Credit card field with network detection**

```jsx
function CreditCardField({ id, value, onChange }) {
  const network = detectCardNetwork(value);

  function handleChange(e) {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
    const formatted = digits.replace(/(.{4})/g, '$1 ').trim();
    onChange(formatted);
  }

  return (
    <div className="relative">
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="cc-number"
        value={value}
        onChange={handleChange}
        placeholder="1234 5678 9012 3456"
        className="w-full rounded border px-3 py-2 pr-12 font-mono"
      />
      {network && (
        <span className="absolute right-3 top-1/2 -translate-y-1/2" aria-label={network}>
          <CardNetworkLogo network={network} />
        </span>
      )}
    </div>
  );
}

function detectCardNetwork(number) {
  const digits = number.replace(/\D/g, '');
  if (/^4/.test(digits)) return 'visa';
  if (/^5[1-5]/.test(digits)) return 'mastercard';
  if (/^3[47]/.test(digits)) return 'amex';
  if (/^6(?:011|5)/.test(digits)) return 'discover';
  return null;
}
```

**Accessibility requirements** — Always provide `aria-label` for toggle buttons. Use `aria-describedby` to link masking behavior descriptions to the field. Ensure show/hide toggles are keyboard accessible. Never rely solely on visual masking — use `autocomplete="off"` or specific autocomplete tokens (`cc-number`, `current-password`) to signal the data type to the browser.

## Sources

- OWASP — Input Validation Cheat Sheet (owasp.org)
- NIST SP 800-63B — Memorized Secret Verifier Requirements (nist.gov)
- Baymard Institute — Checkout Usability: Payment Form (baymard.com)
- Nielsen Norman Group — Show Password Toggle (nngroup.com)
- W3C — WCAG 2.1 SC 1.3.5 Identify Input Purpose (w3.org)
