# Salon Website — Project Plan

## Project goal

Create a polished, portfolio-ready salon website that feels like a quiet-luxury beauty editorial: warm cream as the foundation, selective dusty-rose accents, brandy-brown details, strong photography, and generous whitespace. Build it in stages so the site is useful early and each stage teaches a practical Next.js skill.

The existing [`project-brief.md`](./project-brief.md) is the source of truth for the visual direction and landing-page content. This plan translates it into an implementation roadmap and adds the requested mobile app-style navigation and future features.

## Working assumptions

- Use the **Next.js App Router** with TypeScript and a `src/` directory; this is the recommended structure for a new Next.js project.
- Use Tailwind CSS for responsive styling, Lucide React for icons, GSAP/ScrollTrigger for intentional motion, and Lenis for smooth desktop scrolling.
- Keep salon copy and service data as editable local data until a real content source is needed.
- Booking should lead to a usable enquiry/contact flow until an actual booking provider or backend is connected. Do not show a false booking or newsletter success state.
- Keep products/services, checkout, authentication, and profile features as later milestones; do not make the first landing-page release depend on them.

## Navigation and information architecture

### Desktop header

- Salon wordmark/logo on the left.
- Links to About, Treatments, Results, Studio, and Contact.
- A visible **Book an Appointment** call to action on the right.
- Transparent over the hero, then a warm-cream sticky header with a subtle lower border after scrolling.

### Mobile navigation

- A compact top bar keeps the salon logo and booking button visible.
- A fixed bottom dock provides five clearly labeled destinations: **Home**, **Treatments**, **Search**, **Cart**, and **Profile**.
- Use an active state, accessible names and focus states, touch targets of roughly 44–48px or larger, and bottom safe-area spacing. Ensure page content and fixed actions are not obscured by the dock.
- Search can begin as a treatment-search view; Cart and Profile can be introduced with their complete features in later milestones. Do not ship dead links—until those milestones, provide a clear, intentional empty/coming-soon experience or keep the destination out of the active navigation.
- The booking CTA remains separate from the dock and easy to reach.

### Planned routes

| Route | Purpose | Milestone |
| --- | --- | --- |
| `/` | Editorial landing page and primary conversion path | 1 |
| `/about` | Salon story and philosophy | 2 |
| `/treatments` | Treatment categories and searchable service list | 2 |
| `/treatments/[slug]` | Individual treatment details and booking CTA | 2 |
| `/contact` | Contact details and enquiry form | 2 |
| `/booking` | Booking/enquiry flow; connect a provider when selected | 2, then integration |
| `/cart` | Selected items and checkout entry point | 4 |
| `/login` | Sign-in entry point | 5 |
| `/profile` | Customer profile and booking/order history | 5 |

## Recommended Next.js structure

```text
src/
├── app/
│   ├── (site)/
│   │   ├── page.tsx                 # Home landing page
│   │   ├── about/page.tsx
│   │   ├── treatments/page.tsx
│   │   ├── treatments/[slug]/page.tsx
│   │   ├── contact/page.tsx
│   │   └── booking/page.tsx
│   ├── (account)/
│   │   ├── login/page.tsx
│   │   └── profile/page.tsx
│   ├── cart/page.tsx
│   ├── layout.tsx                   # Root HTML, fonts, global providers
│   └── globals.css
├── components/
│   ├── layout/                      # Header, mobile dock, footer
│   ├── home/                        # Landing-page sections
│   ├── treatments/                  # Treatment cards and detail UI
│   └── ui/                          # Small reusable controls
├── data/                            # Editable local treatment/content data
├── hooks/                           # Small reusable client-side hooks
├── lib/                             # Shared utilities and typed helpers
└── types/                           # Shared TypeScript types when needed
public/
├── images/
└── icons/
```

Keep route-level composition in `app/`, reusable presentation in `components/`, and content separate from JSX in `data/`. Components that need state, browser APIs, GSAP, or event handlers should be client components; keep the rest server-rendered by default.

## Delivery milestones

### 0. Learn the brief and prepare the project

- Confirm the brief, route map, visual tokens, and mobile navigation behavior.
- Check the local Node.js/package-manager setup, then create the Next.js App Router project with TypeScript, Tailwind CSS, and the `src/` directory.
- Add the shared color and typography tokens and establish the base responsive layout.
- **Learn:** what Next.js provides, App Router pages/layouts, server vs. client components, and how CSS/Tailwind styles are organized.
- **Done when:** the app starts locally, the root route renders, and the design tokens are reusable.

### 1. Build the landing-page shell

