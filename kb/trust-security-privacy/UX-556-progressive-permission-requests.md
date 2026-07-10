---
id: UX-556
title: "Progressive Permission Requests — Ask in Context, Not Upfront"
category: "Trust, Security & Privacy"
subcategory: Privacy Patterns
tags: [trust, progressive-disclosure, onboarding, transparency, nudge]
practicality: 5
wireframe: true
implementation_type: code
verifiability: checkable
practicality_reason: "Upfront permission requests are the #1 cause of onboarding abandonment — context-driven requests double acceptance rates"
---

# UX-556 — Progressive Permission Requests — Ask in Context, Not Upfront

**Category:** Trust, Security & Privacy · Privacy Patterns
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Upfront permission dump (onboarding):
  ┌─────────────────────────────────┐
  │  Welcome to FinanceApp!         │
  │                                 │
  │  We need access to:             │
  │  ☐ Your location                │
  │  ☐ Your contacts                │
  │  ☐ Your camera                  │
  │  ☐ Push notifications           │
  │  ☐ Biometric data               │
  │                                 │
  │  [ Allow All ]  [ Deny All ]    │
  └─────────────────────────────────┘
  → 60% deny all, 20% abandon

✓ Progressive, contextual requests:
  Step 1: User taps "Deposit Check"
  ┌─────────────────────────────────┐
  │  📸 Scan your check             │
  │                                 │
  │  We need camera access to       │
  │  photograph your check for      │
  │  mobile deposit.                │
  │                                 │
  │  [ Allow Camera ]               │
  │  [ Enter manually instead ]     │
  └─────────────────────────────────┘
  → 89% allow (they understand why)

  Step 2: User completes first transaction
  ┌─────────────────────────────────┐
  │  ✓ Deposit submitted!           │
  │                                 │
  │  Want to know when your deposit │
  │  clears? We'll send a push      │
  │  notification.                  │
  │                                 │
  │  [ Notify Me ]  [ No thanks ]   │
  └─────────────────────────────────┘
  → 72% opt in (clear value exchange)
```

---

## Context

Permission requests are a critical trust moment. Every time an app asks for access to personal data or device capabilities, the user makes a split-second risk assessment: "Is the value I'll get worth the access I'm giving up?" When permissions are requested without context — as a list during onboarding — the answer is almost always no.

Apple's Human Interface Guidelines explicitly recommend requesting permissions only when the user performs an action that requires them. Google's Material Design guidelines mirror this with "ask only when necessary, explain clearly." Both platforms report that contextual permission requests achieve 1.5-2x higher grant rates than upfront requests.

The compounding problem with upfront permission requests is that users who deny a permission at onboarding rarely go back to grant it later. The system setting to re-enable a denied permission is buried in OS settings, and most users don't know it exists. A denied permission at onboarding is effectively a permanent denial — making the timing of the ask the most consequential design decision.

## What & Why

The core principle: request permissions at the moment the user is performing an action that requires them, and clearly explain the value exchange.

- **Just-in-time requests** — Never ask for permissions during onboarding unless they are required for the core first-use experience. Wait until the user takes an action that requires the permission: ask for camera access when they tap "Scan check", ask for location when they tap "Find ATMs nearby", ask for notifications when they complete their first transaction.
- **Pre-permission priming** — Before triggering the OS-level permission dialog (which you only get one shot at), show a custom in-app explanation screen. This "pre-permission" screen explains why you need the access, what the user gains, and offers an alternative if they decline. If the user declines the pre-permission, you haven't burned the OS dialog.
- **Clear value exchange** — Every permission request must articulate what the user gets. "Allow notifications" is a feature. "Get alerted when your credit score changes" is a value. Frame every permission around the user's benefit, not the system's need.
- **Graceful alternatives** — Always offer a fallback for declined permissions. If camera access is denied, offer manual entry. If location is denied, offer a zip code field. If notifications are denied, offer email as an alternative. Users who see alternatives feel less pressured and are paradoxically more likely to grant the permission.
- **No guilt or pressure** — Never use dark patterns like making the "deny" option smaller, hiding the decline path, or repeatedly asking after denial. These tactics erode trust and violate both Apple and Google store review guidelines.
- **Revocation is easy** — Make it obvious how to change permissions after granting them. Include a Permissions section in the app's settings that shows current access and links directly to OS settings for revocation.

## How to Implement

```jsx
function PermissionGate({ permission, reason, icon, onAlternative, alternativeLabel, children }) {
  const [status, setStatus] = useState('idle'); // idle | prompting | granted | denied

  async function handleRequest() {
    setStatus('prompting');
    const result = await requestPermission(permission);
    setStatus(result);
  }

  if (status === 'granted') return children;

  if (status === 'denied') {
    return (
      <div className="rounded-lg border border-gray-200 p-6 text-center">
        <p className="text-sm text-gray-600 mb-3">
          {permission} access was declined. You can enable it in Settings anytime.
        </p>
        {onAlternative && (
          <button onClick={onAlternative} className="text-sm text-blue-600 underline">
            {alternativeLabel}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-gray-200 p-6 text-center space-y-4">
      <div className="text-4xl">{icon}</div>
      <p className="text-sm text-gray-700">{reason}</p>
      <div className="flex flex-col gap-2">
        <button onClick={handleRequest} className="btn-primary w-full">
          Allow {permission}
        </button>
        {onAlternative && (
          <button onClick={onAlternative} className="text-sm text-gray-500 underline">
            {alternativeLabel}
          </button>
        )}
      </div>
    </div>
  );
}

// Usage
<PermissionGate
  permission="Camera"
  reason="We need camera access to photograph your check for mobile deposit."
  icon="📸"
  onAlternative={() => router.push('/deposit/manual')}
  alternativeLabel="Enter check details manually"
>
  <CheckScanner />
</PermissionGate>
```

**Notification permission timing** — The optimal time to request push notification permission is immediately after a successful first action (purchase, deposit, sign-up) when the user has experienced value and wants to stay informed about the outcome. Frame it around the specific event: "Want to know when your deposit clears?"

**Permission audit** — List every permission your app requests. For each one, document: (1) the trigger action that should precede the request, (2) the value proposition for the user, and (3) the fallback experience if denied. If any permission cannot justify a clear user benefit, remove it.

## Sources

- Apple Human Interface Guidelines — Requesting Permission (developer.apple.com)
- Google Material Design — Permissions (material.io)
- Nielsen Norman Group — Permission Requests on Mobile (nngroup.com)
- Luke Wroblewski — Mobile Permissions Analysis (lukew.com)
