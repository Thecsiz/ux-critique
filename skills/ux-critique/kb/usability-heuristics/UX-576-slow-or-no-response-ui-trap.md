---
id: UX-576
title: "Slow or No Response — UI Trap (Responsive Tenet)"
category: Usability Heuristics
subcategory: System Feedback
tags: [perceived-performance, loading-states, doherty-threshold, feedback, performance]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "Slow or missing system responses cause retries, abandonment, and trust erosion — perceived speed is as critical as actual speed"
---

# UX-576 — Slow or No Response — UI Trap (Responsive Tenet)

**Category:** Usability Heuristics · System Feedback
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Slow or No Response — user left waiting:
  ┌──────────────────────────────────┐
  │  [Search: running shoes_______]  │
  │                                  │
  │  (3 seconds pass... no feedback) │
  │  (user wonders: is it searching? │
  │   did it freeze? should I retry?)│
  │                                  │
  │  (5 seconds... user clicks again)│
  │  (duplicate request fires)       │
  └──────────────────────────────────┘

✓ Responsive — immediate acknowledgment + progress:
  ┌──────────────────────────────────┐
  │  [Search: running shoes_______]  │
  │  ─────────────────────────────── │
  │  ┌────────────────────────────┐  │
  │  │ ░░░░░░░░░░░░░░░░░░░░░░░░ │  │
  │  │ Searching 2,400 products…  │  │
  │  └────────────────────────────┘  │
  │  ↓ (results stream in)           │
  │  ┌────────────────────────────┐  │
  │  │ 🏃 Nike Air Zoom    $120  │  │
  │  │ 🏃 Asics Gel-Nimbus  $160 │  │
  │  │ Loading more results...    │  │
  │  └────────────────────────────┘  │
  └──────────────────────────────────┘
```

---

## Context

The Slow or No Response trap occurs when the user is **prevented from achieving goals due to poor system performance**. This includes both actual slowness (the system takes too long to respond) and perceived slowness (the system responds but gives no indication that anything is happening).

This trap is the sole trap under the **Responsive** tenet of the UI Tenets & Traps framework (Medlock & Herbst). That it's the only trap in its category reflects the binary nature of responsiveness: either the system feels responsive or it doesn't. The nuances — how fast, what kind of feedback, at what thresholds — are implementation details that all serve the same goal.

The trap has two distinct failure modes that require different solutions:
1. **Actual slowness** — The system genuinely takes too long. Fix: optimize performance, reduce payloads, use caching.
2. **Perceived slowness** — The system is working but the interface provides no feedback. Fix: show progress indicators, skeleton screens, optimistic updates.

Both feel identical to the user. A 2-second operation with a progress indicator feels faster than a 1-second operation with no feedback.

## What & Why

### The Perceptual Mechanism

Human perception of time during interaction follows three well-established thresholds (Miller, 1968; Card, Moran, & Newell, 1983):

- **0–100ms** — Feels instantaneous. The user perceives the system as reacting directly to their input. No feedback needed beyond the default interaction state (button press, etc.).
- **100ms–1 second** — Noticeable delay, but the user's flow of thought is uninterrupted. A brief loading indicator (spinner) maintains the perception of responsiveness.
- **1–10 seconds** — The user's attention begins to wander. A progress indicator with contextual information ("Loading 48 transactions...") is required to maintain engagement.
- **10+ seconds** — The user's attention has fully shifted. A percentage-based progress indicator with estimated time remaining is required. Users need the option to do something else while waiting.

The **Doherty Threshold** (Doherty & Kelisky, 1979) established that when computer response time drops below 400ms, both productivity and user satisfaction increase dramatically — a "virtuous cycle" where speed encourages more interaction, which generates more data, which enables better optimization.

Common manifestations:

- **No loading state** — User clicks a button or submits a form and nothing visible happens until the full response loads
- **Blank screen during navigation** — Page transitions that show a white screen while the new page loads
- **Unresponsive scrolling** — Lists or feeds that freeze during data loading, making the interface feel stuck
- **Search with no intermediate feedback** — Search results take 3+ seconds with no indication that the query is being processed
- **Background processes with no status** — File uploads, exports, or sync operations that run invisibly until complete

### Why It Matters

Google research (2017) found that as page load time increases from 1s to 3s, the probability of bounce increases by 32%. From 1s to 5s, it increases by 90%. Amazon famously reported that every 100ms of additional latency cost them 1% in sales. These numbers reflect not just speed but the perception of speed — a fast-loading skeleton screen that progressively fills in content retains users better than a slightly faster page that shows nothing until complete.

## How to Implement

### 1. Show Immediate Feedback Within 100ms

Every interactive element should provide instant visual acknowledgment:

```css
/* Buttons respond immediately to interaction */
.btn-primary {
  transition: background-color 100ms ease, transform 50ms ease;
}

