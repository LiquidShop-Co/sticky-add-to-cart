# Sticky Add-to-Cart Bar

> **Always-visible buy button that drives conversions.**

A native Shopify sticky bar that appears as customers scroll past the main Add to Cart button — with inline variant selector, quantity picker, and live price display. No app, no monthly fee.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Shopify OS 2.0](https://img.shields.io/badge/Shopify-OS%202.0-96BF48)](https://shopify.dev/docs/themes/os20)
[![Free Download](https://img.shields.io/badge/Download-Free-brightgreen)](https://liquidshop.co/script/sticky-add-to-cart)

---

## The Problem

Customers scroll past the Add to Cart button and forget to buy. Sticky cart apps charge $10–15/month for a simple fixed bar — that's $120–180/year for a CSS `position: sticky` and a scroll observer.

## The Solution

A native sticky bar that auto-shows when the customer scrolls past the main ATC button, with full variant selection and live pricing — all in **2.4kb** of native Liquid, CSS, and minimal JS.

---

## Features

- ✅ Auto-show on scroll past the main ATC button
- ✅ Inline variant selector synced with the main product form
- ✅ Quantity picker
- ✅ Live price display with compare-at price (strikethrough)
- ✅ Smooth slide-in / slide-out animation
- ✅ Mobile-optimized bottom bar layout

## Tech Specs

| Property | Value |
|---|---|
| **Language** | Liquid + Vanilla JS + CSS |
| **Weight** | 2.4kb |
| **Theme Compat** | Shopify OS 2.0 (Dawn-ready) |
| **JS Required** | Minimal (scroll observer) |
| **API Version** | 2024-01+ |
| **Replaces** | Sticky Cart apps (~$12/mo) |

---

## Installation

### Option 1 — Self Install (Free)

1. Copy `section-sticky-atc.liquid` into your theme's `sections/` folder
2. Copy `sticky-atc.css` into your theme's `assets/` folder
3. Copy `sticky-atc.js` into your theme's `assets/` folder
4. Add the section to your product page template (it will auto-position as a sticky footer)
5. Reference assets in your theme layout:
   ```liquid
   {{ 'sticky-atc.css' | asset_url | stylesheet_tag }}
   {{ 'sticky-atc.js' | asset_url | script_tag }}
   ```

### Option 2 — Professional Installation ($20)

Let our team handle it within 24 hours.
👉 [Request Installation](https://liquidshop.co/script/sticky-add-to-cart)

---

## File Structure

```
sticky-add-to-cart/
├── section-sticky-atc.liquid   ← Main section (add to sections/)
├── sticky-atc.css              ← Styles (add to assets/)
├── sticky-atc.js               ← Scroll observer logic (add to assets/)
└── README.md
```

---

## License

MIT © [LiquidShop by Vsteq Softwares Private Limited](https://liquidshop.co)

Free to use, modify, and distribute. See [LICENSE](LICENSE) for full terms.

---

## More Free Tools

Visit **[liquidshop.co](https://liquidshop.co)** for the full collection of native Liquid tools that replace Shopify apps.