- Create the responsive header, desktop links, mobile top bar, and bottom dock.
- Build the hero first, then the philosophy, treatments preview, results, experience, editorial statement, testimonials, studio, gallery, final CTA/newsletter, and footer sections in the brief's narrative order.
- Keep treatments and repeated content in typed local data; use real salon-approved photos and reviews when available.
- Make all buttons and links lead somewhere useful; use a working enquiry flow where integrations are not ready.
- **Learn:** component composition, props, semantic HTML, reusable data-driven UI, and responsive layout techniques.
- **Done when:** the full landing page works from desktop through small mobile with no horizontal overflow or dead navigation.

### 2. Add routes and useful interactions

- Build About, Treatments, treatment detail, Contact, and Booking routes using shared layout components.
- Add treatment search/filtering and route links from the mobile dock.
- Validate the enquiry form and provide honest loading, error, and success states based on its real submission behavior.
- **Learn:** dynamic routes, route parameters, forms, client-side state, validation, and accessible interactions.
- **Done when:** users can discover a treatment, view its detail, and submit a genuine enquiry/booking request.

### 3. Add motion and smooth scrolling

- Start with a small motion system: hero entrance, image reveals, restrained section entrances, and subtle hover feedback.
- Use GSAP timelines for coordinated sequences and ScrollTrigger only for scroll-dependent animation.
- Scope GSAP work to component refs with `gsap.context()` and revert/clean it up on unmount.
- Use `gsap.matchMedia()` for responsive behavior and disable or simplify decorative motion when `prefers-reduced-motion` is enabled.
- Integrate Lenis with ScrollTrigger using the documented synchronization pattern; preserve native-feeling touch scrolling and avoid imposing smooth scrolling on mobile.
- **Learn:** GSAP timelines, ScrollTrigger lifecycle, React effect cleanup, reduced motion, and how Lenis and ScrollTrigger stay synchronized.
- **Done when:** animations do not hide content, create layout shifts, conflict with normal scrolling, or run unnecessarily for reduced-motion users.

### 4. Add cart capability

- Decide what can be purchased: treatments, products, gift cards, or packages. Confirm pricing, availability, and checkout requirements before implementing checkout.
- Add typed cart items, quantity/update/remove behavior where appropriate, an empty state, and persistence suitable for the chosen checkout flow.
- **Learn:** state ownership, derived totals, persistence, and separating UI state from checkout/business rules.
- **Done when:** the user can add the agreed item type, review the cart, and proceed to a real checkout path (or a clearly scoped integration handoff).

### 5. Add login and profile

- Select an authentication provider before building protected account behavior.
- Implement sign-in, sign-out, protected profile access, and only the account data the product actually needs (such as bookings or orders).
- Keep the mobile Profile destination linked to login when signed out and to the profile when signed in.
- **Learn:** authentication boundaries, protected routes, session-aware UI, and handling user data responsibly.
- **Done when:** account state is real, access is protected appropriately, and the profile is not a static placeholder.

### 6. Final quality and portfolio polish

- Verify keyboard navigation, focus visibility, color contrast, alt text, forms, mobile dock safe-area spacing, and reduced-motion behavior.
- Optimize image formats/sizes, lazy-load below-the-fold media, prevent layout shifts, and verify metadata and responsive layouts.
- Run the repository's available lint, type-check, build, and focused tests.
- **Learn:** production build checks, performance tradeoffs, accessibility review, and explaining technical choices in a portfolio walkthrough.
- **Done when:** the agreed flows work on target screen sizes, there are no broken links or obvious console/build errors, and integrations are clearly real or clearly deferred.

## Implementation notes for GSAP and Lenis

- Keep animation code close to the component it animates; use refs rather than global selectors.
- Use GSAP context cleanup so development remounts and route changes do not leave duplicate animations or ScrollTriggers behind.
- Avoid making every section animate. Motion should support hierarchy and content, not block reading.
- Set up Lenis and ScrollTrigger in one shared client-side integration point, then clean up listeners/instances on teardown.
- Test scrolling on touch devices and with reduced motion; smooth scrolling must not compromise native navigation or accessibility.

## Decisions to make before the related milestone

- Salon name/logo, real imagery, location details, and approved testimonials.
- Booking provider or backend and the fields/availability rules for appointments.
- Whether cart items are treatments, retail products, gift cards, or packages; payment/checkout provider.
- Authentication provider and the minimum data needed in the profile.
- Newsletter service and privacy/consent requirements.

## Progress checklist

- [x] Milestone 0 — Project setup and learning the Next.js foundation
- [x] Milestone 1 — Responsive landing page and mobile dock
- [ ] Milestone 2 — Content routes, treatment search, and enquiry/booking flow
- [x] Milestone 3 — GSAP motion and Lenis integration
- [ ] Milestone 4 — Cart and checkout path
- [ ] Milestone 5 — Authentication and profile
- [ ] Milestone 6 — Accessibility, performance, and portfolio polish
