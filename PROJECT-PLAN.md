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
- Search is a shared treatment-search view, and Cart opens the selected-service list. Profile remains a later milestone; keep its coming-soon state clear until account features are implemented.
- The booking CTA remains separate from the dock and easy to reach.

### Planned routes

| Route | Purpose | Milestone |
| --- | --- | --- |
| `/` | Editorial landing page and primary conversion path | 1 |
| `/about` | Salon story and philosophy | 2 |
| `/treatments` | Directory of treatment categories | 2 |
| `/treatments/[categorySlug]` | Services within one treatment category | 2 |
| `/treatments/[categorySlug]/[treatmentSlug]` | Individual treatment details and add-to-cart/booking actions | 2 |
| `/contact` | Contact details and enquiry form | 2 |
| `/booking` | Guided, multi-step appointment booking flow | 2, then integration |
| `/privacy-policy` | Privacy information for enquiries, bookings, and customer accounts | 2 |
| `/terms-and-conditions` | Terms for appointments, cancellations, and services | 2 |
| `/cart` | Selected services to take into booking; checkout later | 2, then 4 |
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

- About, Contact, and the static treatment directory/category/detail pages are implemented. The service-selection cart is connected to booking; real booking availability and backend submission remain future work.
- Keep the treatment catalog static and typed at first; later replace the data source with the Spring Boot API without changing the route/UI contract.
- The catalog currently shows clearly labeled sample INR prices, which are placeholders and must be replaced with owner/backend-approved rates before launch.
- Visitors can add, remove, and review services, search the catalog, and carry service IDs into the existing booking flow. Cart state is currently in memory and resets on page reload; add ID-only persistence in a later pass if desired.
- The booking experience is a multi-step, keyboard-accessible local preview. Detailed integration requirements are in **Booking flow plan** below.
- Validate enquiries and booking submissions, with honest loading, error, and success states based on whether the request was actually accepted.
- **Learn:** dynamic routes, route parameters, multi-step forms, client-side state, validation, accessible interactions, and how to keep UI state separate from real availability and booking records.
- **Done when:** users can discover a treatment, view its detail, and submit an enquiry or a booking request without being shown fabricated availability or a false confirmation.

#### Treatment catalog, pages, and selection cart

The source list is `dev-files/treatments.md`. It contains **87 service names across five categories**. The implemented directory is at `/treatments`, with category listings at `/treatments/[categorySlug]` and individual details at `/treatments/[categorySlug]/[treatmentSlug]`. Route data lives in a typed catalog so the local source can later be replaced by Spring Boot.

| Category | Services | Suggested category slug | Supplied image assets |
| --- | ---: | --- | --- |
| Waxing & Hair Removal | 16 | `waxing-hair-removal` | `waxing.jfif`, `arm_waxing.jfif`, `leg_waxing.jfif`, `leg_waxing_2.jfif` |
| Facial & Skin Treatments | 18 | `facial-skin-treatments` | `facial_3.jfif`, `facial_5.jfif`, `faxial.jfif`, `faxial_1.jfif`, `faxial_4.jfif` |
| Brow & Eyelash Treatments | 15 | `brow-eyelash-treatments` | `brows.jfif`, `eyebrow.jfif`, `brow_coloring.jfif`, `eyelesh.jfif`, `eyelesh_2.jfif` |
| Manicure, Pedicure & Nail Treatments | 18 | `nail-treatments` | `nails_treatment_banner.jfif`, `manicure.jfif`, `manicure_1.jfif`, `padicure.jfif`, `nails_treatment.jfif`, `nails_treatment_22.jfif` |
| Hair Treatments & Styling | 20 | `hair-treatments-styling` | `hair_treatment_banner.jfif`, `hair_treatment_1.jfif`, `hait_treatments.jfif`, `hair_stylish_with_client.jfif` |

Selected supplied images are copied into `public/images/treatments/` and mapped to the category/service cards. Convert the `.jfif` files to optimized web-friendly formats if needed, provide useful alt text, and confirm the salon has permission to publish each image. The supplied before/after-looking files (`brows_after_before.jfif`, `eyebrow_before_after.jfif`, `hair_before_after.jfif`, `hair_before_after_1.jfif`) are not used unless the salon confirms they are authentic, approved, and consented for publication.

**Service card and detail content:** show the exact service name, category, relevant supplied image, and an accessible **Add to cart** action. Prototype prices are sample INR amounts generated for the UI and are labeled as examples; they are not salon-approved rates and must be replaced before launch. Do not invent durations, staff, or treatment claims.

**Cart and booking handoff:** this cart is a list of selected appointment services, not a payment checkout. It supports add, remove, review, and continue-to-booking. The current client provider stores selected IDs in memory (not personal details), so a full page reload clears the cart. Continuing to `/booking` passes the selected IDs using the `services` query parameter; the booking page validates and preselects those services. Displayed totals are labeled prototype examples. Full checkout/payment remains a later milestone.

**Implemented:** typed category/service catalog, category directory, category listings, service detail routes, responsive treatment cards, visible sample pricing, image mapping, site-wide search, in-memory cart, cart-to-booking handoff, and mobile/desktop cart navigation.

**Next checks:** test direct links, unknown slugs, responsive layouts, keyboard interactions, image loading, and add/remove/clear-to-booking behavior. Consider ID-only local persistence as a separate enhancement.

