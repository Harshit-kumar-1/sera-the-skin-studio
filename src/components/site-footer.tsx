import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link aria-label="Studio Sera home" className="footer-wordmark" href="/">
          SÉRA<span>SKIN STUDIO</span>
        </Link>
        <p>Thoughtful skin rituals and personal care, shaped around you.</p>
        <nav aria-label="Footer navigation" className="footer-nav">
          <Link href="/about">Philosophy</Link>
          <Link href="/#treatments">Treatments</Link>
          <Link href="/#studio">The studio</Link>
          <Link href="/contact">Get in touch</Link>
          <Link href="/booking">Book a visit</Link>
        </nav>
        <Link className="footer-top" href="/#home">
          Back to top <span aria-hidden="true">↑</span>
        </Link>
      </div>
      <div className="footer-bottom">
        <span>© SÉRA SKIN STUDIO</span>
        <span>CARE, WITH INTENTION.</span>
      </div>
    </footer>
  );
}
