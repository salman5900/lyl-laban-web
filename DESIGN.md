---
name: Lyl Laban
description: Cairo-inspired Egyptian Kashta milk-and-cream dessert showcase built on a Milk Cream and Royal Splash Blue split horizon.
colors:
  milk-cream: "#F7F8E9"
  cream-warm: "#F5F2E6"
  royal: "#1866B7"
  royal-deep: "#0E4785"
  cocoa: "#351C14"
  cocoa-muted: "#5F4336"
  espresso: "#26130D"
  fssai-green: "#15803D"
typography:
  display:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "clamp(6.8rem, 15.6vw, 14.2rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "0.012em"
  headline:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "clamp(2.8rem, 6vw, 5.25rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "0.01em"
  title:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "clamp(2rem, 3vw, 2.6rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.01em"
  body:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.05em"
rounded:
  badge: "2px"
  input: "12px"
  media: "20px"
  card: "28px"
  card-lg: "32px"
  card-xl: "36px"
  arch: "52px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "48px"
  section: "64px"
components:
  button-contact:
    backgroundColor: "transparent"
    textColor: "{colors.royal-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "8px 24px"
  button-contact-hover:
    backgroundColor: "{colors.royal}"
    textColor: "{colors.milk-cream}"
  button-primary:
    backgroundColor: "{colors.royal}"
    textColor: "{colors.milk-cream}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.cocoa}"
    textColor: "{colors.milk-cream}"
  button-hero-cta:
    backgroundColor: "{colors.milk-cream}"
    textColor: "{colors.cocoa}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  chip-variant:
    backgroundColor: "{colors.milk-cream}"
    textColor: "{colors.cocoa}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "6px 14px"
  chip-variant-active:
    backgroundColor: "{colors.royal}"
    textColor: "{colors.milk-cream}"
  card-surface:
    backgroundColor: "{colors.cream-warm}"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.card}"
    padding: "24px"
  input-field:
    backgroundColor: "{colors.milk-cream}"
    textColor: "{colors.cocoa}"
    typography: "{typography.body}"
    rounded: "{rounded.input}"
    padding: "12px 16px"
---

# Design System: Lyl Laban

## Overview

**Creative North Star: "The Royal Splash Split Horizon"**

Lyl Laban's visual system translates Egyptian Kashta (fresh clotted-milk cream) and Cairo dessert craft into a crisp, high-contrast split-horizon world. An airy Milk Cream upper canvas meets a saturated Royal Splash Blue lower floor, anchored by Deep Cocoa and Espresso grounds for storytelling and footer bands. Photography is treated as physical product proof: tilted dessert cutouts break directly across the cream-to-blue horizon, interlocked between solid and outlined `Anton` display typography.

Rather than generic food-delivery grids or mascot-heavy packaging, the system pairs compressed uppercase display headlines with clean, geometric `Plus Jakarta Sans` UI controls. Every interactive surface resolves into direct Inquiry Handoff—flavor variant chips, WhatsApp order links, and validated catering forms—keeping the interface tactile, fast, and free of checkout clutter.

**Key Characteristics:**
- High-contrast split-horizon ground: Milk Cream (`#F7F8E9`) meeting solid Royal Splash Blue (`#1866B7`) at a sharp horizontal seam.
- Three-layer Z-index hero depth (`z-10` solid/outlined `Anton` display type, `z-20` tilted dessert cutout with bokeh pistachio garnishes, `z-30` interactive floor anchors).
- Four-surface narrative pacing in the scroll-pinned Sticky Story Stack (`cocoa`, `royal`, `cream`, `espresso`).
- Authentic Indian FSSAI green vegetarian mark (`#15803D`) paired with tabular INR (`₹`) pricing across every dessert and preview juice card.

## Colors

A disciplined dairy-and-cocoa palette pairing cool-warm Milk Cream grounds with saturated Royal Splash Blue accents and deep roasted Cocoa ink.

### Primary
- **Royal Splash Blue** (`#1866B7`): Lower hero floor (`30.08%` height), sub-page split banner copy band, active flavor/category pills, primary WhatsApp action buttons, liquid fill-in hover on `Contact`, and browser text selection (`::selection`) and caret (`caret-color`).
- **Deep Royal Blue** (`#0E4785`): Primary display headlines (`EGYPT'S MILK`), outlined `Anton` stroke (`2.8px`), INR price numerals, outlined `Contact` pill resting border and text, and secondary badges on royal surfaces.

