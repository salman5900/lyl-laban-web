# Lyl Laban — Egypt's Milk, Crafted Fresh

**Live Site:** https://salman5900.github.io/lyl-laban-web/

Official web showcase and interactive menu application for **Lyl Laban** — celebrating Cairo's slow-simmered **Kashta** cream bowls, layered dessert tins, chilled cakes, and thick shakes in India (`100% Vegetarian · INR ₹`).

## Features

- **Launch Welcome Curtain & Milk-Drop Cursor:** Launch-only brand mark video reveal with `multiply` paper integration, upward curtain wipe (`Esc` / tap to skip, reduced-motion safe), and a Milk-Drop pointer with 3-droplet click splash.
- **Split-Horizon Hero Stage:** Milk Cream (`#F7F8E9`) & Royal Splash Blue (`#1866B7`) canvas with self-hosted `Anton` headlines behind a tilted, levitating product cutout, `4.1s` pause-on-hover flagship cycler, and authentic FSSAI green vegetarian badge.
- **Scroll-Pinned Story Stack:** 4-card sticky vertical narrative (*Real Kashta Craft*, *The Viral Bowls*, *Crunch Meets Cream*, *100% Veg, Made Daily*).
- **Multi-Page Menu & Inquiry Handoff:**
  - `/` — Home Showcase (Hero, Sticky Story Stack, Interactive Series Preview, Footer)
  - `/desserts` — Filterable Dessert Series cards with live Flavor Variant switching + Signature Treats + pre-filled WhatsApp Inquiry Handoff
  - `/juices` — Preview Beverage Bar (*Cream Shakes*, *Fruit Coolers*, *Nut & Cocoa*)
  - `/about` — Cairo Kashta craft & 100% vegetarian kitchen promises
  - `/contact` — Editable kitchen channels (`src/data/brand.ts`) & validated 3-way Inquiry Form (*Store & Order Help*, *Events & Bulk Catering*, *Franchise Inquiry*)

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling & Motion:** Tailwind CSS v4 + Framer Motion
- **Routing & Icons:** React Router + Lucide React

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Configuration

Update store addresses, hours, WhatsApp numbers, email, and delivery storefront URLs in `src/data/brand.ts`, desserts in `src/data/desserts.ts`, and beverages in `src/data/juices.ts`.

## Deployment (GitHub Pages CI/CD)

Pushing to `main` automatically builds `dist/` and deploys it to the `gh-pages` branch via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

```bash
git push origin main
```

In your GitHub repository under **Settings → Pages**, verify **Source** is set to **Deploy from a branch** with branch `gh-pages` and folder `/ (root)`.