**Learn:** typed content modeling, Next.js dynamic routes, reusable server-rendered cards/details, client state for a service cart, and making an eventual API the data source without coupling the UI to it.

**Still needed from the salon:** prices/currency and whether a quote can vary, optional treatment descriptions/durations, any category/service availability restrictions, image usage approvals, and the final policy for multi-service bookings.

#### About and Contact pages

- **About (`/about`):** the editorial page now describes the studio's personal-care values without inventing an origin story, staff credentials, or years in business. Add those facts only after the owner supplies verified information.
- **Contact (`/contact`):** includes a general/treatment/appointment-question form, a distinct booking CTA, and an honest note that studio address, hours, phone, and direct email still need confirmation. Appointment requests belong in `/booking`; this form is for questions and messages.
- The form posts to the same-origin `/api/contact` route. That route validates the input and forwards it to `POST {SPRING_BOOT_API_URL}/api/v1/contact-messages`. It only reports success after the configured backend returns a 2xx response. Without `SPRING_BOOT_API_URL`, it returns a service-unavailable result and the UI clearly says the message was not sent.
- Before real submissions go live, connect the Spring Boot endpoint, publish privacy information, add server-side abuse/rate controls, and supply verified studio contact details. Keep backend technical details out of user-facing errors.
- About and Contact are linked from the desktop navigation and footer; home-section anchors remain available.
- **Learn:** composing route-level pages from shared components, separating factual content from presentation, API proxying, and honest form states.
- **Done when:** both routes work from direct and shared navigation, use verified contact details, and submitted messages are actually accepted by a real service before showing success.

#### Potential Java/Spring Boot backend

Java with Spring Boot is a solid direction for a portfolio project, especially if you want to learn a production-style API alongside Next.js. Keep the frontend and backend responsibilities clear: Next.js owns the website experience, while Spring Boot exposes validated JSON APIs for contact messages and, later, service catalog, availability, and booking requests.

- Agree on request/response contracts before wiring each feature. The initial contact contract is `POST /api/v1/contact-messages` with `name`, `email`, `topic`, and `message`; a successful 2xx means accepted, while validation/service failures remain errors.
- Keep the Spring Boot app in a separate `backend/` directory or repository and keep secrets/configuration out of Git. Pick Maven/Gradle and a database after deciding the persistence requirements; don't add authentication or payment complexity before those features need it.
- Add backend validation, service/controller separation, persistence, useful integration tests, and abuse protection as the API grows. The Next.js server route keeps the backend URL private and avoids browser CORS configuration.
- **Learn:** REST API design, DTO validation, persistence, service boundaries, integration tests, and frontend/backend contracts.

### Booking flow plan

The booking page should feel calm and guided. Show a clear progress indicator, keep previous steps editable, validate each step before continuing, and preserve entered information when navigating backward. At the final step, show a complete review before the user confirms.

1. **Your details:** collect name, email, and phone number with suitable validation. Gender should be optional, include a “prefer not to say” choice, and only be retained if the salon confirms a legitimate operational need. Explain how submitted details are used and link to the Privacy Policy.
2. **Choose services:** let the user select one or more treatments. Pre-fill the service when arriving from a treatment detail page, and carry any selected salon services from the cart into the form. Let the user review or change selections; require at least one service.
3. **Choose date and time:** present a calendar and available time slots, with accessible labels and clear unavailable states. Real slots must come from the salon's schedule or booking provider. Before that integration exists, label any sample schedule as a demo and do not imply that a slot is actually reserved.
4. **Choose a stylist:** show the salon's real staff options when supplied, with an “Any available stylist” choice. Do not invent staff names or imply a stylist is confirmed until the booking system accepts the selection.
5. **Payment:** offer **Pay at salon** for now. This is the payment choice, not a separate way to conduct the appointment; do not request card details or imply online payment is supported.
6. **Review and confirm:** summarize contact details, services, selected date/time, stylist preference, and payment choice. Include links to go back and edit each section, plus any confirmed price/duration information supplied by the salon.
7. **Confirmation:** show a booking reference and confirmed appointment only after a real booking record is successfully created. If the first release submits an enquiry or pending request instead, say that the request was received and is awaiting salon confirmation; provide no made-up reference or guaranteed appointment.

**Implementation sequence:** first agree the booking rules and content, then build the responsive step UI and field-level validation, then connect it to a real availability/booking service. Keep any temporary demo data visibly identified and isolated from real submissions. Handle submission errors without losing the user's completed steps.

**Current implementation:** the `/booking` route has a responsive, validated multi-step local preview and searches/selects from all 87 treatments. It accepts known treatment IDs through `service` or `services` query parameters. The final screen explicitly says the preview is not sent, stored, or booked; live availability and request submission remain future integration work.

**Decisions and content needed:** service names, durations and prices; salon opening hours and slot length; cancellation/rescheduling rules; staff roster and booking preferences; whether all services can be booked together; what happens when a requested slot becomes unavailable; and the booking provider or backend that confirms and stores appointments.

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
- Verified studio story, values, staff/credentials, address, opening hours, and preferred contact channels for About and Contact.
- Spring Boot build tool, database, deployment target, and contact-message delivery/storage policy.
- Booking provider or backend and the fields/availability rules for appointments.
- Confirmed salon service catalog, durations/prices, opening hours, staff choices, and cancellation/rescheduling policy for the booking flow.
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
