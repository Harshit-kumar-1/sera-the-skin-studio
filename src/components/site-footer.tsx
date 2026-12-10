import Link from "next/link";
import { treatmentCategories } from "@/data/treatment-catalog";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <section aria-labelledby="footer-invite-title" className="footer-invite">
          <div className="footer-invite-copy">
            <p className="eyebrow">A LITTLE SPACE TO RESET</p>
            <h2 id="footer-invite-title">
              Make room for <em>you.</em>
            </h2>
            <p>
              Explore thoughtful rituals and find a moment that feels like
              yours.
            </p>
          </div>
          <Link className="footer-invite-link" href="/booking">
            <span>Plan your visit</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </section>

        <div className="footer-main">
          <div className="footer-brand">
            <Link
              aria-label="Studio Sera home"
              className="footer-wordmark"
              href="/"
            >
              SÉRA<span>SKIN STUDIO</span>
            </Link>
            <p>
              Thoughtful skin rituals and personal care, shaped around the way
              you want to feel.
            </p>
            <span className="footer-concept-label">
              A FICTIONAL PORTFOLIO CONCEPT
            </span>
          </div>

          <nav aria-label="Explore Séra" className="footer-nav">
            <h3>Explore</h3>
            <Link href="/about">Our philosophy</Link>
            <Link href="/#studio">The studio</Link>
            <Link href="/contact">Get in touch</Link>
          </nav>

          <nav aria-label="Treatment collections" className="footer-nav">
            <h3>Treatments</h3>
            {treatmentCategories.map((category) => (
              <Link href={`/treatments/${category.slug}`} key={category.slug}>
                {category.name}
              </Link>
            ))}
          </nav>

          <nav aria-label="Your visit" className="footer-nav">
            <h3>Your visit</h3>
            <Link href="/booking">Book a visit</Link>
            <Link href="/cart">Your selections</Link>
            <Link href="/profile">Your profile</Link>
            <Link href="/contact">Questions & contact</Link>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© SÉRA SKIN STUDIO</span>
          <span>Sample content and prices are for demonstration only.</span>
          <Link className="footer-top" href="/#home">
            Back to top <span aria-hidden="true">↑</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
