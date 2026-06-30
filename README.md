# FACET — the 3D prompt library landing

A premium, motion-driven landing page for an AI prompt library that hands you
production-grade **3D scenes, motion and responsive layouts — 1:1, in seconds**.

Built to be the thing it advertises: a cinematic, fully mobile-responsive 3D
website that stays at 60fps on a mid-range phone.

![FACET](public/favicon.svg)

## Stack

- **Vite 6** + **React 19** + **TypeScript**
- **Three.js** via **@react-three/fiber** + **@react-three/drei** — a GPU
  particle-sphere hero (custom round-point shader, fibonacci distribution) with
  pointer parallax and an adaptive point budget
- **@react-three/postprocessing** — UnrealBloom + vignette for the cinematic glow
  (desktop only; phones use the raw additive points)
- **Framer Motion** — scroll reveals, staggered headlines, count-ups, 3D card tilt
- **Lenis** — buttery smooth scroll (auto-disabled under `prefers-reduced-motion`)

Design language: near-black canvas, a single teal accent, refined editorial
type — restrained and cinematic rather than loud.

## What makes it mobile-first (not mobile-maybe)

Mobile responsiveness is the product's whole pitch, so the build practises it:

| Concern | How it's handled |
| --- | --- |
| GPU cost | `useIsMobile()` drops bloom/post-processing, caps DPR, and cuts the particle budget (4800 → 2200 → 1200). |
| Battery | The render loop **parks itself** (`frameloop="never"`) the moment the hero scrolls off-screen, via `IntersectionObserver`. |
| Touch | Pointer-parallax and card-tilt are disabled on `pointer: coarse`; the hero canvas is `pointer-events: none` so the page always scrolls. |
| Reduced motion | Smooth scroll, float, parallax and count-ups all respect `prefers-reduced-motion`. |
| Resilience | A `CanvasErrorBoundary` swaps in a CSS gradient if WebGL is unavailable — the page never white-screens. |
| Layout | Fluid type (`clamp()`), intrinsic grids that reflow 4 → 2 → 1 column from desktop down to 320px. |

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # tsc + vite build → dist/
npm run preview  # serve the production build locally
```

## Project structure

```
src/
  main.tsx               # entry
  App.tsx                # assembles every section, mounts smooth-scroll
  index.css              # design tokens, base, aurora + grain
  components.css         # all section styling + responsive rules
  hooks/
    useMediaQuery.ts     # useIsMobile / useIsTouch / usePrefersReducedMotion
    useLenis.ts          # smooth scroll + anchor handling
  lib/
    content.ts           # all copy in one place
    motion.ts            # shared Framer Motion variants
  three/
    Experience.tsx       # Canvas + adaptive quality + procedural lighting
    Crystal.tsx          # faceted transmission-glass centerpiece (+ lite path)
    ParticleField.tsx    # device-scaled GPU points
    CanvasErrorBoundary.tsx
  components/            # Nav, Hero, Marquee, Stats, Grind, HowItWorks,
                        # Library, Why, Pricing, CTA, Footer, ...
```

All copy lives in `src/lib/content.ts` — edit there to rebrand.

## Deploy

Static output in `dist/`. Zero-config on **Vercel** or **Netlify** (framework
preset: Vite). No environment variables required.

**Vercel:** import this repo at [vercel.com/new](https://vercel.com/new) — the
Vite preset is auto-detected, build command `npm run build`, output `dist/`.