### Secondary
- **FSSAI Vegetarian Green** (`#15803D`): Reserved strictly for the Indian FSSAI vegetarian square-and-circle mark and verified vegetarian kitchen accents.

### Neutral
- **Milk Cream** (`#F7F8E9`): Primary page ground, upper hero field (`69.92%` height), scrolled header backdrop (`rgba(247, 248, 233, 0.94)` with `backdrop-blur-md`), active hero pills, and light ink on dark/royal surfaces.
- **Warm Cream** (`#F5F2E6`): Elevated card and directory panel surface (`DessertSeriesCard`, `FeaturedMenuPreview`, `ContactPage` panels) and custom scrollbar track.
- **Deep Cocoa** (`#351C14`): Primary body copy on cream grounds, Sticky Story Stack outer ground and first card, footer ground, pressed button state, and primary dark pill buttons.
- **Muted Cocoa** (`#5F4336`): Secondary descriptions, helper text, form placeholders, and uppercase tag labels on cream surfaces.
- **Deep Espresso** (`#26130D`): Final Sticky Story Stack card surface (`100% Veg, Made Daily`), providing tonal separation above the Deep Cocoa footer.

### Named Rules
**The Split-Horizon Ground Rule.** Never muddy the cream-to-blue boundary with gradients. Milk Cream (`#F7F8E9`) and Royal Splash Blue (`#1866B7`) meet along a crisp horizontal edge so tilted dessert cutouts and outlined display type read with poster clarity.

**The Vegetarian Green Reserve Rule.** FSSAI Green (`#15803D`) appears only on the vegetarian symbol and vegetarian kitchen verification badges; never use it as a generic button or decorative accent.

## Typography

**Display Font:** `Anton` (with `Impact, sans-serif` fallback), self-hosted (`anton-400-latin.woff2`, `anton-400-latin-ext.woff2`).
**Body Font:** `Plus Jakarta Sans` (weights `400`, `500`, `600`, `700`), self-hosted (`plus-jakarta-sans-latin.woff2`, `plus-jakarta-sans-latin-ext.woff2`).

**Character:** Compressed, poster-loud uppercase `Anton` headlines (`line-height: 0.88`) carry Egyptian street-dessert energy, while wide, legible `Plus Jakarta Sans` handles navigation, ingredient notes, prices, and form controls without visual noise.

### Hierarchy
- **Display** (`400`, `clamp(6.8rem, 15.6vw, 14.2rem)` desktop / `clamp(3.4rem, 16.5vw, 5.1rem)` mobile, `line-height: 0.88`, `letter-spacing: 0.012em`, uppercase): Hero `EGYPT'S MILK` solid fill and `CRAFTED FRESH` outlined stroke (`-webkit-text-stroke: 2.8px #0E4785; paint-order: stroke fill`).
- **Headline** (`400`, `clamp(3.2rem, 8.5vw, 7.4rem)` sub-page banner / `clamp(2.8rem, 6vw, 5.25rem)` section `h2`, `line-height: 0.86–0.88`, `letter-spacing: 0.01em`, uppercase): Page split banners and home section headings.
- **Title** (`400`, `2rem–2.6rem` / `32px–42px`, `line-height: 0.9`, uppercase): Dessert series card titles, story card titles (`2.4rem–3.75rem`), and INR prices (`tabular-nums`).
- **Body** (`400` / `500`, `0.9375rem–1rem` / `15px–16px`, `line-height: 1.625`, max measure `42ch–64ch`): Dish descriptions, story summaries, and form copy.
- **Label** (`700`, `0.75rem–0.875rem` / `12px–14px`, `letter-spacing: 0.04em–0.06em`, uppercase): Nav links (`20px–24px` desktop), pill buttons, flavor chips, and form field labels.

### Named Rules
**The Anton Tight-Stack Rule.** All `Anton` display text uses `.font-display-anton` (`text-transform: uppercase`, `line-height: 0.88`, `letter-spacing: 0.01em`). Never use `Anton` for body paragraphs or multi-line ingredient descriptions.

**The Tabular Rupee Rule.** Every INR price (`₹299–₹410`), phone number, and store hour string applies `font-variant-numeric: tabular-nums` so numbers align cleanly across switching variants.

