# Séra Skin Studio

A portfolio landing page for a premium beauty salon, built with the Next.js App Router, TypeScript, Tailwind CSS, and a small set of reusable React components.

The visual brief and staged roadmap are in [project-brief.md](./project-brief.md) and [PROJECT-PLAN.md](./PROJECT-PLAN.md). **Séra is a temporary brand name**; replace it with the salon's approved name, real photography, location, and contact/booking details before launch.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Where things live

```text
src/
├── app/
│   ├── layout.tsx          # Global fonts, metadata, and shared HTML
│   ├── page.tsx            # Landing page section composition
│   └── globals.css         # Color tokens, typography, and responsive styles
├── components/
│   ├── site-header.tsx             # Sticky header and desktop navigation actions
│   ├── mobile-dock.tsx             # App-style mobile navigation
│   ├── site-actions-provider.tsx   # Shared search dialog and feature notices
│   ├── site-motion.tsx             # GSAP, ScrollTrigger, and Lenis lifecycle
│   └── treatment-card.tsx          # Reusable treatment presentation
└── data/
    └── treatments.ts       # Typed, editable treatment content
```

### A few Next.js ideas used here

- Files inside `src/app/` define routes. `page.tsx` is the `/` page, while `layout.tsx` wraps it and applies site-wide metadata, fonts, and CSS.
- The landing page and treatment cards remain **Server Components** by default. The header and mobile dock use `"use client"` only where browser scroll state, search state, and click handlers are needed.
- Repeated treatment content is kept in typed data and rendered by a reusable card component instead of duplicating markup.
- `next/image` optimizes the editorial photos. The current images are remote Unsplash placeholders; salon-approved assets should replace them before launch.

### How the motion system works

- `site-motion.tsx` is a client component because animation and scrolling need browser APIs. It scopes GSAP selectors to its ref with `gsap.context()` and reverts the context on cleanup, so route changes and React remounts do not leave old animations behind.
- A GSAP timeline sequences the header and hero entrance. ScrollTrigger reveals selected content as it enters the viewport; it is deliberately not applied to every element.
- `gsap.matchMedia()` gates decorative motion on `prefers-reduced-motion` and enables the subtle hero parallax only on wider, fine-pointer screens.
- Lenis is created only for desktop fine-pointer users who have not requested reduced motion. GSAP's ticker advances Lenis, and Lenis scroll events update ScrollTrigger. The instance and ticker callback are cleaned up together; mobile keeps native scrolling.
- `site-actions-provider.tsx` owns one treatment-search dialog shared by the desktop header and mobile dock, so both entry points behave consistently.

The motion is restrained by design: animations support reading order and visual hierarchy rather than turning the landing page into an animation demo.
