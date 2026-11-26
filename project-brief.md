PREMIUM BEAUTY SALON WEBSITE — MASTER DESIGN & DEVELOPMENT BRIEF
1. Project Overview

Build a premium, editorial-style beauty salon website that communicates luxury, elegance, trust, and expertise.

The website should feel like a high-end skincare and beauty brand rather than a conventional local salon website.

The primary objective is to:

Establish a strong luxury brand identity.
Showcase beauty and skin treatments.
Build trust through results, testimonials, and professional expertise.
Encourage visitors to book consultations and treatments.
Make the experience visually memorable.

Design philosophy: Quiet luxury meets modern beauty editorial.

The design should feel expensive before visitors even understand the services being offered.

Avoid generic salon templates, excessive pink, crowded layouts, unnecessary decorative elements, and flashy animations.

Aim for:

70% visual calm.
20% editorial sophistication.
10% dramatic visual moments.

2. Technology Stack

Use the following technologies:

Next.js — frontend framework.
Tailwind CSS — styling and responsive layouts.
GSAP — premium animations.
GSAP ScrollTrigger — scroll-based animations.
Lenis — smooth scrolling.
Lucide React — icons.
Google Fonts — typography.

Use reusable React components and maintain a clean project structure.

Suggested structure:

text
src/
├── assets/
│   ├── images/
│   ├── icons/
│   └── videos/
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Treatments.jsx
│   ├── BeforeAfter.jsx
│   ├── Process.jsx
│   ├── Testimonials.jsx
│   ├── Branches.jsx
│   ├── Gallery.jsx
│   ├── Newsletter.jsx
│   └── Footer.jsx
├── hooks/
├── styles/
│   └── global.css
├── App.jsx
└── main.jsx
It's up to you how you manage your folder structure it should be match standared

3. Brand Identity & Color System

Use the following color palette throughout the entire website.

The colors must remain consistent across all sections, buttons, typography, backgrounds, borders, and interactive states.

Primary Color Palette
Color	Hex Code	Purpose
Warm Cream	#F1E6D6	Main website background
Dusty Rose	#C79A96	Feature sections and accent surfaces
Brandy Brown	#7A3A29	Primary text, buttons, borders
Soft Ivory	#FBF6EC	Cards and alternate backgrounds
Deep Ink	#302522	Strong headings and dark sections
Color Distribution

Follow a 60/30/10 visual balance:

60% Warm Cream (#F1E6D6)
30% Dusty Rose (#C79A96)
10% Brandy Brown (#7A3A29)

Soft Ivory and Deep Ink should be used as supporting colors.

Color Application

Warm Cream

Main page background.
Hero section.
About section.
Spacious content sections.

Dusty Rose

Treatment highlights.
Feature sections.
Editorial image backgrounds.
Selected testimonials and promotional sections.

Brandy Brown

Main headings.
Navigation hover states.
CTA buttons.
Borders and decorative details.

Soft Ivory

Treatment cards.
Testimonial cards.
Form backgrounds.
Content panels.

Deep Ink

Footer background.
Important typography.
High-contrast editorial moments.

Important: Do not make the entire website pink. The cream background should remain dominant.

4. Typography

Typography is one of the most important parts of the design.

Use Google Fonts.

Heading Font: Cormorant Garamond

Use for:

Hero headlines.
Section headings.
Large editorial statements.
Treatment names.
Important quotes.

Style:

Elegant serif.
Light or regular font weights.
Large font sizes.
Tight but natural line spacing.
Sophisticated editorial appearance.
Body Font: DM Sans

Use for:

Navigation.
Paragraphs.
Buttons.
Treatment descriptions.
Labels.
Forms.
Small informational text.

Style:

Clean and modern.
Regular and medium weights.
Comfortable readability.
Typography Rules
Hero heading should be oversized.
Section headings should have strong visual hierarchy.
Small labels should use uppercase letters and approximately 2px letter spacing.
Avoid using too many font sizes.
Never make body text excessively small.
Maintain generous spacing between headings and paragraphs.

Suggested Google Fonts import:

css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap');

5. Overall Design Direction

The website should look like a luxury skincare campaign or premium beauty magazine.

Visual references in terms of design language:

High-end skincare campaigns.
Luxury beauty editorials.
Minimal fashion brand websites.
Premium wellness studios.
Contemporary boutique beauty clinics.
Design Principles
Large editorial typography.
Generous whitespace.
Beautiful, high-quality photography.
Asymmetric layouts.
Soft rounded image masks.
Minimal borders.
Subtle background color transitions.
Elegant image compositions.
Deliberate visual rhythm.
Minimal but meaningful animations.

Avoid:

Excessive gradients.
Glassmorphism everywhere.
Bright neon colors.
Excessive shadows.
Generic icon-heavy layouts.
Standard Bootstrap-style cards.
Overly rounded UI elements.
Constant animations.

The website should feel carefully art-directed.

6. Website Structure & Sections

Build the landing page using the following sections.

SECTION 01 — HEADER / NAVIGATION

Background: Transparent over the hero, transitioning into warm cream when scrolling.

Layout

Left:

Salon logo or wordmark.

Center:

About
Treatments
Results
Our Studio
Contact

Right:

Book an Appointment CTA.
Design
Minimal horizontal navigation.
Uppercase DM Sans.
Approximately 1.5–2px letter spacing.
Elegant spacing between navigation links.
Brandy brown text.
Thin bottom border when the header becomes sticky.
Interactions
Logo fades in on initial page load.
Navigation items slide down subtly.
Hover links receive a smooth underline animation.
Header background transitions smoothly when scrolling.
Mobile navigation opens using an elegant full-screen or slide-in menu.
Appointment CTA remains easy to access.

Header should be sticky after scrolling.

SECTION 02 — HERO

Background: Warm Cream #F1E6D6.

Height: Approximately 100svh on desktop.

This is the most important section.

The hero should immediately establish the brand's visual identity.

Visual Direction

Use an artistic beauty editorial composition.

Possible imagery:

Close-up of glowing skin.
Beautifully lit female portrait.
Soft flowing fabric.
Delicate flowers.
Skincare textures.
Natural sunlight and shadows.
Minimal beauty product compositions.

Avoid putting multiple product images or promotional graphics in the hero.

Use one strong editorial image as the primary visual element.

Layout

Create an asymmetric two-column composition.

Left side:

Small uppercase introductory label.
Large headline.
Short description.
Primary CTA.
Secondary text link.

Right side:

Large editorial photograph.
Organic rounded mask or irregular image shape.
Small floating decorative detail if appropriate.
Suggested Hero Copy

Eyebrow:

THE ART OF BEAUTY & SELF-CARE

Headline:

"Beauty is not created. It is revealed."

Description:

"Discover the art of exceptional beauty treatments, thoughtful care, and timeless confidence."

Primary CTA:

EXPLORE OUR TREATMENTS ↗

Secondary CTA:

DISCOVER OUR STORY

Hero Animations

Use GSAP.

On initial page load:

Logo fades in.
Navigation slides down.
Eyebrow fades upward.
Headline reveals word by word.
Supporting paragraph fades upward.
CTA buttons animate into position.
Hero image reveals through a soft rounded mask.

Timing:

Logo: 0.8 seconds.
Navigation: 0.8 seconds.
Headline: 1.2–1.5 seconds.
Supporting text: 0.8 seconds.
Image reveal: 1.5 seconds.

Use a slow, luxurious easing curve.

Add very subtle floating movement to the hero image.

Implement subtle parallax based on scroll, not excessive mouse movement.

Include a minimal animated scroll indicator.

SECTION 03 — ABOUT / OUR PHILOSOPHY

Background: Warm Cream.

This section should communicate the salon's philosophy, expertise, and approach to beauty.

Layout

Use an asymmetric two-column layout.

Left:

Large editorial image.
Soft rounded image mask.
Small overlapping secondary image or decorative detail.

Right:

Small uppercase section label.
Large serif headline.
Descriptive paragraph.
Short brand philosophy statement.
Explore More link.
Suggested Copy

Label:

OUR PHILOSOPHY

Headline:

"Beauty begins with the way you feel."

Description:

"We believe beauty is personal. Every treatment, every detail, and every experience is thoughtfully designed to celebrate your individuality and bring out your natural radiance."

Supporting statement:

"Because true beauty is never about changing who you are. It's about feeling more like yourself."

Animation
Image reveals using a soft clipping mask.
Heading fades upward.
Paragraph appears with a slight stagger.
Decorative elements move very subtly.
Use ScrollTrigger to trigger animations when the section enters the viewport.
SECTION 04 — TREATMENTS / OUR SIGNATURE SERVICES

Background: Soft Ivory #FBF6EC.

This is one of the most important conversion sections.

Showcase the salon's main treatments in a sophisticated editorial layout.

Heading

Label:

THE EXPERIENCE

Headline:

"Rituals designed around you."

Supporting text:

"Discover treatments that bring together expertise, thoughtful techniques, and a little time just for yourself."

Treatment Categories

Use three or four prominent treatment cards.

Suggested categories:

01. Skin Rejuvenation

Facials, skin hydration, brightening treatments, and skin renewal.

02. Advanced Skin Treatments

Specialized skin treatments tailored to individual skin concerns and goals.

03. Beauty & Glow

Glow-enhancing treatments, skin polishing, and beauty rituals.

04. Body & Wellness

Relaxing body treatments and personalized self-care experiences.

The exact treatment names and descriptions should be editable later to match the salon's actual service menu.

Card Design
Large treatment photography.
Elegant serif treatment title.
Short description.
Minimal arrow link.
Small numbered category label.
Soft ivory or cream backgrounds.

Avoid making every card look like a standard ecommerce product card.

Use editorial image proportions and varied card sizes where appropriate.

Hover Interactions
Image slowly zooms in.
Card lifts slightly.
Background transitions subtly.
Arrow moves to the right.
Treatment title changes to a slightly stronger brandy brown tone.

Use smooth 0.5–0.8 second transitions.

Add a VIEW ALL TREATMENTS CTA.

SECTION 05 — BEFORE & AFTER / REAL RESULTS

Background: Dusty Rose #C79A96.

This section should build confidence and demonstrate treatment results.

Heading

Label:

THE TRANSFORMATION

Headline:

"Real skin. Real results. Real confidence."

Description:

"Every journey is unique. Discover the difference thoughtful treatments and personalized care can make."

Layout

Create a visually striking before-and-after ga
Use:

Large comparison image.
Before and after labels.
Treatment category.
Short result description.
Optional client testimonial.
Interaction

Implement an interactive before-and-after image comparison slider.

Requirements:

Draggable comparison handle.
Touch support.
Smooth movement.
Clear before and after labels.
Accessible keyboard interaction where possible.
Important

Use authentic salon-approved before-and-after photographs.

Never imply guaranteed results.

Include a small disclaimer:

"Individual results may vary depending on skin type, treatment, and personal care."

The visual should feel premium and trustworthy, not overly promotional.

SECTION 06 — THE TREATMENT EXPERIENCE / OUR APPROACH

Background: Warm Cream.

This section explains what makes the salon experience special.

Heading

"Thoughtfully designed. Beautifully experienced."

Show three sequential steps.

01 — Discover

We begin by understanding your needs, preferences, and beauty goals.

02 — Personalize

Every treatment is selected and tailored to your individual requirements.

03 — Experience

Enjoy thoughtful care, professional attention, and a moment dedicated entirely to you.

Layout

Use a horizontal editorial timeline on desktop.

Use vertically stacked steps on mobile.

Each step should include:

Large serif number.
Short title.
Small description.
Minimal decorative line.
Animation
Numbers reveal sequentially.
Connecting line animates horizontally.
Text appears one by one.
Use ScrollTrigger for sequential entry.
SECTION 07 — FULL-WIDTH EDITORIAL STATEMENT

Background: Deep Ink #302522 or Brandy Brown #7A3A29.

This is the dramatic visual break in the website.

Make it visually simple and memorable.

Main Statement

"Not just a treatment. A moment that belongs entirely to you."

Supporting line:

"Take a breath. Slow down. Rediscover yourself."

Use:

Oversized Cormorant Garamond typography.
Soft ivory text.
Minimal decorative details.
Large whitespace.
Optional atmospheric background photograph with a subtle dark overlay.
Animation
Text reveals line by line.
Background image slowly scales.
Minimal parallax.
No excessive motion.

This section should feel like a luxury campaign.

SECTION 08 — TESTIMONIALS

Background: Soft Ivory.

Heading

Label:

KIND WORDS

Headline:

"Beauty is better when shared."

Show three customer testimonials.

Each testimonial should include:

Client-approved name or initials.
Short testimonial.
Treatment received.
Optional star rating.
Design

Use an editorial testimonial carousel or three-column layout.

Avoid oversized ecommerce-style rating widgets.

Use elegant typography and subtle card borders.

Interactions
Smooth carousel transition if using a carousel.
Minimal arrow controls.
Touch swipe support.
Soft fade between testimonials.

Only use authentic customer reviews. Do not fabricate customer identities or testimonials.

SECTION 09 — OUR STUDIO / BRANCHES

Background: Warm Cream.

This section should help visitors discover and visit the salon.

Heading

"Your little escape from the everyday."

Description:

"Step into a space where thoughtful care, beautiful details, and a welcoming atmosphere come together."

Layout

Use large location cards with editorial photography.

Each branch should show:

Branch name.
Address.
Opening hours.
Contact number.
Directions link.
Appointment CTA.

If the salon has only one location, present it as an elegant studio introduction instead of creating unnecessary branch cards.

Use a small location icon and minimal information layout.

Make addresses and phone numbers easy to tap on mobile.

SECTION 10 — GALLERY / THE BEAUTY EDIT

Background: Soft Ivory or Warm Cream.

Create an editorial image gallery.

Image Content

Include:

Salon interiors.
Treatment rooms.
Skincare close-ups.
Beauty treatments.
Staff at work.
Relaxing client experiences.
Details of the salon environment.
Layout

Use an asymmetric masonry-style grid.

Do not make every image the same size.

Use generous gaps and a mixture of portrait and landscape photography.

Interaction
Slow image zoom on hover.
Subtle opacity transitions.
Optional lightbox when clicking an image.
Touch-friendly image browsing.

Keep this section visually calm.

SECTION 11 — FINAL CTA / NEWSLETTER

Background: Dusty Rose #C79A96.

This section should encourage visitors to take action.

Main Headline

"Find a little more beauty in every day."

Supporting text:

"Your next moment of self-care starts here. Let us help you find the treatment that feels right for you."

Primary CTA:

BOOK YOUR EXPERIENCE ↗

Secondary CTA:

GET IN TOUCH

Newsletter

Heading:

"A little beauty inspiration, delivered."

Description:

"Join our mailing list for beauty insights, studio updates, and exclusive experiences."

Include:

Email input.
Subscribe button.
Minimal privacy note.

The form must have validation and a proper success state.

Connect it to a real newsletter service when the backend is implemented. Do not display a fake successful subscription.

SECTION 12 — FOOTER

Background: Deep Ink #302522.

Text color: Soft Ivory #FBF6EC.

Layout

Column 1:

Salon logo.
Short brand description.

Column 2:

About.
Treatments.
Results.
Gallery.

Column 3:

Contact.
Branches.
Opening hours.
Book an appointment.

Column 4:

Instagram.
Facebook.
Pinterest.
Newsletter or contact link.

Bottom:

Copyright.
Privacy Policy.
Terms and Conditions.
Design
Minimal layout.
Large editorial logo.
Thin separators.
Small uppercase labels.
Generous spacing.
Subtle hover animations.
7. Animation & Motion Design System

Animations are a major part of the visual experience.

However, the website should never feel like an animation demonstration.

Every animation should feel intentional, smooth, and luxurious.

Core Animation Principles
Slow, controlled motion.
Soft easing curves.
Minimal movement distances.
Natural image transitions.
Sequential text reveals.
Subtle hover interactions.
Scroll-triggered entrances.
No unnecessary bouncing.
No aggressive zooming.
No excessive parallax.
GSAP Configuration

Use GSAP for:

Hero entrance animations.
Text reveals.
Image mask reveals.
Section entrance animations.
Staggered content.
Scroll-based image movement.
Timeline animations.

Use ScrollTrigger for all scroll-based animation sequences.

Use gsap.context() inside React components and clean up animations correctly.

Use gsap.matchMedia() for responsive animation behavior.

Recommended Easing

Use elegant easing such as:

js
ease: "power3.out"


For slower editorial transitions, use:

js
ease: "power2.inOut"


Avoid elastic, bounce, and exaggerated back easing.

Animation Timing Guide
Animation	Duration
Logo reveal	0.8s
Hero text reveal	1.2s
Image mask reveal	1.5s
Section fade-up	0.9s
Card hover	0.5s
Image hover zoom	0.8s
Navigation transition	0.4s
Background transition	0.7s

These are starting values. Adjust timing according to the visual composition.

Lenis Smooth Scrolling

Implement Lenis for smooth scrolling.

Requirements:

Smooth desktop scrolling.
Proper GSAP ScrollTrigger integration.
No excessive scroll lag.
Native-feeling touch scrolling.
Respect reduced-motion preferences.

Do not interfere with native scroll behavior on mobile.

8. Responsive Design

The website must work beautifully across:

Large desktop.
Standard desktop.
Laptop.
Tablet.
Mobile.
Small mobile devices.
Desktop
Full editorial layouts.
Asymmetric image compositions.
Horizontal treatment cards.
Large typography.
Spacious sections.
Tablet
Reduce oversized typography.
Adjust image ratios.
Reduce horizontal gaps.
Allow cards to wrap.
Mobile
Single-column layouts.
Stacked editorial sections.
Properly sized headlines.
Full-width images where appropriate.
Touch-friendly controls.
Compact navigation.
No horizontal overflow.
No tiny buttons.
No unnecessary parallax.

Use responsive typography with clamp().

Example:

css
.hero-title {
  font-size: clamp(3rem, 7vw, 7rem);
  line-height: 0.95;
}


Ensure all interactive targets are comfortably touch-friendly, ideally around 44–48px or larger.

9. Accessibility & Performance

Luxury design should never compromise usability.

Accessibility
Use semantic HTML.
Add meaningful image alt text.
Maintain sufficient text contrast.
Make navigation keyboard accessible.
Provide visible focus states.
Add accessible labels to form inputs.
Support keyboard interaction for sliders and carousels.
Respect prefers-reduced-motion.
Reduced Motion

When reduced motion is enabled:

Disable decorative parallax.
Remove floating image movement.
Replace complex reveals with simple fades.
Avoid scroll-linked movement.
Keep all content immediately accessible.
Performance
Use optimized WebP or AVIF images.
Lazy-load below-the-fold images.
Preload the primary hero image.
Avoid oversized image files.
Use appropriate image dimensions.
Avoid unnecessary JavaScript.
Prevent layout shifts.
Keep animations GPU-friendly.
10. Photography & Image Art Direction

Photography is essential to achieving the luxury aesthetic.

Use premium editorial imagery instead of generic stock photography wherever possible.

Photography Style
Natural sunlight.
Soft shadows.
Warm skin tones.
Close-up skin details.
Beautifully composed portraits.
Minimal beauty products.
Neutral interiors.
Cream and dusty rose environments.
Authentic treatment photography.
Image Treatment

Images should feel:

Cinematic.
Soft.
Natural.
Premium.
Editorial.
Warm.

Avoid:

Oversaturated images.
Artificial-looking skin.
Excessive filters.
Generic spa stock photography.
Images with visible watermarks.
Inconsistent photography styles.

Use real salon photography when available.

Do not present AI-generated or illustrative treatment results as authentic client before-and-after results.

11. Conversion & User Experience

The website is not only a branding experience. It must generate bookings.

Make the following actions accessible:

Book an appointment.
Explore treatments.
Contact the salon.
Find a branch.
Call the salon.
Send an enquiry.

Appointment CTAs should appear in:

Header.
Hero.
Treatment section.
Branch section.
Final CTA.
Mobile navigation.

If online booking is not yet integrated, use a working enquiry or contact flow rather than a non-functional booking button.

Keep the experience simple and avoid unnecessary forms.

12. Final Design Quality Checklist

Before considering the landing page complete, verify the following:

Visual Identity
Exact brand color palette is implemented.
Cormorant Garamond is used for editorial headings.
DM Sans is used for body and interface typography.
Warm cream remains the dominant background.
Dusty rose is used selectively.
Brandy brown provides strong brand contrast.
Photography feels consistent and premium.
Layout
Header and navigation are complete.
Hero is visually compelling.
About section uses asymmetric composition.
Treatments are clearly showcased.
Before-and-after comparison works.
Treatment experience section is complete.
Testimonials are readable.
Branch information is accessible.
Gallery is visually interesting.
Newsletter and final CTA are complete.
Footer is polished.
Animations
Hero entrance sequence works.
Text reveals are smooth.
Image mask reveals work.
ScrollTrigger animations are synchronized.
Hover effects are subtle.
No animation causes layout shifts.
Reduced-motion support works.
Mobile animations are simplified.
Functionality
Navigation links work.
Appointment buttons work.
Mobile menu works.
Before-and-after slider supports touch.
Gallery interactions work.
Forms validate properly.
Contact information is clickable.
No broken links or placeholder actions remain.
Responsiveness
Desktop layout is polished.
Tablet layout is balanced.
Mobile layout feels intentionally designed.
No horizontal overflow.
Typography scales correctly.
Images maintain their intended composition.
13. Most Important Creative Direction

Do not build this like a typical beauty salon website.

Think of it as building a luxury beauty brand that happens to offer professional salon treatments.

The visual experience should communicate:

Elegance without extravagance.
Beauty without excessive decoration.
Luxury without unnecessary complexity.
Confidence without aggressive marketing.
Professionalism without looking clinical.

Use the warm cream background as the foundation, dusty rose for emotional and visual highlights, and brandy brown for typography and important interactions.

Let the photography, typography, whitespace, and subtle animations do most of the visual work.

The final result should feel like a luxury beauty editorial brought to life through a modern, responsive website.



My design recommendation
I'd retain all the major sections, but the strongest visual storytelling sequence would be:

Hero — create the first impression.
Philosophy — establish the brand.
Treatments — explain what the salon offers.
Before & After — demonstrate credibility.
Treatment Experience — explain the process.
Editorial Statement — create an emotional connection.
Testimonials — build trust.
Studio & Branches — establish physical presence.
Gallery — reinforce the atmosphere.
Final CTA and Footer — convert visitors.

One important suggestion: Don't make every section use the same three-column card layout. Alternate between asymmetric editorial layouts, full-width photography, spacious typography, and structured grids. That variation is what will make the website look genuinely premium rather than like a prebuilt salon template.