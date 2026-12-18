# ShopEase — Mini E-Commerce Store

A multi-page, stateful e-commerce app built with **React 18**, **React Router v6**, **React Context** and **Framer Motion**. It starts from a static HTML/CSS product card and turns it into a full storefront with filters, a cart saved between visits, checkout with form validation, dark mode and animated page transitions.

![ShopEase home page](docs/screenshots/home-light.png)

---

## Getting started

**Requirements:** Node.js 18 or newer, and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Build for production (output goes to dist/)
npm run build

# 4. Preview the production build locally (http://localhost:4173)
npm run preview
```

### Deploying

The repo works on both hosts without extra configuration:

- **Vercel:** import the repo and accept the detected **Vite** preset. `vercel.json` rewrites every path to `index.html`, so deep links like `/product/3` work.
- **Netlify:** set the build command to `npm run build` and the publish directory to `dist`. `public/_redirects` handles client-side routes.

---

## Features

### Pages (React Router)
| Route | Page |
| --- | --- |
| `/` | Home: product listing with filters |
| `/product/:id` | Product detail, with a "not found" message for unknown IDs |
| `/cart` | Cart with line items and totals |
| `/checkout` | Checkout form, then an order success screen |
| `*` | 404 page |

### Product listing
- 19 products in [`src/data/products.json`](src/data/products.json), across the categories **audio, wearables, accessories and gadgets**.
- **Filters sidebar:**
  - category checkboxes with a count for each category
  - minimum and maximum price, with a warning when min is higher than max
  - sort by featured, price (low to high or high to low), name (A–Z or Z–A), or top rated
- **Search** across product name, category and description.
- Filter state is handled by **`useReducer`** in [`src/reducers/filtersReducer.js`](src/reducers/filtersReducer.js). It's kept in `sessionStorage`, so filters survive a visit to a product page and back.
- An empty state with a "Clear all filters" button appears when nothing matches.

### Cart (global state)
- **`CartContext`** provides `addItem`, `removeItem`, `updateQty` and `clearCart`, plus the derived `totalItems`, `subtotal`, `tax` and `total`.
- The navbar badge shows the total item count and animates when it changes.
- The cart is **saved to `localStorage`** and loaded back on page load. Saved data is checked on the way in, so a corrupted value can't crash the app, and open tabs stay in sync.
- Quantities can't go above a product's stock.
- The cart page shows line items with quantity steppers, the **subtotal, 10% tax and grand total**, and buttons to remove one item or clear the cart.

### Product detail
- Reads the `:id` route parameter and looks up the product.
- A quantity selector and an **Add to Cart** button. The button is disabled once the whole stock is in the cart.
- **Related products** from the same category are shown below.
- An unknown ID (for example `/product/999`) shows a 404-style "Product not found" message.

### Checkout
- **Controlled inputs** for name, email and address.
- Validation:
  - every field is required
  - the email must match `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`
  - minimum lengths for the name and address
- Errors show after you leave a field and when you submit. Submitting with errors moves focus to the first invalid field.
- On submit, a short simulated processing step runs, then a **success screen** shows the order number and summary, and the **cart is cleared**.

### Design
The visual design follows the conventions of leading retail sites (Apple, Nike, Zara, ASOS) and Baymard Institute's e-commerce UX research:

- **Monochrome, photography-led.** Black ink on white (or the reverse in dark mode), set in the Geist typeface with large, tightly spaced headlines. Colour is used only where it means something: an orange "Bestseller" / "Just in" label, a green "% off", and red for errors.
- **Hero:** one campaign image on a black band that blends into the product photo, so the whole product is visible. The headline sits beside it, with a white "Shop now" button.
- **Featured** product tiles, **Shop by category** photo cards (click one to filter the grid, click again to clear it) and a split **Limited offer** band.
- **Product cards** show the same fields in the same order: label, title, category, rating with review count, then price, old price and saving. The "Add to Cart" button appears on hover with a mouse and is always visible as a "+" on touch screens.
- **Filters**, following Baymard's research:
  - a counter beside each option
  - removable chips for applied filters above the results
  - a full-screen drawer on mobile with a live "Show N results" button
- **Toasts** show a thumbnail of the product just added to the cart, below the navbar, the way Nike does.
- The sticky navbar has a **search box**. Searching from any page jumps to the matching products. Footer category links (`/?category=audio`) jump straight to a filtered grid.
- Images are served at the size the layout needs (`srcset`, WebP/AVIF), so the page loads less data.

### UI / UX
- **Fully responsive.** Below 900px the sidebar becomes an off-canvas drawer, which closes with Esc, a tap outside or the close button. Phones get a 2-column grid.
- **Dark mode toggle**, saved in `localStorage`. The store always opens in light mode; switching to dark is remembered for your next visit. A small inline script applies the theme before React loads, so there's no white flash.
- **Toast notifications** on add to cart and remove, with enter and exit animations, a progress bar and a "View cart" link.
- **Loading skeletons** on the first product load, simulated with `setTimeout`.
- **The current page's nav link is highlighted** using `NavLink`.
- **Framer Motion**, used sparingly: page cross-fades, the product grid re-flowing smoothly when filters change, toast entrances and the success checkmark. Users with "reduce motion" enabled in their OS get reduced animation.
- Accessibility: a skip link, labelled icon buttons, `aria-live` regions for the result count and toasts, and visible focus outlines.

### Bonus checklist
- [x] `useReducer` for filters
- [x] Skeleton loading
- [x] Toast animations
- [x] Framer Motion transitions
- [ ] Deployed live URL: ready to deploy (see [Deploying](#deploying)); add your link here.

---

## Screenshots

| Home (light) | Home (dark) |
| --- | --- |
| ![Home light](docs/screenshots/home-light.png) | ![Home dark](docs/screenshots/home-dark.png) |

| Loading skeletons | Filters + sort |
| --- | --- |
| ![Skeletons](docs/screenshots/loading-skeletons.png) | ![Filtered](docs/screenshots/home-filtered.png) |

| Product detail | Product detail (dark) |
| --- | --- |
| ![Product detail](docs/screenshots/product-detail.png) | ![Product detail dark](docs/screenshots/product-detail-dark.png) |

| Cart | Toast notification |
| --- | --- |
| ![Cart](docs/screenshots/cart.png) | ![Toast](docs/screenshots/toast.png) |

| Checkout validation | Order success |
| --- | --- |
| ![Checkout](docs/screenshots/checkout-validation.png) | ![Success](docs/screenshots/order-success.png) |

| 404 page | Mobile home | Mobile filters drawer | Mobile cart |
| --- | --- | --- | --- |
| ![404](docs/screenshots/not-found.png) | ![Mobile home](docs/screenshots/mobile-home.png) | ![Mobile filters](docs/screenshots/mobile-filters.png) | ![Mobile cart](docs/screenshots/mobile-cart.png) |

---

## Project structure

```
src/
├── App.jsx                  # Providers, router, animated routes
├── main.jsx                 # React entry point
├── index.css                # All styles (starter tokens + dark theme + responsive)
├── data/
│   └── products.json        # 19 products
├── context/
│   ├── CartContext.jsx      # Cart state (useReducer), localStorage saving, totals
│   ├── ThemeContext.jsx     # Light/dark theme, saved in localStorage
│   └── ToastContext.jsx     # Toast queue with auto-dismiss
├── hooks/
│   ├── useAddToCart.js      # Add to cart + toast, respects stock
│   ├── useDocumentTitle.js
│   ├── useLocalStorage.js
│   └── useProducts.js       # Simulated loading, categories, price bounds
├── reducers/
│   └── filtersReducer.js    # Filter actions and state
├── utils/
│   ├── filterProducts.js    # Search / category / price / sort
│   ├── format.js            # Currency, rounding, discount helpers
│   ├── image.js             # Responsive image URLs (srcset, modern formats)
│   └── validation.js        # Checkout validation + email regex
├── components/
│   ├── Navbar.jsx           # Announcement bar, active links, search, cart badge, theme toggle
│   ├── Hero.jsx             # Campaign hero
│   ├── FeatureTiles.jsx     # Two featured products
│   ├── CategoryTiles.jsx    # "Shop by category" photo cards
│   ├── OfferBanner.jsx      # Limited-offer band
│   ├── FilterChips.jsx      # Removable applied-filter chips + result count
│   ├── SectionHeading.jsx
│   ├── Filters.jsx          # Sidebar / mobile drawer
│   ├── SearchBar.jsx
│   ├── ProductGrid.jsx      # Animated grid + skeletons
│   ├── ProductCard.jsx      # The starter card, converted to React
│   ├── ProductCardSkeleton.jsx
│   ├── ProductImage.jsx     # Fade-in + offline fallback
│   ├── QuantityStepper.jsx
│   ├── RelatedProducts.jsx
│   ├── CartItem.jsx
│   ├── CartSummary.jsx
│   ├── CheckoutForm.jsx
│   ├── ToastContainer.jsx
│   ├── PageTransition.jsx
│   ├── EmptyState.jsx
│   ├── Rating.jsx
│   ├── Footer.jsx
│   └── Icons.jsx
└── pages/
    ├── Home.jsx
    ├── ProductDetail.jsx
    ├── Cart.jsx
    ├── Checkout.jsx
    └── NotFound.jsx
