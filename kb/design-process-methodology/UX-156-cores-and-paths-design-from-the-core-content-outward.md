---
id: UX-156
title: Cores and Paths — Design From the Core Content Outward
category: Design Process & Methodology
subcategory: Design Methods
tags: [information-architecture, content-priority, layout, visual-hierarchy, design-thinking]
practicality: 4
wireframe: false
implementation_type: prose
verifiability: mixed
practicality_reason: "Widely adopted methodology applicable to most product development workflows"
related:
  - id: UX-174
    type: complements
---

# UX-156 — Cores and Paths — Design From the Core Content Outward

**Category:** Design Process & Methodology · Design Methods
**Practicality:** ⭐⭐⭐⭐ (4/5) — High

---

## Context
Use when starting layout design for any content-driven screen: article pages, product detail pages, profile pages, record detail views, or any screen where a primary content object is the reason the user is on the page. Prevents the common failure of designing navigation and chrome before defining what the page is fundamentally for.

## What & Why
"Cores and Paths" is a design method articulated by Stephen Hay (*Responsive Design Workflow*, 2013) and related to Jeff Zeldman's content-first design principles. The principle: **every page exists to present a core content object.** Design the core first, then the paths (ways in and out of the page), then the chrome (navigation, header, footer, sidebar).

The method inverts the typical (broken) design process where designers start with the navigation template, then fill in content as an afterthought. When navigation is designed first, content gets squeezed into the remaining space. When content is designed first, navigation is sized and positioned to support the content — not compete with it.

**Core:** The primary reason the user came to this page. For a product detail page: the product (image, name, price, description, buy button). For a news article: the article text. For a user profile: the user's name, photo, and primary information. The core is singular — if you can identify two equally important things, you haven't identified the core yet.

**Paths:** The navigation that leads users into this page and out from it. Internal links, related content, breadcrumb navigation, back button behavior. Paths are secondary — they support access to the core but don't compete with it for visual prominence.

**Chrome:** Headers, footers, global navigation, branding, advertising. Chrome is tertiary — necessary for the product but not for the page's core purpose.

The sequence: define core → design core → add paths → add chrome. This sequence ensures the most important content receives the most design attention.

## How to Implement
1. **Write a one-sentence "core statement" for every screen.** "This page exists to [present/enable] [what]." If you can't write this sentence, the screen's purpose is unclear — resolve that before designing.
2. **Start every new page design with a blank canvas and the core content only.** No navigation, no header, no sidebar. Just the core. Design it first.
3. **Size the core for the primary viewport.** The core should be visible "above the fold" on the most common screen size for this page's users. Everything else scrolls.
4. **Add paths after core is designed.** What does the user do after consuming the core? Where might they want to go? Design these navigation paths relative to the core, not as a navigation template.
5. **Add chrome last.** The global navigation and footer are the same on every page — add them last, sized to fit around the core.
6. **Apply the "remove chrome" test.** Remove the navigation, header, and footer from your design. Is the remaining content still the right thing? If the page loses its purpose without chrome, the core wasn't designed well.

## Sources
- Hay, S. — *Responsive Design Workflow* (2013), New Riders
- Zeldman, J. — "The Thrilling Future of Responsive Design" (zeldman.com, 2010)
- Nielsen Norman Group — "Prioritizing Web Usability" (nngroup.com)
- Cooper, A. — *About Face: The Essentials of Interaction Design* (2014), Wiley
- Lupton, E. — *Thinking with Type* (2010), Princeton Architectural Press
