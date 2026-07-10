---
id: UX-571
title: "Poor Grouping — UI Trap (Understandable Tenet)"
category: Usability Heuristics
subcategory: Mental Models
tags: [proximity, common-region, similarity, layout, visual-hierarchy]
practicality: 5
wireframe: true
implementation_type: mixed
verifiability: mixed
practicality_reason: "When related elements aren't visually grouped, users miss critical relationships and make wrong choices"
---

# UX-571 — Poor Grouping — UI Trap (Understandable Tenet)

**Category:** Usability Heuristics · Mental Models
**Practicality:** ⭐⭐⭐⭐⭐ (5/5) — Universal

---

## Wireframe

```
✗ Poor Grouping — label closer to wrong field:
  ┌──────────────────────────────────┐
  │  Billing Address                 │
  │  [123 Main Street_________]      │
  │                                  │
  │                                  │
  │  Shipping Address                │
  │                                  │
  │                                  │
  │  [___________________________]   │
  │  ↑ Is this billing or shipping?  │
  │    "Shipping Address" label is   │
  │    equidistant from both fields  │
  └──────────────────────────────────┘

✓ Clear grouping — proximity + containers:
  ┌──────────────────────────────────┐
  │  ┌─ Billing Address ──────────┐  │
  │  │ [123 Main Street_________] │  │
  │  │ [City____] [State▼] [Zip] │  │
  │  └────────────────────────────┘  │
  │                                  │
  │  ┌─ Shipping Address ─────────┐  │
  │  │ [___________________________] │
  │  │ [City____] [State▼] [Zip] │  │
  │  └────────────────────────────┘  │
  └──────────────────────────────────┘
```

---

## Context

The Poor Grouping trap occurs when a **critical relationship between two or more cues is not obvious**. Labels appear disconnected from their fields, actions seem unrelated to their targets, and related options aren't visually clustered. The interface fails to communicate which elements belong together.

This trap belongs to the **Understandable** tenet of the UI Tenets & Traps framework (Medlock & Herbst). It directly relates to the Gestalt principles of proximity, common region, and similarity — the foundational perceptual laws that govern how humans organize visual information into meaningful groups.

Poor Grouping is one of the most frequent usability problems in complex interfaces. It's also one of the easiest to fix — often just adjusting spacing, adding borders, or rearranging elements resolves the ambiguity. The difficulty is noticing it in the first place, because designers who built the interface already know which elements belong together.

## What & Why

### The Perceptual Mechanism

The Gestalt principle of **proximity** (Wertheimer, 1923) states that elements close to each other are perceived as belonging to the same group. This principle operates pre-attentively — before conscious thought — and is the strongest grouping cue in visual design. When spacing between elements doesn't reflect their logical relationships, users form incorrect groupings automatically.

Key grouping failures:

- **Label-field ambiguity** — When a label is equidistant between two fields, users can't tell which field it describes. This is the most common form of Poor Grouping in form design. The label should always be closer to its associated field than to any adjacent field.
- **Action-target disconnection** — Delete buttons, edit icons, or toggles that aren't clearly associated with a specific item. In a list of items, an action at the bottom of one item may look like it belongs to the next item.
- **Related options scattered** — Checkbox groups or radio buttons that should be evaluated together but are separated by unrelated content, forcing users to scan back and forth.
- **Missing section boundaries** — Long pages where content shifts topic without visual separators, making it unclear where one section ends and another begins.
- **Inconsistent alignment** — When elements in the same group don't share a visual alignment axis, the group relationship weakens.

### Why It Matters

Palmer (1992) demonstrated that incorrect perceptual grouping leads to systematic errors — users don't just get confused, they confidently act on the wrong grouping. In a form where a label is closer to the wrong field, users fill in the wrong field and only discover the error on submission (or never). In a settings page where a toggle's association is ambiguous, users may enable or disable the wrong feature.

## How to Implement

### 1. Use the Proximity Ratio Rule

