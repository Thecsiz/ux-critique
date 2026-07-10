---
id: UX-582
title: "Unwanted Disclosure — UI Trap (Discreet Tenet)"
category: Usability Heuristics
subcategory: System Feedback
tags: [trust, safety, transparency, dark-patterns, ethics]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Accidental data exposure destroys user trust instantly — privacy-respecting defaults are a baseline requirement"
---

# UX-582 — Unwanted Disclosure — UI Trap (Discreet Tenet)

**Category:** Usability Heuristics · System Feedback
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Unwanted Disclosure trap — activity visible by default:
  ┌──────────────────────────────────────┐
  │  Alex's Profile                      │
  │  ┌────────────────────────────────┐  │
  │  │ Recent Activity                │  │
  │  │ ● Viewed "Salary Negotiation   │  │
  │  │   Tips" — 2 min ago            │  │
  │  │ ● Applied to "Senior PM at     │  │
  │  │   Acme Corp" — 1 hr ago        │  │
  │  │ ● Searched "interview prep"    │  │
  │  │   — 3 hr ago                   │  │
  │  │                                │  │
  │  │ (visible to Alex's current     │  │
  │  │  employer and all connections) │  │
  │  └────────────────────────────────┘  │
  └──────────────────────────────────────┘

✓ Fixed — private by default, explicit sharing:
  ┌──────────────────────────────────────┐
  │  Alex's Profile                      │
  │  ┌────────────────────────────────┐  │
  │  │ Activity visibility: [🔒Private]│  │
  │  │                                │  │
  │  │ Your activity is only visible  │  │
  │  │ to you.                        │  │
  │  │                                │  │
  │  │ [ Manage privacy settings ]    │  │
  │  └────────────────────────────────┘  │
  │                                      │
  │  What others see:                    │
  │  ┌────────────────────────────────┐  │
  │  │ Alex Chen · Senior Designer    │  │
  │  │ San Francisco, CA              │  │
  │  │ (no activity shown)            │  │
  │  └────────────────────────────────┘  │
  └──────────────────────────────────────┘
```

---

## Context

The **Unwanted Disclosure** trap is the sole trap under the **Discreet** tenet in the UI Tenets & Traps framework (Medlock & Herbst, 2017). The Discreet tenet states that an interface should respect user privacy and not expose data unintentionally. This trap fires when user behavior or personal data is made public without the user's knowledge or meaningful consent.

Privacy violations in interfaces take many forms: activity feeds that broadcast browsing history, read receipts that reveal when a message was seen, default-public profiles that expose personal information, and "people also viewed" features that leak competitive intelligence. The common thread is that the system exposes information the user would not have shared if they had been clearly asked.

The consequences go beyond annoyance. LinkedIn's activity broadcasting has led to employees being questioned by managers about job searches. Venmo's default-public transactions have exposed relationships, purchases, and habits to strangers. Facebook's Beacon feature (2007) broadcast users' purchases on partner sites to their entire friend network — the backlash was so severe it resulted in a class-action lawsuit and $9.5 million settlement.

## What & Why

Unwanted disclosure is uniquely damaging because it cannot be undone. Once information has been seen by others, it cannot be unseen. The harm compounds:

- **Social consequences** — Exposed job-seeking activity, health-related searches, financial transactions, or relationship status changes can cause real-world harm to careers, relationships, and safety.
- **Chilling effect** — When users discover that their activity is visible, they self-censor. They stop using features, search less freely, or abandon the platform entirely. This undermines the product's core value.
- **Privacy asymmetry** — Nissenbaum's "contextual integrity" theory explains why this feels so violating: information shared in one context (searching privately) is disclosed in an entirely different context (public activity feed). The user consented to the search, not to the broadcast.
- **Dark pattern adjacency** — Even when unintentional, unwanted disclosure resembles the "Privacy Zuckering" dark pattern (named after Facebook's repeated privacy defaults), eroding trust not just in the specific product but in the broader category.

**Common causes:**

- **Opt-out defaults** — Activity sharing, profile visibility, or read receipts are enabled by default. Users must discover and navigate to settings to disable them.
- **Insufficient privacy previews** — Users cannot see what others see. They don't know their activity is public because the interface never shows them the public-facing view.
- **Feature-first thinking** — Teams build social features (activity feeds, recommendations, "who viewed your profile") optimized for engagement without considering the privacy implications for the data subjects.
- **Ambiguous sharing scope** — A "Share" button doesn't clearly indicate the audience: team? organization? public internet?

## How to Implement

**Default to private — require explicit opt-in for sharing**

```jsx
// Privacy-first default for new user accounts
const DEFAULT_PRIVACY_SETTINGS = {
  activityVisibility: 'private',     // not 'public' or 'connections'
  profileSearchable: true,            // findable but not exposed
  showOnlineStatus: false,
  readReceipts: false,
  showInPeopleAlsoViewed: false,
};
```

**Show the user what others see (privacy preview)**

```jsx
function PrivacyPreview({ profile, privacySettings }) {
  const [viewAs, setViewAs] = useState('public');

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-sm font-medium">Preview as:</span>
        <select
          value={viewAs}
          onChange={(e) => setViewAs(e.target.value)}
          className="text-sm border rounded px-2 py-1"
        >
          <option value="public">Public visitor</option>
          <option value="connection">Connection</option>
          <option value="team">Team member</option>
        </select>
      </div>

      <div className="border rounded-lg p-4 bg-gray-50">
        <h3 className="font-semibold">{profile.name}</h3>
        <p className="text-sm text-gray-600">{profile.title}</p>

        {viewAs === 'public' && privacySettings.activityVisibility === 'private' && (
          <p className="mt-3 text-xs text-gray-400 italic">
            Activity hidden from this viewer
          </p>
        )}
      </div>
    </div>
  );
}
```

**Explicit sharing scope indicators**

```jsx
// Always show who will see shared content
function ShareButton({ audience, onShare }) {
  const audienceLabels = {
    private: '🔒 Only you',
    team: '👥 Your team (12 people)',
    org: '🏢 Everyone at Acme Corp',
    public: '🌐 Anyone on the internet',
  };

  return (
    <button
      onClick={onShare}
      className="flex items-center gap-2 px-4 py-2 rounded-lg border"
    >
      <span>Share</span>
      <span className="text-xs text-gray-500">
        {audienceLabels[audience]}
      </span>
    </button>
  );
}
```

**Design principles for discretion:**
- Never broadcast user activity without explicit, informed consent.
- Provide a "View as" feature so users can audit their public presence.
- When adding social features, ask: "Would a user be uncomfortable if they knew this was visible?"
- Make privacy settings accessible — not buried 6 levels deep in account settings.
- Use clear, specific language about who can see what. "Public" means different things to different users.

## Sources

- Medlock, M. & Herbst, S. — UI Tenets & Traps Framework (uitraps.com)
- Nissenbaum, H. — Privacy in Context: Technology, Policy, and the Integrity of Social Life (Stanford, 2009)
- Brignull, H. — Dark Patterns: Privacy Zuckering (deceptive.design)
- Lane v. Facebook Inc. — Beacon class-action settlement (2009)
- Acquisti, A. et al. — What Is Privacy Worth? (Journal of Legal Studies, 2013)
