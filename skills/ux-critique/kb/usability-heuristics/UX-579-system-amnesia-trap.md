---
id: UX-579
title: "System Amnesia — UI Trap (Efficient Tenet)"
category: Usability Heuristics
subcategory: Mental Models
tags: [forms, friction, defaults, consistency, error-recovery]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Re-entering previously provided information is one of the most universally frustrating UX failures — fixing it is always worth the effort"
---

# UX-579 — System Amnesia — UI Trap (Efficient Tenet)

**Category:** Usability Heuristics · Mental Models
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ System Amnesia trap — re-prompting for known data:
  ┌──────────────────────────────────────┐
  │  Step 1: Shipping Address            │
  │  ┌────────────────────────────────┐  │
  │  │ Name: [Jason Csizmadi_______]  │  │
  │  │ Address: [123 Main St________] │  │
  │  │ City: [San Francisco_________] │  │
  │  │ State: [CA___]  Zip: [94102__] │  │
  │  │ [ Continue → ]                 │  │
  │  └────────────────────────────────┘  │
  │                                      │
  │  Step 2: Billing Address             │
  │  ┌────────────────────────────────┐  │
  │  │ Name: [_____________________ ] │  │
  │  │ Address: [__________________]  │  │
  │  │ City: [_____________________]  │  │
  │  │ State: [____]  Zip: [_______]  │  │
  │  │ (user re-enters same info)     │  │
  │  └────────────────────────────────┘  │
  └──────────────────────────────────────┘

✓ Fixed — system remembers and offers to reuse:
  ┌──────────────────────────────────────┐
  │  Step 2: Billing Address             │
  │  ┌────────────────────────────────┐  │
  │  │ [✓] Same as shipping address   │  │
  │  │                                │  │
  │  │  Jason Csizmadi                │  │
  │  │  123 Main St                   │  │
  │  │  San Francisco, CA 94102       │  │
  │  │                                │  │
  │  │  [ Use different address ]     │  │
  │  │                                │  │
  │  │  [ Continue → ]                │  │
  │  └────────────────────────────────┘  │
  └──────────────────────────────────────┘
```

---

## Context

The **System Amnesia** trap is one of four traps under the **Efficient** tenet in the UI Tenets & Traps framework (Medlock & Herbst, 2017). It fires when the system re-prompts the user for information it has already gathered — either earlier in the same session or in a previous interaction.

Users have a reasonable expectation that computers remember things. When a system asks for the same information twice, it communicates incompetence and disrespect for the user's time. The Baymard Institute found that 24% of users have abandoned a checkout specifically because the site required them to re-enter information. Government services are notorious offenders — citizens provide their Social Security number, address, and identity documents on one form, then must re-enter everything on the next page of the same application.

System Amnesia is distinct from intentional re-authentication (asking for a password before a sensitive operation). The trap is about redundant data collection, not security verification.

## What & Why

This trap damages user experience through multiple cognitive and emotional mechanisms:

- **Effort duplication** — Users expend time and mental energy reproducing information they've already provided. For complex data (account numbers, addresses, medical history), this burden is substantial.
- **Trust erosion** — If the system can't remember what the user just told it, users wonder: "Is my data actually being saved? Will I lose my work?" This anxiety persists through the rest of the flow.
- **Error introduction** — Every time a user re-enters data, there's a chance of typos or inconsistencies. An address entered slightly differently in two places causes downstream failures (duplicate records, failed verification, shipping errors).
- **Learned helplessness** — After encountering amnesia enough times, users begin copying data to their clipboard preemptively or keeping a notepad open — compensatory behaviors that signal a broken experience.

**Common causes:**

- **Siloed systems** — The shipping and billing modules were built by different teams and don't share state. Each asks for the full dataset independently.
- **Stateless architecture taken too literally** — Backend engineers build each API call to be self-contained, requiring the frontend to re-collect and re-transmit data that the server already has.
- **Form reuse without prefill** — A generic "address form" component is reused across the flow but doesn't accept default values.
- **Cross-session amnesia** — The system doesn't persist user preferences or recent entries across sessions, requiring re-entry on every visit.

## How to Implement

**"Same as" shortcuts for duplicate fields**

```jsx
function BillingAddress({ shippingAddress }) {
  const [useSameAddress, setUseSameAddress] = useState(true);
  const [billing, setBilling] = useState(shippingAddress);

  return (
    <fieldset>
      <legend className="text-lg font-semibold mb-4">Billing Address</legend>

      <label className="flex items-center gap-2 mb-4 cursor-pointer">
        <input
          type="checkbox"
          checked={useSameAddress}
          onChange={(e) => {
            setUseSameAddress(e.target.checked);
            if (e.target.checked) setBilling(shippingAddress);
          }}
          className="rounded border-gray-300"
        />
        <span className="text-sm">Same as shipping address</span>
      </label>

      {useSameAddress ? (
        <div className="p-3 bg-gray-50 rounded text-sm text-gray-700">
          <p>{shippingAddress.name}</p>
          <p>{shippingAddress.street}</p>
          <p>
            {shippingAddress.city}, {shippingAddress.state}{' '}
            {shippingAddress.zip}
          </p>
        </div>
      ) : (
        <AddressForm value={billing} onChange={setBilling} />
      )}
    </fieldset>
  );
}
```

**Prefill from previous interactions**

```jsx
// Prefill forms from user profile data
function useUserDefaults(field) {
  const { user } = useAuth();
  return user?.savedData?.[field] ?? '';
}

function PaymentForm() {
  const defaultName = useUserDefaults('fullName');
  const defaultEmail = useUserDefaults('email');

  return (
    <form>
      <input defaultValue={defaultName} name="name" />
      <input defaultValue={defaultEmail} name="email" type="email" />
    </form>
  );
}
```

**Persist state across steps in multi-step flows**

- Store collected data in React state, URL params, or session storage — not just on the server. If the user navigates back, all fields should be populated.
- When a session expires mid-flow, save the draft and offer a "Resume where you left off" prompt on return.

**Cross-session memory** — For returning users, remember:
- Previously used addresses and payment methods
- Preferred language, timezone, and notification settings
- Recent searches and filter configurations

**Never ask for what you can derive** — If you have the user's email, don't ask for it again on a support form. If you know their plan tier, don't make them select it from a dropdown.

## Sources

- Medlock, M. & Herbst, S. — UI Tenets & Traps Framework (uitraps.com)
- Baymard Institute — Checkout Usability: Billing Address (baymard.com)
- Wroblewski, Luke — Web Form Design, Chapter 7: Reducing Form Inputs (2008)
- Nielsen, J. — Memory Recognition and Recall in User Interfaces (nngroup.com, 2014)
