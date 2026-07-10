---
id: UX-540
title: "Sheet and Bottom Sheet Patterns for Mobile Context"
category: Mobile & Responsive Patterns
subcategory: Mobile Navigation
tags: [mobile, modal, progressive-disclosure, affordance]
practicality: 4
wireframe: true
implementation_type: code
verifiability: checkable
practicality_reason: "Bottom sheets have replaced modals as the standard mobile overlay — essential for any mobile app or PWA"
---

# UX-540 — Sheet and Bottom Sheet Patterns for Mobile Context

**Category:** Mobile & Responsive Patterns · Mobile Navigation
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Wireframe

```
Bottom sheet states
┌───────────────────────┐  ┌───────────────────────┐  ┌───────────────────────┐
│                       │  │                       │  │ ┌───────────────────┐ │
│    Main content       │  │    Main content       │  │ │  Full sheet       │ │
│                       │  │   (dimmed overlay)    │  │ │                   │ │
│                       │  │                       │  │ │  Sort by          │ │
│                       │  │                       │  │ │  (●) Newest       │ │
│                       │  ├───────────────────────┤  │ │  ( ) Price ↑      │ │
│                       │  │ ── drag handle ──     │  │ │  ( ) Price ↓      │ │
│                       │  │                       │  │ │  ( ) Rating       │ │
│                       │  │  Sort by              │  │ │                   │ │
│                       │  │  (●) Newest           │  │ │  [ Apply ]        │ │
│                       │  │  ( ) Price ↑          │  │ │                   │ │
│                       │  │  [ Apply ]            │  │ └───────────────────┘ │
├───────────────────────┤  └───────────────────────┘  └───────────────────────┘
│ ── drag handle ──     │
│  Peek: 2 items visible│     Half state               Full state
└───────────────────────┘
   Peek state (collapsed)
```

---

## Context

On desktop, modals (centered dialogs) work well because they appear in the middle of a large screen where the mouse can reach them easily. On mobile, centered modals are problematic: they block content, the close button is at the top (hard to reach with thumb), and they feel disconnected from the content beneath them.

Bottom sheets solve this by anchoring the overlay to the bottom of the screen — the natural thumb zone. They slide up from the bottom edge, feel connected to the underlying content, and are easy to dismiss with a swipe-down gesture. Apple uses them extensively in iOS (share sheet, control center), and Material Design formalized them as a core component with three states: peek (collapsed), half (partially expanded), and full (expanded to near full screen).

The key design decision is whether to use a modal bottom sheet (blocks interaction with underlying content, has a scrim) or a persistent bottom sheet (coexists with the content, like a map app's location details panel). Modal sheets are for focused tasks (filters, confirmations, pickers). Persistent sheets are for supplementary content that enhances the primary view.

## What & Why

- **Three states: peek, half, full** — Peek shows a summary or teaser. Half shows the primary content. Full is for long content that needs scroll room. Not all sheets need all three states.
- **Drag handle is mandatory** — A centered horizontal bar at the top of the sheet signals that it can be dragged. Without it, users don't know they can resize or dismiss.
- **Swipe down to dismiss** — This is the expected gesture for closing a bottom sheet. Support it alongside a close button for accessibility.
- **Scrim for modal sheets** — A semi-transparent overlay behind the sheet prevents interaction with the underlying content and provides a tap-to-dismiss target.
- **Don't nest sheets** — A bottom sheet should never open another bottom sheet. Navigate within the sheet or use full-screen navigation for deeper flows.
- **Max height: 90% of screen** — Leave at least 10% of the screen visible above the sheet so users maintain context of where they are.

## How to Implement

```tsx
// Simplified bottom sheet with drag-to-dismiss
function BottomSheet({ isOpen, onClose, children }) {
  const [translateY, setTranslateY] = useState(0);
  const startY = useRef(0);

  const handleTouchStart = (e) => {
    startY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    const delta = e.touches[0].clientY - startY.current;
    if (delta > 0) setTranslateY(delta); // Only allow dragging down
  };

  const handleTouchEnd = () => {
    if (translateY > 150) {
      onClose(); // Dismiss if dragged far enough
    }
    setTranslateY(0);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Scrim */}
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={onClose}
      />
      {/* Sheet */}
      <div
        className="fixed bottom-0 inset-x-0 bg-white rounded-t-2xl z-50
                   max-h-[90vh] overflow-y-auto
                   pb-[env(safe-area-inset-bottom)]
                   transition-transform duration-200"
        style={{ transform: `translateY(${translateY}px)` }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-10 h-1 bg-gray-300 rounded-full" />
        </div>
        {children}
      </div>
    </>
  );
}
```

Usage considerations:
1. **Add `role="dialog"` and `aria-modal="true"`** for modal sheets. Trap focus inside the sheet when open.
2. **Animate entry from bottom** — Use a slide-up transition (200–300ms) with easing.
3. **Respect safe areas** — Add `padding-bottom: env(safe-area-inset-bottom)` for devices with home indicators.
4. **On desktop, fall back to a centered modal** — Bottom sheets are a mobile pattern. On screens wider than 768px, use a standard dialog instead.

## Sources

- Material Design — "Bottom Sheets" (m3.material.io/components/bottom-sheets)
- Apple Human Interface Guidelines — "Sheets" (developer.apple.com/design/human-interface-guidelines/sheets)
- Nielsen Norman Group — "Mobile Overlays" (nngroup.com)
- Varun Vachhar — "Building a Bottom Sheet in React" (varun.ca)
