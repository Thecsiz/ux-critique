---
id: UX-243
title: White-Label and Theme Customization for B2B SaaS
category: Enterprise & B2B Patterns
subcategory: Multi-Tenancy
tags: [enterprise, customization, design-tokens]
practicality: 3
wireframe: true
implementation_type: prose
verifiability: mixed
practicality_reason: "B2B pattern relevant for products with complex organizational or compliance requirements"
---

# UX-243 — White-Label and Theme Customization for B2B SaaS

**Category:** Enterprise & B2B Patterns · Multi-Tenancy
**Practicality:** ⭐⭐⭐ (3/5) — Moderate

---

## Wireframe

```
WHITE-LABEL CUSTOMIZATION SCOPE
┌─────────────────────────────────────────────────────────────────┐
│ Basic Branding (most tenants need this):                        │
│  ✓ Logo (light and dark variants)                               │
│  ✓ Primary brand color (one color, system derives variants)     │
│  ✓ Favicon                                                      │
│  ✓ Product name (browser title, email sender name)             │
│                                                                 │
│ Advanced (select enterprise/OEM customers):                     │
│  ✓ Custom domain (customer.app.com → yourcompany.com)           │
│  ✓ Full color theme (primary, secondary, surface)               │
│  ✓ Custom CSS overrides (controlled sandbox)                    │
│  ✓ Remove vendor branding ("Powered by [Vendor]" removal)       │
│  ✓ Custom email templates                                       │
│                                                                 │
│ Preview: [Apply theme] → see live preview before publishing     │
└─────────────────────────────────────────────────────────────────┘
```

---

## Context
B2B SaaS products sold to enterprise customers who embed the product in their own branded environment — HR platforms, customer portals, partner-facing tools. Also relevant for reseller/OEM arrangements where the vendor's product is sold under a partner's brand.

## What & Why
White-labeling is a business requirement before it's a UX requirement. Enterprise customers who use a product as part of their customer-facing experience (a client portal, a partner dashboard, a customer-facing reporting tool) need it to look like their product, not the vendor's.

The UX design challenge is building a customization system that:
1. **Prevents branding disasters**: a customer uploads a magenta logo and a green primary color — the combination is unusable. The system must derive a usable color scheme from the input, not blindly apply it.
2. **Is accessible**: custom brand colors must still meet WCAG contrast requirements when used as text or interactive element backgrounds. The system should validate and warn.
3. **Is previewed before publishing**: see UX-230 — changes should be visible before going live
4. **Is technically robust**: custom CSS overrides (if offered) must be sandboxed — customers should not be able to break core UI or create security vulnerabilities via CSS
5. **Has clear scope**: what can be customized? What cannot? Clear documentation prevents expectation mismatches.

The tiering is important: most customers want logo + primary color. Only OEM/reseller customers need full white-labeling. Building full white-labeling from day one for all customers creates unnecessary complexity and maintenance burden.

Technically, white-labeling is only feasible with a well-implemented design token system (UX-186) — the brand color must be a token that propagates through the design system, not a hardcoded value scattered across components.

## How to Implement
1. Build logo upload: accept SVG or high-resolution PNG; dark and light variants separately; enforce minimum dimensions
2. Implement primary color picker with validation: input hex → derive full color scale (primary, hover, active, light variant) → validate contrast → preview
3. Apply via CSS custom properties at the `:root` level: changing the token values cascades through the design system
4. Preview mode: see UX-230 — live preview with role and viewport switching
5. Custom domain: CNAME support, TLS provisioning (Let's Encrypt), and DNS verification in admin panel
6. Scope-limit custom CSS overrides: use iframe isolation or CSS containment; prohibit `position: fixed` globally
7. Test the most common brand color combinations: pastels, very dark colors, low-saturation neutrals — ensure the system handles edge cases

## Sources
- Salesforce Experience Cloud: White-label and branding — salesforce.com
- Google Material Design: Dynamic color — m3.material.io/styles/color/dynamic-color/overview
- Nielsen Norman Group: Consistent Branding — nngroup.com/articles/brand-and-personality
