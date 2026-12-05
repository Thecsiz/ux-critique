---
id: UX-583
title: "Data Loss — UI Trap (Protective Tenet)"
category: Usability Heuristics
subcategory: Error Recovery
tags: [safety, error-recovery, forms, destructive-actions, feedback]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Losing user work is the single most trust-destroying UX failure — autosave and navigation guards are non-negotiable"
---

# UX-583 — Data Loss — UI Trap (Protective Tenet)

**Category:** Usability Heuristics · Error Recovery
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Data Loss trap — navigating away loses unsaved work:
  ┌──────────────────────────────────────┐
  │  Compose Email                       │
  │  ┌────────────────────────────────┐  │
  │  │ To: [team@company.com________] │  │
  │  │ Subject: [Q2 Planning Notes__] │  │
  │  │ ┌──────────────────────────┐   │  │
  │  │ │ Here are the key takeaways│  │  │
  │  │ │ from our planning session:│  │  │
  │  │ │ 1. Revenue target is...  │   │  │
  │  │ │ 2. Headcount will...     │   │  │
  │  │ │ (45 min of writing)      │   │  │
  │  │ └──────────────────────────┘   │  │
  │  │                                │  │
  │  │ *user clicks a notification*   │  │
  │  │ *page navigates away*          │  │
  │  │ *everything is gone*           │  │
  │  └────────────────────────────────┘  │
  └──────────────────────────────────────┘

✓ Fixed — autosave + navigation guard:
  ┌──────────────────────────────────────┐
  │  Compose Email          Draft saved ✓│
  │  ┌────────────────────────────────┐  │
  │  │ To: [team@company.com________] │  │
  │  │ Subject: [Q2 Planning Notes__] │  │
  │  │ ┌──────────────────────────┐   │  │
  │  │ │ Here are the key takeaways│  │  │
  │  │ │ from our planning session:│  │  │
  │  │ └──────────────────────────┘   │  │
  │  │                                │  │
  │  │ ┌──────────────────────────┐   │  │
  │  │ │ You have unsaved changes.│   │  │
  │  │ │ Leave anyway?            │   │  │
  │  │ │ [Stay] [Save & Leave]    │   │  │
  │  │ └──────────────────────────┘   │  │
  │  └────────────────────────────────┘  │
  └──────────────────────────────────────┘
```

---

## Context

The **Data Loss** trap is the sole trap under the **Protective** tenet in the UI Tenets & Traps framework (Medlock & Herbst, 2017). The Protective tenet states that an interface should safeguard user work and data from loss. This trap fires when the user can lose their work through either action (clicking away, closing a tab) or inaction (session timeout, browser crash).

Data loss is arguably the most emotionally damaging UX failure. Unlike a confusing label or a slow-loading page, losing work causes genuine anger and grief — the user invested real time and mental effort that is now irrecoverably gone. A 2023 NN/g study found that data loss was the #1 cited reason for users rating an experience as "terrible" (ahead of crashes, slowness, and confusing navigation).

The trap is insidious because it often strikes during moments of high cognitive investment. A user who has spent 30 minutes drafting a document, configuring a complex form, or composing a message is exactly the user with the most to lose — and they're often so focused on their content that they don't think about saving.

## What & Why

Data loss violates the most fundamental implicit contract between user and software: **the system will protect what I create.**

- **Disproportionate emotional impact** — Loss aversion (Kahneman & Tversky) means the pain of losing 30 minutes of work feels far worse than the pleasure of saving 30 minutes. Users remember data loss incidents for years and will cite them when explaining why they switched products.
- **Learned distrust** — After a data loss incident, users develop compensatory behaviors: compulsive Ctrl+S pressing, copying text to a separate document before submitting, refusing to use the native editor. These workarounds are a tax on every subsequent interaction.
- **Multiple failure vectors** — Data loss can happen through: accidental navigation (back button, clicking a link), session timeout, browser crash, network interruption, tab close, OS update, or even the system's own navigation (clicking a different menu item in a SPA).
- **Invisible risk** — Users typically don't know their work is at risk until it's too late. There's no visual indicator that says "Warning: if you leave now, you'll lose everything."

**The protection stack (all layers should be active):**

1. **Autosave** — Save drafts automatically at regular intervals (every 30 seconds for text, on every change for forms).
2. **Navigation guard** — Intercept before-unload and route changes when there are unsaved modifications.
3. **Session persistence** — Survive browser crashes and tab closures via localStorage or IndexedDB.
4. **Version history** — Allow recovery of previous versions, not just the latest save.
5. **Offline resilience** — Queue changes when offline and sync when connectivity returns.

## How to Implement

**Autosave with status indicator**

```jsx
function useAutosave(data, saveFn, intervalMs = 30000) {
  const [status, setStatus] = useState('saved'); // 'saved' | 'saving' | 'unsaved'
  const prevData = useRef(data);

  useEffect(() => {
    if (JSON.stringify(data) !== JSON.stringify(prevData.current)) {
      setStatus('unsaved');
    }
  }, [data]);

  useEffect(() => {
    if (status !== 'unsaved') return;

    const timer = setTimeout(async () => {
      setStatus('saving');
      await saveFn(data);
      prevData.current = data;
      setStatus('saved');
    }, intervalMs);

    return () => clearTimeout(timer);
  }, [status, data, saveFn, intervalMs]);

  return status;
}

