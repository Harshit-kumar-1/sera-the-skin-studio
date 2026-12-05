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
│   ├── about/page.tsx              # Studio approach and values
│   ├── api/contact/route.ts        # Validated proxy to the Spring Boot contact API
│   ├── cart/page.tsx               # Selected treatment services
│   ├── booking/page.tsx            # Appointment request route
│   ├── contact/page.tsx            # Contact information and enquiry form
│   ├── treatments/page.tsx         # Treatment category directory
│   ├── treatments/[categorySlug]/page.tsx
│   ├── treatments/[categorySlug]/[treatmentSlug]/page.tsx
│   ├── layout.tsx                  # Global fonts, metadata, and shared HTML
│   ├── page.tsx                    # Landing page section composition
│   └── globals.css                 # Color tokens, typography, and responsive styles
├── components/
│   ├── site-header.tsx             # Sticky header and desktop navigation actions
│   ├── mobile-dock.tsx             # App-style mobile navigation
│   ├── site-shell.tsx              # Shared header, page content, footer, and dock
│   ├── site-footer.tsx             # Shared footer links
│   ├── site-actions-provider.tsx   # Shared search dialog and feature notices
│   ├── cart-provider.tsx           # Client-side selected-service state
│   ├── site-motion.tsx             # GSAP, ScrollTrigger, and Lenis lifecycle
│   ├── booking-form.tsx            # Accessible multi-step booking request preview
│   ├── contact-form.tsx            # Contact form and delivery feedback states
│   └── treatment-*.tsx             # Reusable category, service, and cart UI
└── data/
    ├── treatments.ts                # Landing-page treatment preview content
    └── treatment-catalog.ts         # 87 typed services across five categories
public/
└── images/treatments/               # Supplied treatment images
```

The treatment catalog is static prototype content. It uses clearly labeled sample INR prices, not salon-approved rates. The cart holds selected service IDs in client state while navigating the site; it is not checkout and currently clears when the page is reloaded. Cart selections can be reviewed and passed into the booking form, whose final step remains a local preview.

`src/app/booking/page.tsx` provides the `/booking` route and validates optional `service` or `services` query parameters against the treatment catalog before preselecting them. The interactive wizard collects contact details, service preferences, a preferred date/time, stylist preference, and pay-at-salon selection. Its final screen is only a local preview: it does not transmit or store personal data, reserve availability, or confirm an appointment. A real booking provider/backend and salon-approved schedule are needed before requests can be submitted.

The About page uses the studio's existing brand values without inventing salon history, staff, or credentials. The Contact page distinguishes questions from booking requests. Its form posts to `/api/contact`, which forwards to `POST {SPRING_BOOT_API_URL}/api/v1/contact-messages`; it reports success only after the backend returns a successful response. Until configured, the form explains that the message was not sent. Add `SPRING_BOOT_API_URL` to the server environment when the Spring Boot API is available.

### A few Next.js ideas used here

- Files inside `src/app/` define routes. `page.tsx` is the `/` page, while `layout.tsx` wraps it and applies site-wide metadata, fonts, and CSS.
- The landing page and treatment cards remain **Server Components** by default. The header and mobile dock use `"use client"` only where browser scroll state, search state, and click handlers are needed.
- Repeated treatment content is kept in typed data and rendered by reusable cards and dynamic routes instead of duplicating markup.
- `next/image` optimizes the editorial photos. Treatment pages use the supplied local image assets; confirm usage permission and replace any unapproved imagery before launch.

### How the motion system works

- `site-motion.tsx` is a client component because animation and scrolling need browser APIs. It scopes GSAP selectors to its ref with `gsap.context()` and reverts the context on cleanup, so route changes and React remounts do not leave old animations behind.
- A GSAP timeline sequences the header and hero entrance. ScrollTrigger reveals selected content as it enters the viewport; it is deliberately not applied to every element.
- `gsap.matchMedia()` gates decorative motion on `prefers-reduced-motion` and enables the subtle hero parallax only on wider, fine-pointer screens.
- Lenis is created only for desktop fine-pointer users who have not requested reduced motion. GSAP's ticker advances Lenis, and Lenis scroll events update ScrollTrigger. The instance and ticker callback are cleaned up together; mobile keeps native scrolling.
- `site-actions-provider.tsx` owns one treatment-search dialog shared by the desktop header and mobile dock, so both entry points behave consistently.

The motion is restrained by design: animations support reading order and visual hierarchy rather than turning the landing page into an animation demo.
