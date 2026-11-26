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
│   ├── site-header.tsx     # Sticky desktop header and booking action
│   ├── mobile-dock.tsx     # Mobile navigation and treatment search
│   └── treatment-card.tsx  # Reusable treatment presentation
└── data/
    └── treatments.ts       # Typed, editable treatment content
```

### A few Next.js ideas used here

- Files inside `src/app/` define routes. `page.tsx` is the `/` page, while `layout.tsx` wraps it and applies site-wide metadata, fonts, and CSS.
- The landing page and treatment cards remain **Server Components** by default. The header and mobile dock use `"use client"` only where browser scroll state, search state, and click handlers are needed.
- Repeated treatment content is kept in typed data and rendered by a reusable card component instead of duplicating markup.
- `next/image` optimizes the editorial photos. The current images are remote Unsplash placeholders; salon-approved assets should replace them before launch.

### Animation learning path

GSAP and Lenis are intentionally left for the motion milestone in [PROJECT-PLAN.md](./PROJECT-PLAN.md). Next, we can add GSAP timelines for the hero, use ScrollTrigger for selected section entrances, and scope/clean them up with `gsap.context()` in React. Lenis can then be added in a shared client-side provider and synchronized with ScrollTrigger. We will respect reduced-motion preferences and keep touch scrolling native-feeling rather than adding animation everywhere.

The current landing page uses restrained CSS hover transitions and a reduced-motion override; it does not yet include GSAP or Lenis.
