# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite + TypeScript + Tailwind CSS + React Router + Motion (Framer Motion), targeting static hosting on Vercel with no backend required for MVP.

## Users

Urban dessert lovers in India discovering Lyl Laban's Egyptian milk-and-cream desserts and thick shakes on mobile and desktop before visiting or ordering, alongside event planners and prospective franchise partners reaching out through Contact.

## Product Purpose

A multi-page brand showcase and interactive menu web application (`/`, `/desserts`, `/juices`, `/about`, `/contact`) that communicates Lyl Laban's Cairo-inspired dairy craft, presents the complete INR-priced menu (`₹299–₹410`), and drives conversions through direct Inquiry Handoff (WhatsApp, email, delivery links, and validated contact forms) without an online cart or checkout flow.

## Positioning

Authentic Egyptian **Kashta** (fresh clotted-milk cream) dessert craft—signature layered bowls (*Salankatiya*, *Louah*, sweet *Koshari*) and chilled tins (*Fazea*, *Hebba Cake*) prepared fresh daily and 100% vegetarian for India.

## Operating Context

Pre-visit brand discovery, mobile menu browsing, store/delivery lookup, and bulk catering or franchise inquiries in India. Menu prices are displayed in INR (`₹`) alongside the Indian FSSAI green vegetarian symbol.

## Capabilities and Constraints

- Multi-page SPA routes: Home (`/`), Desserts (`/desserts`), Juices (`/juices`), About (`/about`), and Contact (`/contact`).
- Home (`/`) contains strictly 4 bands: Hero, a 4-card scroll-pinned vertical Sticky Story Stack (`01 · Real Kashta Craft`, `02 · The Viral Bowls`, `03 · Crunch Meets Cream`, `04 · 100% Veg, Made Daily`), Featured Menu Preview linking into `/desserts` and `/juices`, and a full-bleed Footer / Visit & Order band.
- Desserts (`/desserts`) provides category filter tabs (`All`, `Salankatiya`, `Louah`, `Koshari`, `Fazea`, `Hebba Cake`, `Signature Treats`), live in-card Flavor Variant switching (updating dish visual, topping notes, and veg mark), and `"Inquire / Order via WhatsApp"` Inquiry Handoff.
- Juices (`/juices`) presents a starter 6–8 item preview catalog with base/mood filter tabs (`All`, `Cream Shakes`, `Fruit Coolers`, `Nut & Cocoa`) and an explicit `"Preview Menu"` indicator marking placeholder items/prices as replaceable.
- About (`/about`) covers Lyl Laban's Egyptian **Kashta** craft and Cairo dessert heritage.
- Contact (`/contact`) provides a 3-way Inquiry Type selector (*Store & Order Help*, *Events & Bulk Catering*, *Franchise Inquiry*), client-side validation, confirmation feedback, and direct WhatsApp/mailto handoff.
- All editable store, address, opening-hour, WhatsApp, email, social, and delivery-link placeholders are centralized in `src/data/brand.ts`.
- Strict no-fabrication constraint: zero invented ratings, street addresses, store hours, phone numbers, testimonials, or the 3D turbaned mascot from the poster.
- No cart, checkout, or payment processing in MVP.

## Brand Commitments