The space between a label and its associated control should be **less than half** the space between that control and adjacent, unrelated elements:

```css
/* ✗ Equal spacing — ambiguous grouping */
.form-group {
  margin-bottom: 24px;
}
.form-group label {
  margin-bottom: 12px; /* Same as gap between groups? Ambiguous */
}

/* ✓ Clear proximity hierarchy */
.form-group {
  margin-bottom: 32px; /* Inter-group: large */
}
.form-group label {
  margin-bottom: 6px;  /* Label-to-field: small (< half of inter-group) */
}
```

### 2. Use Common Region (Containers) for Complex Groups

```jsx
function AddressSection({ title, fields, onChange }) {
  return (
    <fieldset className="rounded-lg border border-gray-200 p-4">
      <legend className="px-2 text-sm font-medium text-gray-700">
        {title}
      </legend>
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Street address"
          value={fields.street}
          onChange={e => onChange({ ...fields, street: e.target.value })}
          className="w-full rounded-md border px-3 py-2"
        />
        <div className="grid grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="City"
            value={fields.city}
            onChange={e => onChange({ ...fields, city: e.target.value })}
            className="col-span-1 rounded-md border px-3 py-2"
          />
          <select
            value={fields.state}
            onChange={e => onChange({ ...fields, state: e.target.value })}
            className="col-span-1 rounded-md border px-3 py-2"
          >
            <option value="">State</option>
            {/* state options */}
          </select>
          <input
            type="text"
            placeholder="ZIP"
            value={fields.zip}
            onChange={e => onChange({ ...fields, zip: e.target.value })}
            className="col-span-1 rounded-md border px-3 py-2"
          />
        </div>
      </div>
    </fieldset>
  );
}
```

### 3. Anchor Actions to Their Targets

In lists or tables, keep row-level actions visually attached to their row:

```jsx
// ✗ Actions floating between rows — ambiguous target
<ul className="divide-y">
  {items.map(item => (
    <li key={item.id} className="py-4">
      <span>{item.name}</span>
    </li>
  ))}
  <button>Delete</button> {/* Which item does this delete? */}
</ul>

// ✓ Actions inline with their row — clear target
<ul className="divide-y">
  {items.map(item => (
    <li key={item.id} className="flex items-center justify-between py-4">
      <span>{item.name}</span>
      <button
        className="text-sm text-red-600 hover:text-red-800"
        aria-label={`Delete ${item.name}`}
      >
        Delete
      </button>
    </li>
  ))}
</ul>
```

### 4. Use Visual Similarity to Reinforce Groups

Elements that serve the same function should share the same visual treatment:

```jsx
// ✓ Same category of action = same visual style
<div className="flex gap-2">
  {/* Primary actions — same blue style */}
  <button className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white">Save</button>
  <button className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white">Publish</button>
</div>
<div className="flex gap-2 mt-4">
  {/* Destructive actions — same red style, separated from primary */}
  <button className="rounded-md border border-red-300 px-3 py-1.5 text-sm text-red-600">Archive</button>
  <button className="rounded-md border border-red-300 px-3 py-1.5 text-sm text-red-600">Delete</button>
</div>
```

### 5. Squint Test

Blur your eyes or zoom to 25% — if you can't tell which elements belong together from the shapes and spacing alone (without reading text), the grouping needs work. Related elements should form visible clusters even at low resolution.

## Sources

- Medlock, M. & Herbst, S. — UI Tenets and Traps: Understandable Tenet (uitraps.com)
- Wertheimer, M. — Laws of Organization in Perceptual Forms (1923)
- Palmer, S.E. — Common Region: A New Principle of Perceptual Grouping (Cognitive Psychology, 1992)
- Lidwell, W., Holden, K., & Butler, J. — Universal Principles of Design (2003)
- Nielsen, J. — Form Design: Label Placement (nngroup.com)
- MeasuringU — Assessing the Reliability of UI Trap Cards (measuringu.com)