.btn-primary:active {
  transform: scale(0.98);
  background-color: var(--color-primary-dark);
}
```

### 2. Use Skeleton Screens for Content Loading

Skeleton screens communicate structure before content loads, making the wait feel shorter:

```jsx
function ProductListSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse rounded-lg border p-4">
          <div className="aspect-square rounded-md bg-gray-200 mb-3" />
          <div className="h-4 w-3/4 rounded bg-gray-200 mb-2" />
          <div className="h-4 w-1/2 rounded bg-gray-200" />
        </div>
      ))}
    </div>
  );
}

function ProductList({ products, isLoading }) {
  if (isLoading) return <ProductListSkeleton />;

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
```

### 3. Use Optimistic Updates for Low-Risk Actions

For actions that almost always succeed (toggling a favorite, marking as read), update the UI immediately and reconcile with the server in the background:

```jsx
function FavoriteButton({ productId, isFavorited }) {
  const [optimisticState, setOptimisticState] = useState(isFavorited);

  const toggleFavorite = async () => {
    // Update UI immediately
    setOptimisticState(!optimisticState);

    try {
      await api.toggleFavorite(productId);
    } catch {
      // Revert on failure
      setOptimisticState(optimisticState);
    }
  };

  return (
    <button
      onClick={toggleFavorite}
      aria-pressed={optimisticState}
      className="p-2"
    >
      <HeartIcon
        className={`h-6 w-6 transition-colors ${
          optimisticState ? 'fill-red-500 text-red-500' : 'text-gray-400'
        }`}
      />
    </button>
  );
}
```

### 4. Stream Results Progressively

Don't wait for all results before showing any:

```jsx
function SearchResults({ query }) {
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!query) return;
    setIsSearching(true);
    setResults([]); // Clear previous results

    const controller = new AbortController();

    fetch(`/api/search?q=${encodeURIComponent(query)}`, {
      signal: controller.signal,
    }).then(async (response) => {
      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = JSON.parse(decoder.decode(value));
        setResults(prev => [...prev, ...chunk.items]);
      }
      setIsSearching(false);
    });

    return () => controller.abort();
  }, [query]);

  return (
    <div>
      {results.map(r => <ResultCard key={r.id} result={r} />)}
      {isSearching && (
        <div className="py-4 text-center text-sm text-gray-500">
          Loading more results...
        </div>
      )}
    </div>
  );
}
```

### 5. Show Determinate Progress for Long Operations

```jsx
function FileUploadProgress({ fileName, progress, speed }) {
  const estimatedTimeLeft = progress > 0
    ? Math.round(((100 - progress) / progress) * (Date.now() - startTime) / 1000)
    : null;

  return (
    <div className="rounded-lg border p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium truncate">{fileName}</span>
        <span className="text-sm text-gray-500">{progress}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 w-full rounded-full bg-gray-100 overflow-hidden"
      >
        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-1 flex justify-between text-xs text-gray-500">
        <span>{speed}</span>
        {estimatedTimeLeft && <span>~{estimatedTimeLeft}s remaining</span>}
      </div>
    </div>
  );
}
```

### Response Time Budget Guidelines

| Operation type | Target | Feedback required |
|---------------|--------|-------------------|
| Button click / toggle | < 100ms | Active state only |
| Search, filter, sort | < 300ms | Skeleton or spinner if > 200ms |
| Page navigation | < 1s | Skeleton screen |
| Form submission | < 2s | Loading spinner + disabled button |
| File upload (small) | < 5s | Determinate progress bar |
| File upload (large) / export | > 5s | Progress bar + time estimate + background option |

## Sources

- Medlock, M. & Herbst, S. — UI Tenets and Traps: Responsive Tenet (uitraps.com)
- Miller, R.B. — Response Time in Man-Computer Conversational Transactions (AFIPS, 1968)
- Card, S.K., Moran, T.P., & Newell, A. — The Psychology of Human-Computer Interaction (1983)
- Doherty, W.J. & Kelisky, R.P. — Managing VM/CMS Systems for User Effectiveness (IBM Systems Journal, 1979)
- Google / SOASTA — The State of Online Retail Performance (2017)
- Nielsen, J. — Response Times: The 3 Important Limits (nngroup.com)
- MeasuringU — Assessing the Reliability of UI Trap Cards (measuringu.com)
