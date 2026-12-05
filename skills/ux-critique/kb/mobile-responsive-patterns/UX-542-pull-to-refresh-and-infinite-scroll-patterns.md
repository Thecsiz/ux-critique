---
id: UX-542
title: "Pull-to-Refresh and Infinite Scroll Patterns"
category: Mobile & Responsive Patterns
subcategory: Mobile Navigation
tags: [mobile, infinite-scroll, loading-states, feedback]
practicality: 4
wireframe: true
implementation_type: mixed
verifiability: checkable
practicality_reason: "These are the two dominant mobile content-loading patterns — choosing wrong causes user frustration and data loss"
---

# UX-542 — Pull-to-Refresh and Infinite Scroll Patterns

**Category:** Mobile & Responsive Patterns · Mobile Navigation
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Pull-to-refresh
┌───────────────────────┐   ┌───────────────────────┐
│         ↓ Pull        │   │      ↻ Refreshing...  │
│ ┌───────────────────┐ │   │ ┌───────────────────┐ │
│ │   Feed item 1     │ │   │ │   Feed item 1     │ │
│ └───────────────────┘ │   │ └───────────────────┘ │
│ ┌───────────────────┐ │   │ ┌───────────────────┐ │
│ │   Feed item 2     │ │   │ │   Feed item 2     │ │
│ └───────────────────┘ │   │ └───────────────────┘ │
│ ┌───────────────────┐ │   │ ┌───────────────────┐ │
│ │   Feed item 3     │ │   │ │   Feed item 3     │ │
│ └───────────────────┘ │   │ └───────────────────┘ │
└───────────────────────┘   └───────────────────────┘

Infinite scroll with footer
┌───────────────────────┐
│ ┌───────────────────┐ │
│ │   Feed item 8     │ │
│ └───────────────────┘ │
│ ┌───────────────────┐ │
│ │   Feed item 9     │ │
│ └───────────────────┘ │
│ ┌───────────────────┐ │
│ │   Feed item 10    │ │
│ └───────────────────┘ │
│                       │
│    ↻ Loading more...  │  ← Triggered at scroll threshold
│                       │
│  ─────── or ────────  │
│                       │
│  [ Load More ]        │  ← Manual trigger (hybrid)
└───────────────────────┘
```

---

## Context

Pull-to-refresh was introduced by Loren Brichter in Tweetie (2008) and adopted by nearly every mobile app since. It serves a specific use case: content that updates frequently where users want to manually check for new items. Social feeds, email inboxes, news apps, and notification lists all benefit from it. The gesture is so ingrained that users now pull to refresh even in apps that update automatically.

Infinite scroll (or continuous scroll) loads more content as the user scrolls toward the bottom of a list. It's ideal for browsing-oriented content — social feeds, image galleries, search results — where the user doesn't have a specific target and wants to keep exploring. It reduces interaction cost compared to "Load More" buttons or pagination.

However, infinite scroll has well-documented problems. NNG research found that it prevents users from reaching the footer (which may contain important links), makes it impossible to gauge content length, and causes "position loss" — if the user navigates away and returns, they lose their scroll position. For task-oriented content (search results, product catalogs), pagination often outperforms infinite scroll because users want to feel progress and be able to return to a specific page.

## What & Why

- **Pull-to-refresh: use for time-sensitive content** — Feeds, inboxes, notifications. Don't use for static content or search results (refreshing a search makes no sense).
- **Infinite scroll: use for browsable, non-goal-directed content** — Social feeds, inspiration galleries, discovery pages. Don't use for goal-directed search or when users need to compare items across "pages."
- **Always show a loading indicator** — Pull-to-refresh needs a spinner at the top. Infinite scroll needs a spinner or skeleton at the bottom. Without feedback, users think the app is broken.
- **Set a scroll threshold for infinite scroll** — Trigger loading when the user is ~80% through the current content (e.g., 200px from the bottom), not at the very end. This ensures seamless continuity.
- **Provide a fallback "Load More" button** — If the network is slow or the intersection observer fails, a manual button prevents the user from being stuck.
- **Don't lose scroll position** — If the user taps a list item and navigates back, restore their exact scroll position. This is the single most common infinite scroll complaint.
- **Cap infinite scroll** — After a reasonable number of items (50–100), switch to a "Load More" button or paginated view to prevent memory issues and footer inaccessibility.

## How to Implement

**Infinite scroll with Intersection Observer:**

```tsx
function InfiniteList({ fetchMore, hasMore, items }) {
  const sentinelRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasMore) {
          fetchMore();
        }
      },
      { rootMargin: '200px' } // Trigger 200px before visible
    );
    if (sentinelRef.current) observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [fetchMore, hasMore]);

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.content}</li>
      ))}
      {hasMore && (
        <li ref={sentinelRef} className="flex justify-center py-4">
          <Spinner />
        </li>
      )}
    </ul>
  );
}
```

**Pull-to-refresh considerations:**
1. Native mobile apps get pull-to-refresh from the platform (UIRefreshControl on iOS, SwipeRefreshLayout on Android).
2. On the web, use libraries like `react-pull-to-refresh` or implement with touch events — watch for conflicts with native browser pull-to-refresh (Chrome on Android).
3. The refresh spinner should appear only after the user has pulled past a threshold (typically 80px), not immediately on touch.

**Pagination — when to choose it over infinite scroll:**
- E-commerce product listings (users want to bookmark "page 3")
- Search results (users scan results in discrete batches)
- Any content where the user needs to reach the footer

## Sources

- Nielsen Norman Group — "Infinite Scrolling Is Not for Every Website" (nngroup.com)
- Material Design — "Behavior: Loading" (m3.material.io)
- Loren Brichter — Pull-to-refresh patent (USPTO, 2010)
- Baymard Institute — "Product List Usability" (baymard.com)