- **Canonical Brand Name:** **Lyl Laban** (never "Layla Ban" or "Saint Laban").
- **Logo:** Extracted transparent client logo (`public/assets/brand/lyl-laban-logo.png`) from the user-uploaded artwork, excluding the poster's 3D mascot.
- **Typography:** `Anton` (uppercase display headlines, `line-height: 0.88`, `tracking-[0.01em]`) and `Plus Jakarta Sans` (UI, navigation, body copy), self-hosted locally via `@font-face`.
- **Color Palette:** Milk Cream (`#FAF7F0` / `#F7F3EA`), Lyl Laban Royal Splash Blue (`#1565C0` / `#0F4C9C`), and Deep Cocoa/Espresso (`#3E2216`).
- **Header & Navigation:** Plain transparent top bar over the hero—extracted logo on the left, plain text links `Desserts` / `Juices` / `About` centered with sliding `#1565C0` underline and active-route marker, and `Contact` on the right as the sole button featuring a bottom-up Royal Splash Blue (`#1565C0`) liquid fill-in hover inverting text to Milk Cream (`#FAF7F0`) plus a tactile spring press (`scale(0.96)` + `#3E2216` flash). Transitions on scroll to a translucent Milk Cream (`#FAF7F0/90`) backdrop with a hairline Deep Cocoa border; collapses center links into an accessible Milk Cream drawer below `768px` while keeping logo and `Contact` visible.
- **Hero Choreography:** Bottom-to-top 3-beat entrance (masked `Anton` headline rise -> navbar & corner anchors -> central dessert floating up into the 3-layer Z-index text interlock: `z-10` solid text, `z-20` cutout dessert, `z-30` outlined text-stroke), subtle continuous levitation + soft-blurred garnish depth accents, followed by a 4.1s pause-on-hover auto-cycler across 4 flagship cutouts (*Salankatiya Pistachio Lotus*, *Louah Nutella Pistachio*, *Fazea Chocola Cake*, *Hebba Cake Pista*) with fixed headline width, live active-dessert Flavor Chip + progress indicator, factual `100% VEG · FRESH DAILY` FSSAI badge bottom-left, and `EXPLORE MENU →` CTA bottom-right.

## Evidence on Hand

- User-uploaded Lyl Laban menu poster (`media_1796623627970_df211e49.jpg`): confirms Dessert Series (*Salankatiya* `₹399`, *Louah* `₹410`, *Koshari* `₹399`, *Fazea* `₹400`, *Hebba Cake* `₹390`), Flavor Variants (*Trio*, *Pistachio Lotus*, *Kinder Nutella*, *Pistachio Nutella*, *Nutella Pistachio*, *Chocolate Kinder*, *Nutella Pistachio Kinder*, *Fazea Chocola Cake*, *Kinder*, *Pista*, *Chocolate*), Signature Treats (*Kabsa* `₹399`, *Lazy Cat* `₹299`, *Cheese Bomb* `₹350`, *Creme De La Creme* `₹390`), INR pricing, and Indian FSSAI green vegetarian symbol.
- User-uploaded brand logo (`media_1796623718455_3093c826.jpg`): confirms bubbly splash-cloud **Lyl Laban** wordmark.
- User-uploaded hero motion reference (`media_1796623679502_d5e28bbd.mp4`): confirms Z-layer headline-behind-cutout depth composition and corner anchors.
- **Explicitly Absent (must remain clearly marked editable placeholders or omitted):** verified street addresses, store opening hours, WhatsApp phone numbers, email addresses, Instagram handles, Swiggy/Zomato store URLs, customer reviews/star ratings, and finalized Juices menu items/prices.

## Product Principles

1. **Product-First Proof Over Generic Marketing:** Lead with the physical Egyptian milk-and-cream desserts and real menu structure rather than lifestyle filler or mascot decoration.
2. **Honest MVP Boundaries:** Label starter beverages as a Preview Menu, centralize unconfirmed branch details for effortless swapping, and never invent ratings or social proof.
3. **Zero-Friction Conversion Handoff:** Every dessert, juice, and event/franchise inquiry resolves immediately into a direct WhatsApp, email, or validated contact handoff instead of an empty checkout stub.
4. **Accessible Motion Discipline:** Keep entrance, levitation, cycling, and scroll-stack transitions smooth, interruptible on hover, and respectful of reduced-motion preferences.

## Accessibility & Inclusion

Target WCAG 2.1 AA across all routes: full keyboard navigation for header links, mobile drawer, category tabs, in-card Flavor Variant chips, hero switcher controls, and contact forms; minimum 4.5:1 contrast for body/placeholder text and 3:1 for large display text; visible focus indicators; and `prefers-reduced-motion` support disabling continuous levitation and auto-cycling.
