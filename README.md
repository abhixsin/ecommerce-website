# KOVA Studio — E-Commerce Website

A responsive, minimalist tech & everyday carry storefront built with **HTML**, **CSS**, and **Vanilla JavaScript**.

**Live Demo:** [https://abhixsin.github.io/ecommerce-website/](https://abhixsin.github.io/ecommerce-website/)

---

## Features

- **Modern Storefront Header**: Sticky navigation with live product search, category quick-links, saved wishlist drawer counter, and cart drawer badge.
- **Editorial Hero & Curated Catalog**: 12 tech and lifestyle products across Audio, Workspace, Wearables, and Accessories, each illustrated with custom inline SVGs (no external image dependencies).
- **Interactive Filtering & Sorting**: Filter by category, maximum price slider, minimum star rating, and search query; sort by Featured, Price (Low–High / High–Low), and Top Rated, with URL query-parameter sync and empty-state reset.
- **Product Quick View Modal**: Full product specifications, interactive finish/color selector (dynamically updating the product illustration), Add to Cart, and Wishlist toggle.
- **Slide-Over Cart & Wishlist Drawers**: Per-variant item management, quantity steppers, promo code support (`SAVE10` for 10% off, `WELCOME15` for 15% off), automatic free shipping over $150, and `localStorage` persistence.
- **Simulated Checkout & Receipt**: Tabbed payment options (Card, UPI, Cash on Delivery) with client-side field validation, live order summary, and an itemized order confirmation receipt with generated order ID.
- **Accessible & Zero Native Popups**: Uses toast notifications, slide-over drawers, and keyboard-accessible modals instead of browser `alert()`/`confirm()`/`prompt()` dialogs.

---

## Tech Stack

- **HTML5** — Semantic storefront markup and accessible dialogs
- **CSS3** — Custom properties, CSS Grid, Flexbox, sticky layout, and responsive breakpoints
- **Vanilla JavaScript (ES6+)** — State management, URL filter sync, SVG product rendering, `localStorage` persistence, and form validation

---

## Project Structure

```text
ecommerce-website/
├── index.html   # Storefront layout, modals, and drawers
├── styles.css   # Responsive design system and component styles
├── app.js       # Catalog data, SVG illustrations, cart/wishlist, and checkout logic
└── README.md    # Project documentation
```

---

## Running Locally

Open `index.html` directly in any modern browser, or serve the root folder with a static server (for example `npx serve .` or VS Code Live Server). All asset paths are relative so the site deploys cleanly from `/` on GitHub Pages.
