<div align="center">

<img src="public/images/logo.jpg" alt="LUXIANO Official Logo" width="108" />

# LUXIANO

**PREMIUM STYLE. UNFILTERED ATTITUDE.**

Digital flagship storefront, editorial lookbook, interactive brand guidelines, and Egypt-ready commerce experience for **LUXIANO** — an Egyptian youth-driven streetwear label.

**Primary Campaign:** `OWN THE FIT.` &nbsp;·&nbsp; **Secondary Campaign:** `NOT JUST WHAT YOU WEAR. WHO YOU ARE.`

[![Next.js](https://img.shields.io/badge/Next.js-15.5-090909?style=for-the-badge&logo=next.js&logoColor=F0ECE5)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-090909?style=for-the-badge&logo=typescript&logoColor=F0ECE5)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-090909?style=for-the-badge&logo=tailwindcss&logoColor=F0ECE5)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.6-741E25?style=for-the-badge)](https://www.framer.com/motion/)
[![Instagram](https://img.shields.io/badge/Instagram-@luxiano.1-481319?style=for-the-badge&logo=instagram&logoColor=F0ECE5)](https://www.instagram.com/luxiano.1/)

</div>

---

## Overview

**LUXIANO** transforms an independent, social-first streetwear brand into a full-scale digital fashion flagship. Built with **Next.js App Router**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**, the platform combines brutalist concrete editorial photography, disciplined burgundy accents, pinned scrollytelling, and an Egypt-ready e-commerce flow prepared for a future **NestJS + PostgreSQL + Prisma** modular monolith backend.

> **Important Preview Notice:** This repository currently runs in **frontend preview mode** with clearly isolated demo catalog entries (`src/data/products.ts`), sample EGP pricing, and temporary editorial placeholder photography in `public/images/` (aside from the official `logo.jpg`). No live orders, payments, or customer credentials are processed.

---

## Visual Identity & Design System

All design tokens live in [`src/design-system/tokens.ts`](src/design-system/tokens.ts) and [`src/app/globals.css`](src/app/globals.css), and are interactively documented at **`/brand-guidelines`**.

### Color Palette

| Token | Name | HEX | Role |
| :--- | :--- | :--- | :--- |
| `--color-bg-deep` | Deep Black | `#090909` | Global canvas, editorial base, footer |
| `--color-bg-charcoal` | Charcoal | `#171717` | Product frames, secondary panels |
| `--color-brand-burgundy` | LUXIANO Burgundy | `#741E25` | Single locked primary accent, CTAs, active states |
| `--color-brand-burgundy-dark` | Dark Burgundy | `#481319` | Announcement bar, deep editorial scrims |
| `--color-text-primary` | Off White | `#F0ECE5` | Headlines, foreground copy, primary controls |
| `--color-text-muted` | Concrete Gray | `#A5A19C` | Metadata, secondary copy, muted navigation |

### Typography Pairing

| Role | Family | Characteristics |
| :--- | :--- | :--- |
| **Display & Campaigns** | `Anton` | Heavy condensed uppercase poster impact (`italic` slant for campaign headlines) |
| **Interface & Commerce** | `Manrope` | Geometric sans-serif with tabular numerals for EGP prices (`400–800`) |
| **Arabic Companion (RTL)** | `IBM Plex Sans Arabic` | Harmonized bilingual support toggled via the navbar `AR / EN` switcher |

---

## Key Features & Flagship UX

- **Real Brand Mark Integration**: Uses the authentic `logo.jpg` emblem across the navbar, footer, woven campaign patch, Instagram crest tile, brand manual, and a matching vector SVG favicon ([`src/app/icon.svg`](src/app/icon.svg)).
- **Pinned Shop-the-Look Editorial Scrollytelling** ([`StickyEditorialLooks.tsx`](src/components/campaigns/StickyEditorialLooks.tsx)): Sticky left editorial frame with clickable garment coordinate pins (`+`) and inline Quick Add size matrix (`30 / 32 / 34 / 36`) that transitions smoothly as you scroll through chapters.
- **Draggable Fit Comparison Blade** ([`FitCompareSlider.tsx`](src/components/editorial/FitCompareSlider.tsx)): Touch-, mouse-, and keyboard-accessible split comparator on `/style-guide` allowing shoppers to drag across **Baggy**, **Straight**, and **Wide Leg** silhouettes.
- **Optical Fabric Weave Loupe** ([`ProductDetailClient.tsx`](src/components/product/ProductDetailClient.tsx)): Cursor-tracked `1.85×` hover magnification on product detail images plus full-screen click-to-zoom lightbox.
- **Velocity-Reactive Kinetic Marquee** ([`KineticMarquee.tsx`](src/components/ui/KineticMarquee.tsx)): Editorial ticker whose drift speed and direction respond smoothly to scroll velocity while honoring `prefers-reduced-motion`.
- **Global `⌘K` / `Ctrl+K` Command Search Palette** ([`SearchModal.tsx`](src/components/layout/SearchModal.tsx)): Keyboard-first instant jump navigation and live catalog search.
- **Fixed-Backdrop Campaign Parallax & Scroll Progress**: Desktop `bg-fixed` macro denim banner ([`BrandBanner.tsx`](src/components/campaigns/BrandBanner.tsx)) paired with a spring-damped `2px` burgundy top scroll hairline ([`ScrollProgressBar.tsx`](src/components/ui/ScrollProgressBar.tsx)).
- **Egypt-Ready Checkout Flow** ([`CheckoutClient.tsx`](src/components/checkout/CheckoutClient.tsx)): 4-step preview flow with `EGP` currency, `+20 / 01x` Egyptian mobile validation, 12 governorates with dynamic city/district lists ([`egyptLocations.ts`](src/data/egyptLocations.ts)), Cash on Delivery option, and promo code testing (`LUXIANO10`).
- **Interactive Brand Guidelines Manual (`/brand-guidelines`)**: Standalone design reference with copyable HEX swatches, live surface contrast tester, editable typography & weight playground, logo surface switcher, and NestJS API module map.

---

## Route Architecture (55 Built Routes)

| Group | Routes |
| :--- | :--- |
| **Flagship & Storefront** | `/`, `/shop`, `/new-arrivals`, `/collections`, `/collections/[slug]`, `/categories/[slug]`, `/search`, `/product/[slug]` |
| **Editorial & Brand World** | `/lookbook`, `/campaigns`, `/campaigns/[slug]`, `/journal`, `/journal/[slug]`, `/style-guide`, `/brand-story`, `/about` |
| **Shopping & Member Portal** | `/cart`, `/checkout`, `/checkout/success`, `/wishlist`, `/account`, `/account/profile`, `/account/orders`, `/account/orders/[id]`, `/account/addresses`, `/account/wishlist`, `/account/settings` |
| **Support & Legal** | `/contact`, `/faq`, `/size-guide`, `/shipping`, `/returns`, `/order-tracking`, `/privacy`, `/terms` |
| **Internal Brand System** | `/brand-guidelines` (`robots: noindex, nofollow`) |
| **SEO & Metadata** | `/sitemap.xml`, `/robots.txt`, `/icon.svg`, JSON-LD `Product` schema on PDP |

---

## Project Structure

```text
src/
├── app/                      # Next.js App Router pages, layouts, metadata, sitemap & robots
├── components/
│   ├── brand/                # Interactive /brand-guidelines manual
│   ├── campaigns/            # BrandBanner, FeaturedCollections, OurStory, StickyEditorialLooks, StickyFitShowcase, StyleInspiration
│   ├── cart/                 # Full shopping bag page client
│   ├── catalog/              # Multi-facet ShopCatalogClient, SearchPageClient, WishlistClient
│   ├── categories/           # ShopByFit campaign panels
│   ├── checkout/             # 4-step Egypt checkout preview
│   ├── editorial/            # FitCompareSlider & StyleGuideClient
│   ├── footer/               # Flagship dark footer & newsletter
│   ├── hero/                 # Full-bleed parallax HeroCampaign slider
│   ├── layout/               # StoreProvider, StoreShell, AnnouncementBar, CartDrawer, SearchModal, AccountModal, PolicyModal
│   ├── navigation/           # Sticky Navbar (with EN/AR & ⌘K) & MobileMenuDrawer
│   ├── product/              # ProductDetailClient (loupe zoom, sticky buy panel, related/recent)
│   ├── products/             # NewArrivals, ProductCard, QuickViewModal
│   ├── social/               # InstagramGallery (@luxiano.1)
│   └── ui/                   # LuxianoLogo, PageHeader, KineticMarquee, ScrollProgressBar, Reveal
├── data/                     # Isolated demo datasets (products, categories, collections, editorial, egyptLocations, siteConfig)
├── design-system/            # Single-source-of-truth design tokens
├── lib/                      # Class-name & EGP currency formatters
├── services/api/             # Typed NestJS modular monolith API contracts & adapter
└── types/                    # Shared TypeScript interfaces
```

---

## Local Development

### Prerequisites
- **Node.js** `20+` (verified on `v26.13.0`)
- **npm** `10+`

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Type-check and build for production
npx tsc --noEmit && npm run build

# 4. Run production server locally
npm run start
```

Open [http://localhost:3000](http://localhost:3000) to view the flagship storefront, or [http://localhost:3000/brand-guidelines](http://localhost:3000/brand-guidelines) for the interactive brand manual.

### Environment Variables

All environment variables are optional in preview mode:

| Variable | Description | Default |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD_EGP` | Configurable free shipping threshold shown in the announcement bar and cart progress bar | `1500` |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin used by `metadataBase`, Open Graph, and sitemap generation | `https://luxiano.store` |
| `NEXT_PUBLIC_API_BASE_URL` | Base URL for the future NestJS API (`src/services/api/client.ts`). When unset, the storefront uses isolated local demo data | _(unset — demo mode)_ |

---

## Future Backend Integration (NestJS Modular Monolith)

The frontend is decoupled from its data layer through [`src/services/api/contracts.ts`](src/services/api/contracts.ts) and [`src/services/api/client.ts`](src/services/api/client.ts), ready to connect to a separate **NestJS + PostgreSQL + Prisma** modular monolith covering:

`AuthModule` · `UsersModule` · `ProductsModule` · `CategoriesModule` · `CollectionsModule` · `InventoryModule` · `CartModule` · `OrdersModule` · `PaymentsModule` · `ShippingModule` · `DiscountsModule` · `ContentModule`

### Pre-Launch Replacement Checklist
- [ ] Replace temporary demo product entries, prices, and placeholder photography in `src/data/products.ts` and `public/images/` with approved LUXIANO assets.
- [ ] Supply official flat-lay garment measurements (cm) per SKU for `/size-guide` and PDP accordions.
- [ ] Configure live `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_SITE_URL`, and `NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD_EGP`.
- [ ] Connect verified Egyptian payment gateway credentials (e.g., Paymob) and live courier rates before enabling production checkout.
- [ ] Review and finalize `/privacy`, `/terms`, `/shipping`, and `/returns` policies.

---

## Deployment

### Vercel (Recommended)
1. Push this repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com/) — Next.js App Router is auto-detected.
3. Optionally set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD_EGP` in **Project Settings → Environment Variables**.
4. Deploy. All 55 static, SSG, and dynamic routes build cleanly with zero warnings.

---

<div align="center">

**LUXIANO** — [Instagram @luxiano.1](https://www.instagram.com/luxiano.1/)

*OWN THE FIT. · OWN THE LUXURY.*

</div>
