# ZARA Elite

A luxury fashion e-commerce front-end built with React and Vite. ZARA Elite presents a premium boutique shopping experience inspired by Zara collections, with a minimalist nude-toned design, full RTL Persian interface, and rich product interactions including quick view, 360-degree previews, cart checkout, and in-store appointment booking.

This is a client-side demo application. Product data is served from local mock files, and checkout or booking flows simulate success without a real backend.

---

## Screenshots

### Home — Hero carousel

Full-screen hero slider with collection headlines, brand partner strip, and service guarantees.

![Home hero section](src/assets/images/img1.png)

### Home — Product showcase

Filterable product grid with category tags, search, sorting, and bilingual product cards.

![Product showcase grid](src/assets/images/img2.png)

### Galleries — Fashion journal

Editorial spreads with designer quotes, lightbox images, and links into the product catalog.

![Fashion journal galleries](src/assets/images/img3.png)

### Quick view modal

Overlay product preview with size, color, quantity selection, and add-to-cart action.

![Quick view product modal](src/assets/images/img4.png)

---

## Features

| Area | Details |
|------|---------|
| **Navigation** | Sticky header with page routing, expandable search panel, mobile drawer menu |
| **Home** | Auto-rotating hero carousel, bento category grid, horizontal lookbook, featured product grid |
| **Catalog** | Dedicated products page with category tabs, tag filters, fabric care guide, and sort options |
| **Product detail** | Image gallery, simulated 360-degree rotation, size and color pickers, mock reviews |
| **Quick view** | Modal overlay for fast product inspection without leaving the current page |
| **Cart** | Slide-out drawer with quantity controls, multi-step checkout form, and order confirmation |
| **Wishlist** | Side drawer to save favorites and jump back into quick view |
| **Galleries** | Editorial journal layout with lightbox and category deep-links |
| **Contact** | Boutique location info and VIP in-store appointment booking with receipt generation |
| **UX extras** | Optional custom magnetic cursor, scroll-to-top, animated SVG accents, newsletter signup |

### Product catalog

- 20 mock products across men, women, kids, and accessories
- Prices in Iranian Toman with Persian number formatting
- Tags: New, Featured, Best Seller, Sale
- Material notes and designer descriptions per item

---

## Tech stack

| Technology | Purpose |
|------------|---------|
| [React 19](https://react.dev/) | UI library |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Vite 6](https://vite.dev/) | Dev server and production bundler |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling with custom theme tokens |
| [Motion](https://motion.dev/) | Page transitions, drawers, and micro-animations |
| [Lucide React](https://lucide.dev/) | Icon set |

### Typography

- **Vazirmatn** — Primary Persian UI font
- **Playfair Display** — Serif display for brand headings
- **Space Grotesk** — Monospace accents for prices and labels

### Design system

The app uses a custom "nude" palette defined in `src/index.css`:

- `--color-nude-base` — Warm ivory background (`#FAF6F0`)
- `--color-nude-accent` — Sahara tan accent (`#A4856E`)
- `--color-nude-dark` — Deep charcoal text (`#231911`)

Layout is RTL-first (`rtl` class on major sections) with responsive breakpoints for mobile, tablet, and desktop.

---

## Project structure

```
Zara-Elite/
├── src/
│   ├── App.tsx                 # Root state, routing, cart/wishlist logic
│   ├── main.tsx                # React entry point
│   ├── index.css               # Tailwind theme and global styles
│   ├── types.ts                # Product, CartItem, Collection interfaces
│   ├── mockData.ts             # 20 products and 3 lookbook collections
│   ├── assets/images/          # README screenshots (img1–img4)
│   └── components/
│       ├── Header.tsx          # Navigation, search, cart/wishlist triggers
│       ├── HeroSection.tsx     # Hero carousel and brand strip
│       ├── BentoCategories.tsx # Category selection grid
│       ├── Lookbook.tsx        # Horizontal collection slider
│       ├── ProductCard.tsx     # Reusable product tile
│       ├── ProductsPage.tsx    # Full catalog with fabric guide
│       ├── ProductDetailPage.tsx
│       ├── QuickViewModal.tsx
│       ├── CartDrawer.tsx      # Cart + checkout flow
│       ├── GalleriesPage.tsx
│       └── ContactPage.tsx     # Appointment booking
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
└── .env.example
```

---

## Getting started

### Prerequisites

- Node.js 18 or later
- npm (or another compatible package manager)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Zara-Elite

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

The dev server starts on [http://localhost:3000](http://localhost:3000) with host binding enabled for LAN access.

### Other scripts

```bash
npm run build    # Production build to dist/
npm run preview  # Preview the production build locally
npm run lint     # Type-check with tsc --noEmit
npm run clean    # Remove dist/ and server.js artifacts
```

### Environment variables

An `.env.example` file is included for compatibility with Google AI Studio deployment templates. The current front-end does not call the Gemini API at runtime; no environment file is required for local development.

```env
GEMINI_API_KEY="MY_GEMINI_API_KEY"
APP_URL="MY_APP_URL"
```

---

## Application architecture

### Client-side routing

Navigation is handled through React state in `App.tsx` rather than a router library. The `activePage` state switches between:

- `home` — Landing page with hero, categories, lookbook, and product grid
- `products` — Full catalog page
- `product-detail` — Single product view
- `galleries` — Fashion journal
- `contact` — Boutique contact and booking

### State management

All state lives in the root `App` component:

- **Cart** — `CartItem[]` with merge logic for duplicate size/color combinations
- **Wishlist** — `Product[]` with toggle add/remove
- **Filters** — Category, tag, search query, and sort order shared between home grid and products page

On first load, the cart is pre-populated with two sample items to demonstrate the checkout drawer.

### Data layer

Products and collections are defined in `src/mockData.ts`. Images are loaded from Unsplash URLs at runtime. To extend the catalog, add entries to the `products` array following the `Product` interface in `src/types.ts`.

---

## Pages overview

### Home

1. **HeroSection** — Three-slide carousel (8-second auto-advance) with animated SVG blueprint overlays
2. **BentoCategories** — Visual category picker that routes to the products page
3. **Lookbook** — Scrollable collection banners from `mockData.collections`
4. **Product grid** — Same filtering engine as the catalog, embedded on the home page
5. **Atelier experience** — Packaging and service highlights before the footer

### Products

Extended catalog view with category sidebar, seasonal tag chips, fabric care guide (cashmere, silk, linen, wool), and the shared `ProductCard` grid.

### Product detail

- Thumbnail gallery and optional 360-degree frame rotation
- Size and color selectors with stock feedback
- Designer notes, material breakdown, and mock customer reviews
- Add to cart with animated confirmation

### Galleries

Three editorial spreads with dual-image layouts, pull quotes, and "browse collection" actions that filter the catalog by category.

### Contact

Pasdaran boutique address, hours, map placeholder, and a VIP appointment form that generates a mock reservation code on submit.

---

## Browser support

The app targets modern evergreen browsers that support ES modules, CSS custom properties, and `backdrop-filter`. Tested layouts include mobile (drawer navigation), tablet, and desktop (sticky header, hover product actions).

---

## Limitations

This project is a UI demonstration and portfolio piece:

- No persistent storage (cart and wishlist reset on page reload)
- No payment gateway or real order processing
- No authentication backend
- Product images depend on external Unsplash URLs
- Gemini API and Express dependencies are inherited from the AI Studio template and are not used by the current source code

---

## License

This project is provided as-is for demonstration purposes. ZARA and related brand names referenced in the UI are used for design inspiration only and are not affiliated with or endorsed by Inditex or Zara.