## Layout

Content sections use a centered `1380px` max-width container (`px-4 sm:px-8 lg:px-12`), while the `SiteHeader` and `SplitHorizonHero` expand to `1440px` (`md:h-[100svh] md:min-h-[700px] md:max-h-[900px]`). At the top of `/` on `md+` viewports, the header aligns logo, center links, and `Contact` pill to calibrated percentage coordinates (`3.27%`, `34.59%`, `48.04%`, `58.94%`, `84.5%`), collapsing into a compact flex bar on scroll (`scrollY > 36`) and into a full-screen Milk Cream drawer below `768px`.

The home page is strictly four vertical bands: `SplitHorizonHero` -> `StickyStoryStack` (4 sticky cards stepping `top: calc(5.75rem + index * 16px)` and scaling down by `0.032` per layer) -> `FeaturedMenuPreview` (12-column asymmetric `7/5` split) -> `SiteFooter` (4-column directory). Sub-pages share `PageSplitBanner` (`pt-32 md:pt-40`) followed by `py-12 md:py-16` content grids.

## Elevation & Depth

Surfaces are flat-by-default and separated by `1px` cocoa hairlines (`rgba(53, 28, 20, 0.14–0.18)`) or bold tonal contrast (`#F7F8E9` vs `#F5F2E6` vs `#1866B7` vs `#351C14`). Shadows appear strictly for grounded contact, sticky card stacking, and hover/highlight lift.

### Shadow Vocabulary
- **Header Scroll** (`box-shadow: 0 8px 24px rgba(53, 28, 20, 0.06)`): Scrolled translucent Milk Cream header bar.
- **Hero Floor Pill** (`box-shadow: 0 8px 22px rgba(12, 28, 60, 0.22)`): Milk Cream pills resting on the Royal Splash Blue hero floor.
- **Card Hover** (`box-shadow: 0 12px 28px rgba(53, 28, 20, 0.08)`): Hover state on `DessertSeriesCard`.
- **Card Highlighted** (`box-shadow: 0 14px 34px rgba(24, 102, 183, 0.16)`): Deep-linked/selected dessert series card with `#1866B7` border.
- **Juices Featured Panel** (`box-shadow: 0 20px 48px rgba(14, 71, 133, 0.22)`): Royal Splash Blue preview card in `FeaturedMenuPreview`.
- **Sticky Story Card** (`box-shadow: 0 24px 60px rgba(12, 18, 32, 0.28)`): Stacked story cards in `StickyStoryStack`.
- **Cutout Drop Shadow** (`filter: drop-shadow(0 24px 34px rgba(12, 24, 48, 0.42))`): Tilted hero dessert PNG cutout above a radial floor contact shadow.

### Named Rules
**The Tonal-First Separation Rule.** On cream backgrounds, group cards with `#F5F2E6` fill and `1px` `#351C14` (`14–15%` opacity) borders rather than resting drop shadows.

## Shapes

Every interactive action (buttons, flavor chips, badges, pagination dots) uses full pill geometry (`9999px` radius), contrasting against generous rounded-rectangle containers (`28px–36px` radius) and `20px` (`1.25rem`) `4:3` photographic frames. The hero's bottom story trigger introduces a signature upward arch (`rounded-t-[3.25rem]` / `52px` top radius) that bridges into the Deep Cocoa `StickyStoryStack`. Form inputs use `12px` (`rounded-xl`) corners, while the `FssaiVegMark` keeps its mandatory sharp `2px` square frame.

## Components

Tactile, pill-first controls with clear state feedback and zero hidden interactions.

### Buttons
- **Shape:** Full pill (`9999px`).
- **Contact Fill Button:** Outlined `2.5px` `#0E4785` border and text on transparent ground (`8px 24px` compact, `20px 28px` hero); bottom-up Royal Splash Blue (`#1866B7`) liquid `scaleY` fill on hover inverting text to `#F7F8E9`, plus `scale(0.96)` spring tap flashing `#351C14`.
- **Primary Action (WhatsApp / Submit):** Solid `#1866B7` or `#351C14` fill with `#F7F8E9` uppercase bold label (`12px 20px` or `14px 32px`), transitioning background between `#1866B7` and `#351C14` on hover.
- **Hero Floor CTA:** `#F7F8E9` fill with `#351C14` text (`12px 24px`), inverting to `#351C14` fill with `#F7F8E9` text on hover and shifting the trailing arrow `4px` right.