function SaveIndicator({ status }) {
  const labels = {
    saved: '✓ Saved',
    saving: '◐ Saving...',
    unsaved: '● Unsaved changes',
  };

  return (
    <span
      className={`text-xs ${
        status === 'saved'
          ? 'text-green-600'
          : status === 'unsaved'
            ? 'text-amber-600'
            : 'text-gray-500'
      }`}
      role="status"
      aria-live="polite"
    >
      {labels[status]}
    </span>
  );
}
```

**Navigation guard — prevent accidental departure**

```jsx
// Browser-level guard for tab close / external navigation
useEffect(() => {
  const handler = (e) => {
    if (hasUnsavedChanges) {
      e.preventDefault();
      e.returnValue = '';
    }
  };
  window.addEventListener('beforeunload', handler);
  return () => window.removeEventListener('beforeunload', handler);
}, [hasUnsavedChanges]);

// SPA route-level guard (Next.js App Router)
function useRouteGuard(hasUnsavedChanges) {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url) => {
      if (hasUnsavedChanges) {
        const confirmed = window.confirm(
          'You have unsaved changes. Leave anyway?'
        );
        if (!confirmed) {
          router.events.emit('routeChangeError');
          throw 'Route change aborted';
        }
      }
    };

    router.events?.on('routeChangeStart', handleRouteChange);
    return () => router.events?.off('routeChangeStart', handleRouteChange);
  }, [hasUnsavedChanges, router]);
}
```

**Local storage fallback for crash recovery**

```jsx
function useCrashRecovery(key, currentData) {
  // Save to localStorage on every change
  useEffect(() => {
    localStorage.setItem(`draft:${key}`, JSON.stringify(currentData));
  }, [key, currentData]);

  // On mount, check for recovered draft
  const recovered = useMemo(() => {
    const saved = localStorage.getItem(`draft:${key}`);
    return saved ? JSON.parse(saved) : null;
  }, [key]);

  const clearRecovery = () => localStorage.removeItem(`draft:${key}`);

  return { recovered, clearRecovery };
}
```

**Design principles for protection:**
- Autosave should be invisible and automatic — never require the user to manually save.
- Show save status persistently so users know their work is protected.
- On session timeout, save the current state before displaying the timeout screen.
- For forms with server-side submission, save draft state client-side so refresh doesn't lose progress.

## Sources

- Medlock, M. & Herbst, S. — UI Tenets & Traps Framework (uitraps.com)
- Shneiderman, B. — Eight Golden Rules, Rule 5: Permit Easy Reversal of Actions (1986)
- Nielsen, J. — 10 Usability Heuristics, #5: Error Prevention (nngroup.com)
- Kahneman, D. & Tversky, A. — Prospect Theory (Econometrica, 1979)
- Nielsen Norman Group — Form Design: Preventing User Errors (nngroup.com, 2023)
