import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About the concept",
  description:
    "Learn about the design and thoughtful care concept behind this fictional Séra Skin Studio portfolio project.",
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <section aria-labelledby="about-page-title" className="about-page-hero">
        <div className="about-page-copy">
          <p className="eyebrow">A QUIETER KIND OF BEAUTY CARE</p>
          <h1 id="about-page-title">
            Care that makes room for <em>you.</em>
          </h1>
          <p>
            Beauty is personal. Your time here should feel considered,
            comfortable, and shaped around what matters to you.
          </p>
          <Link className="button button-dark" href="/booking">
            Plan a visit <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="about-page-image">
          <Image
            alt="A calm facial treatment in a softly lit studio"
            className="cover-image"
            fill
            priority
            sizes="(max-width: 760px) 90vw, 46vw"
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85"
          />
          <span>TIME TO FEEL MORE LIKE YOURSELF</span>
        </div>
      </section>

      <section aria-labelledby="about-belief-title" className="about-belief">
        <p className="eyebrow">WHAT WE BELIEVE</p>
        <h2 id="about-belief-title">
          Not about changing who you are.
          <br />
          A moment to feel more like <em>yourself.</em>
        </h2>
        <p>
          Good care starts by listening. We make space for your preferences,
          your comfort, and a conversation about what you hope to get from your
          visit.
        </p>
      </section>

      <section aria-label="Our approach to care" className="about-principles">
        <article>
          <span>01</span>
          <h2>Personal</h2>
          <p>
            Your needs and preferences guide the conversation. Care should
            never feel like a one-size-fits-all routine.
          </p>
        </article>
        <article>
          <span>02</span>
          <h2>Considered</h2>
          <p>
            We value a thoughtful pace, clear information, and helping you feel
            at ease at every step.
          </p>
        </article>
        <article>
          <span>03</span>
          <h2>Welcoming</h2>
          <p>
            Come as you are. A visit should leave room for you to feel seen,
            respected, and comfortable.
          </p>
        </article>
      </section>

      <section aria-labelledby="about-visit-title" className="about-visit">
        <p className="eyebrow">A LITTLE TIME FOR YOURSELF</p>
        <h2 id="about-visit-title">
          Start with a <em>conversation.</em>
        </h2>
        <p>
          If you already know what you&apos;d like, share your preferences in
          the booking form. For other questions, the contact page is a good
          place to start.
        </p>
        <div className="about-visit-actions">
          <Link className="button button-dark" href="/booking">
            Start a booking request <span aria-hidden="true">↗</span>
          </Link>
          <Link className="text-link text-link-arrow" href="/contact">
            Contact the studio <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
