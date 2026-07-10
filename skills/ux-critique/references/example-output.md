# Example Output

> **Consult this reference** when you want to calibrate tone, prose depth, or card shape before writing your first issue. This is a sample of a complete critique — one card shown for brevity. In a real run every screen would get coverage.

A short, filled-in example showing the tone, shape, and prose depth described in the main SKILL.md. This represents a **Flow Mode** critique — a full `major` card and a compressed `minor` card are shown to illustrate how **Finding weight** changes card length. The fields shown come from the canonical schema in `references/finding-schema.md`; this file only illustrates how they read once rendered.

```
## Context
A tax document upload flow for first-time filers. High-stakes, anxiety-prone task.
Users are likely confused, moving carefully, afraid of making mistakes.

---

### [Issue-01] Nothing says "start here" — four content areas share equal visual weight
`STRUCTURAL` · UX-081 — Affordance Clarity: Make Interactivity Self-Evident
Confidence: Act on it
Finding weight: major

> *Fix: make the upload button the single dominant element and collapse the
> instructional text behind a "What do I need?" disclosure.*

**First Impressions:** The screen's job is "upload your W-2," but it presents four
equal-weight blocks — task explainer, document list, upload status, help — so nothing says
"start here." I scanned it the way a first-time filer would: my eye went to the green
button, then the green progress chip, then the green help link, and bounced between all
three without settling — three elements asking for attention in the same voice. Compare to
Stripe's uploader: one dominant action, one quiet status bar, everything else deferred. For
someone already anxious about doing their taxes wrong, "where do I even start" is the worst
first question to leave unanswered.

**Visual Design:** Four content areas share equal visual weight. The upload button is
the same size (48px height) and color (green outlined) as the instructional text blocks.
Three green elements compete: upload button, progress indicator, and help link. The
user's eye has no place to land.

**Interface Design:**
- Group the three help blocks into one collapsible "What you'll need" unit so the page reads task → help, not four equal-weight peers competing for the entry point. *(One bullet — the dominant-button and disclosure points already live in Fix.)*

**User Context:** This user is anxious and afraid of making a mistake with their taxes.
They want sequential guidance, not a choose-your-own-adventure. Uncommon care: a single
question — "Do you have your W-2 ready?" Yes → upload. No → here's how to get it.

**Why it matters:** Unclear affordances push the user into System 2 — the slow, effortful
"is this the thing I press?" evaluation — and that's the mode a tax flow can least afford.
Here it compounds: the user is already spending working memory on the high-stakes task (did
I pick the right form, will I make a mistake), and the screen asks them to spend more just
locating the entry point. Every second deciding where to start is a second of rising "am I
doing this right?" — exactly the doubt that makes anxious filers abandon.

**Fix:**
- Make the upload button the dominant element — larger (64px height), filled green, positioned above the fold.
- Collapse the instructional text behind a "What do I need?" disclosure that opens only when the user is unsure.
- Replace the bare checkmark on completed uploads with a confirmation line ("✓ 2023 W-2 from Acme Corp").
- After: one obvious place to start, instructions a tap away, and a confirmation that names what was uploaded ("✓ 2023 W-2 from Acme Corp").

**KB Reference:** UX-081 — Affordance Clarity: Make Interactivity Self-Evident
> Support: "This deliberate evaluation is System 2 processing — effortful and fatiguing."

---

### [Issue-02] Star icon on the upload button reads as "favorite"
`VISUAL` · UX-392 — Affordances: Make Interaction Cues Visible
Confidence: Act on it
Finding weight: minor

> *Fix: swap the star for an upload-arrow or document glyph so the icon names the action.*

**Evidence:** Both checklist action buttons ("Upload", "Add ID") lead with a star outline — conventionally favorite/premium, not "attach a document." *(minor weight → compressed card: no First Impressions / Visual Design / Interface Design / User Context.)*

**Fix:**
- Replace the star with an upload-arrow, +, or document glyph; keep the filled-vs-outline ranking between Required and Recommended.

**KB Reference:** UX-392 — Affordances: Make Interaction Cues Visible
> Support: "An affordance in UI design is a visual or behavioral cue that suggests an element is interactive and how to interact with it."

---

## User Context (Flow-Level) — example

**How does this design make the user feel?** Overwhelmed. Three simultaneous information
zones create the feeling of walking into a government office and being handed four forms.

**What is the user's likely state of mind?** Anxious, careful, afraid of making a
mistake. They want clear, sequential guidance — not a choose-your-own-adventure.

**Does the interface respect that state?** No. It dumps everything at once onto someone
who is already cautious and uncertain.

**What would uncommon care look like here?** Do one thing at a time: open with a single
question ("Do you have your W-2 ready?"), confirm each upload as it lands, and show what's
left in plain terms ("2 of 5 done — about 4 minutes"), not five empty checkboxes.

---

## Overall Assessment — example
**Overall: Mixed** — one structural issue keeps it out of Strong; otherwise confident and calm. Dominant risk: the upload CTA is lost among equal-weight content blocks.

Severity tally: 1 structural · 0 behavioral · 1 visual  (weight: 1 major · 1 minor)
Validator: 2 IDs resolved · 2 quote-verified · 0 unsupported-dropped
Skeptic pass: 2 kept · 0 downgraded · 0 dropped

### Top Opportunities
1. Elevate the upload CTA — make it the unambiguous primary action on the screen
2. Collapse instructions behind progressive disclosure to reduce upfront cognitive load
3. Add inline status feedback after each upload so users know the action registered

**What I'd do first:** If this were my flow, I'd fix Issue-01 first — give the upload one dominant treatment. Until the screen has a clear "start here," the other fixes are polishing a page the user can't find their way into.
```