```

### Component tree

```
App
├── ThemeProvider
├── CartProvider
├── ToastProvider
└── Router
    ├── Navbar (cart badge, dark mode toggle)
    ├── Routes (AnimatePresence)
    │   ├── Home (Hero, FeatureTiles, CategoryTiles, OfferBanner, Filters, FilterChips, SearchBar, ProductGrid, ProductCard)
    │   ├── ProductDetail (QuantityStepper, RelatedProducts)
    │   ├── Cart (CartItem, CartSummary)
    │   ├── Checkout (CheckoutForm, CartSummary)
    │   └── NotFound
    ├── Footer (features strip)
    └── ToastContainer
```

---

## Notes

- Product photos are loaded from Unsplash at the exact size each spot needs. Very wide photos (the speaker and keyboards) are never cut off: in square frames the spare space is filled with a soft blur of the same photo, and on the product page they show at their own shape. If an image can't load, for example offline, a labelled placeholder is shown instead.
- Tax is a flat 10% and shipping is free. No real payment is taken.
- Data saved in the browser: `shopease-cart` and `shopease-theme` in `localStorage`, and `shopease-filters` in `sessionStorage`.

## Tech stack

React 18 · React Router 6 · Framer Motion 11 · Vite 5 · plain CSS (custom properties)