### Chips
- **Style:** Full pill (`9999px`), `6px 14px` padding, `12px` bold `Plus Jakarta Sans`.
- **State:** Unselected uses `#F7F8E9` fill with `1px` `#351C14/18` border; hover shifts border to `#1866B7`; selected (`aria-pressed="true"` / `aria-checked="true"`) uses solid `#1866B7` fill with `#F7F8E9` text.

### Cards / Containers
- **Corner Style:** `28px` (`1.75rem`) on `DessertSeriesCard` and `ContactPage` panels; `32px` (`2rem`) on `FeaturedMenuPreview`; `36px` (`2.25rem`) on desktop `StoryCardFrame`.
- **Background:** `#F5F2E6` on light pages; alternating `#351C14`, `#1866B7`, `#F7F8E9`, `#26130D` in `StickyStoryStack`.
- **Shadow Strategy:** Flat at rest on cream pages (`Card Hover` on hover, `Card Highlighted` when selected); `Sticky Story Card` shadow on stacked frames.
- **Border:** `1px` solid `#351C14` at `14–15%` opacity (`#1866B7` when highlighted).
- **Internal Padding:** `20px–24px` (`p-5 sm:p-6`) on menu cards; `24px–44px` (`p-6 sm:p-8 lg:p-11`) on story frames.

### Inputs / Fields
- **Style:** `1px` solid `#351C14` at `22%` opacity, `#F7F8E9` background, `12px` (`rounded-xl`) radius, `12px 16px` padding, `#5F4336` placeholder text.
- **Focus:** `2px` solid `#1866B7` outline with `3px` offset (`:focus-visible`).
- **Error:** `#991B1B` inline error message paired with `aria-invalid="true"` and `#FEF2F2` / `#B91C1C` alert banner.

### Navigation
- **Style:** Transparent at top of `/` (`112px–138px` tall), transitioning on scroll (`> 36px`) to `rgba(247, 248, 233, 0.94)` with `backdrop-blur-md` and `1px` `#351C14/14` bottom border. Center links (`DESSERTS`, `JUICES`, `ABOUT`) use `20px–24px` bold uppercase `#311C10` with a left-origin `2.5px` `#1866B7` underline on hover/active. Collapses below `768px` into a full-screen `#F7F8E9` drawer with `48px` `Anton` links while keeping the logo and `Contact` pill visible.

### Signature Component: Split Horizon Hero & Sticky Story Stack
- **Split Horizon Hero:** `69.92%` `#F7F8E9` / `30.08%` `#1866B7` split with 3-layer Z-interlocked `Anton` typography, `4.1s` pause-on-hover auto-cycling across 4 flagship cutouts, bottom-left FSSAI mark, center flavor pill + 4 cycle dots, bottom-right `EXPLORE MENU` CTA, and bottom-center `REAL KASHTA CRAFT` arch.
- **Sticky Story Stack:** Four scroll-pinned cards that scale down (`0.032` per step) and dim slightly (`0 -> 0.16` scrim) as subsequent cards stack into `calc(5.75rem + index * 16px)`.

## Do's and Don'ts

### Do:
- **Do** keep the `Anton` display font strictly uppercase with tight `0.88` line-height and `0.01em` tracking.
- **Do** pair every menu item and price (`₹`) with the `FssaiVegMark` (`#15803D`) and `tabular-nums` alignment.
- **Do** honor `prefers-reduced-motion: reduce` by disabling hero auto-cycling, continuous levitation, and sticky-stack scaling.
- **Do** resolve every inquiry and order CTA into a direct WhatsApp (`buildWhatsAppUrl`) or `mailto:` handoff without adding cart or checkout stubs.

### Don't:
- **Don't** blend the Milk Cream (`#F7F8E9`) and Royal Splash Blue (`#1866B7`) hero split with a soft gradient; keep the horizon line crisp.
- **Don't** introduce the 3D turbaned poster mascot, invented ratings, or unverified branch addresses outside `src/data/brand.ts`.
- **Don't** use `#15803D` (FSSAI Green) for primary buttons, links, or decorative borders.
- **Don't** place un-pill-shaped rectangular buttons on primary CTAs; reserve `12px` radius for form inputs and `20px–36px` for media and card containers.
