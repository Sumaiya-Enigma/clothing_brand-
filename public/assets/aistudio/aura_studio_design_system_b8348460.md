---
name: "AURA Studio"
description: "Editorial women's fashion design system built on warm ivory, charcoal typography, and understated luxury."
---

## Overview

AURA Studio is a contemporary women's fashion destination in Bangladesh, built around the promise *"Effortless Style. Everyday Confidence."* The design system translates high-street editorial minimalism into a warm, approachable shopping experience for university students, young professionals, and working women.

The visual language pairs **Minimalism** with **Editorial Luxury**: generous breathing room, crisp rectangular photography frames, refined serif headlines, and disciplined neutral surfaces. Decorative clutter, heavy drop shadows, neon accents, and rounded-card templates are deliberately avoided so the garments and photography remain the focal point.

## Colors

The palette is anchored in Warm Ivory and Pure White backgrounds, paired with Charcoal typography for sharp editorial legibility and Deep Brown, Soft Beige, and Dusty Rose for restrained accents.

- **Primary & Charcoal:** `#292929` anchors primary calls to action, navigation, and editorial copy, delivering crisp contrast against ivory and white.
- **Warm Ivory & Pure White:** `#F8F5F0` and `#FFFFFF` alternate across sections to create rhythm without borders.
- **Soft Beige & Dusty Rose:** `#E8DED2` and `#D8B4B0` provide subtle warmth for promo bars, editorial callouts, and secondary highlights.
- **Deep Brown:** `#45352F` grounds featured collection containers and rich editorial accents.

```yaml
colors:
  warm-ivory: "#F8F5F0"
  soft-beige: "#E8DED2"
  dusty-rose: "#D8B4B0"
  deep-brown: "#45352F"
  charcoal: "#292929"
  pure-white: "#FFFFFF"
  primary: "#292929"
  on-primary: "#FFFFFF"
  primary-container: "#45352F"
  on-primary-container: "#F8F5F0"
  secondary: "#745754"
  on-secondary: "#FFFFFF"
  secondary-container: "#D8B4B0"
  on-secondary-container: "#292929"
  tertiary: "#45352F"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#E8DED2"
  on-tertiary-container: "#292929"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  background: "#F8F5F0"
  on-background: "#292929"
  surface: "#FFFFFF"
  surface-dim: "#EAE4DC"
  surface-bright: "#FFFFFF"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F8F5F0"
  surface-container: "#E8DED2"
  surface-container-high: "#DFD3C5"
  surface-container-highest: "#D5C7B7"
  on-surface: "#292929"
  surface-variant: "#EFDFDA"
  on-surface-variant: "#4F4541"
  outline: "#817570"
  outline-variant: "#E8DED2"
  inverse-surface: "#292929"
  inverse-on-surface: "#F8F5F0"
  inverse-primary: "#D8B4B0"
```

## Typography

AURA Studio pairs **Playfair Display** for editorial campaign headlines and section titles with **Inter** for navigation, body copy, product metadata, and BDT (`৳`) pricing. Display and headline levels larger than `32px` include `-mobile` counterparts for responsive scaling.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 62px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Playfair Display"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 50px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 44px
    letterSpacing: -0.2px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Playfair Display"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0.1px
  title-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.4px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.8px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.6px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Desktop layouts use a **1440px-capable Fluid-to-Max-Width Grid** (`max-w-[1440px]` outer frame with `48px` horizontal page padding on desktop, `24px` on tablet, `16px` on mobile) and a strict `8px` spacing rhythm (`4px` half-step for tight badge or swatch alignments). Product grids display 4 columns on desktop, 3 columns on tablet, and 2 columns on mobile with generous vertical breathing room between editorial bands.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section: 72px
  page-margin: 48px
```

## Elevation & Depth

AURA Studio uses a **flat, tonal-layering and hairline-outline** elevation model rather than drop shadows. Sections alternate between `surface` (`#FFFFFF`) and `warm-ivory` (`#F8F5F0`), while interactive containers, drawers, and dropdowns use crisp `1px` `outline-variant` (`#E8DED2`) borders. Product imagery sits flush without shadow boxes.

## Shapes

Inspired by editorial lookbooks, AURA Studio favors **sharp, architectural edges** over bubbly rounded cards. Imagery and primary buttons use `0px` (`none`) or `2px` (`sm`) corners; form inputs and subtle tags use `2px`–`4px`; only circular color swatches and avatar dots use `full` (`9999px`).

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is restrained and tactile. Hovering a product card gently zooms the garment image (`transform: scale(1.03)`) over `300ms` while revealing Quick Add controls. Interactive button and link state transitions complete within `150ms` using `ease-out`. Nothing bounces, loops, or animates layout properties.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  image-zoom:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.25, 0.1, 0.25, 1)
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Confident, refined, and warm—never pushy or discount-heavy. Write like a fashion editor speaking to a thoughtful wardrobe builder.
- **Capitalisation:** Title Case for editorial headlines and product names; uppercase with tracked letter-spacing (`label-lg`) for primary navigation and primary CTAs (`SHOP NOW`, `ADD TO BAG`); sentence case for body copy and descriptions.
- **Currency & Market:** Display all prices in Bangladeshi Taka (`৳`) using `tabular-nums` (e.g., `৳3,450`, `৳2,890`), with realistic local context (Dhaka, Chattogram, Sylhet delivery, bKash/Nagad/COD checkout).
- **Button Labels:** Clear, outcome-driven fashion actions (`SHOP NOW`, `ADD TO BAG`, `VIEW COLLECTION`, `BUY NOW`, `SAVE TO WISHLIST`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
