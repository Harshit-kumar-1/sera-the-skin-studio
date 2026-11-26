import Image from "next/image";
import { MobileDock } from "@/components/mobile-dock";
import { SiteHeader } from "@/components/site-header";
import { TreatmentCard } from "@/components/treatment-card";
import { treatments } from "@/data/treatments";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=85",
    alt: "A quiet moment of self-care in soft natural light",
    className: "gallery-image-tall",
  },
  {
    src: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85",
    alt: "Skincare essentials arranged with a minimal, natural aesthetic",
    className: "gallery-image-short",
  },
  {
    src: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1000&q=85",
    alt: "A serene treatment room with warm, calming details",
    className: "gallery-image-medium",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section aria-labelledby="hero-title" className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow" data-motion="hero-eyebrow">
              <span className="eyebrow-line" />
              BEAUTY, WITH INTENTION
            </p>
            <h1 data-motion="hero-title" id="hero-title">
              Your skin,
              <br />
              in a softer <em>light.</em>
            </h1>
            <p className="hero-description" data-motion="hero-description">
              Thoughtful skin rituals and personal care, shaped around the way
              you want to feel.
            </p>
            <div className="hero-actions" data-motion="hero-actions">
              <a className="button button-dark" href="#treatments">
                Explore treatments <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#about">
                Discover our philosophy
              </a>
            </div>
            <div className="hero-note" data-motion="hero-note">
              <span aria-hidden="true" className="note-star">
                ✳
              </span>
              <span>Personal care, never one-size-fits-all.</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-frame">
              <Image
                alt="Sunlit portrait with a fresh, natural beauty look"
                className="cover-image hero-image"
                data-motion="hero-photo"
                fill
                priority
                sizes="(max-width: 760px) 90vw, 48vw"
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1400&q=90"
              />
            </div>
            <div className="hero-image-caption">
              <span>THE SÉRA APPROACH</span>
              <span>01 — 04</span>
            </div>
            <div className="hero-stamp" aria-label="A moment for yourself">
              <span>A MOMENT</span>
              <span>FOR YOURSELF</span>
              <span aria-hidden="true">✳</span>
            </div>
          </div>
          <a aria-label="Scroll to discover" className="scroll-cue" href="#about">
            <span>SCROLL TO DISCOVER</span>
            <span aria-hidden="true" className="scroll-cue-line" />
          </a>
        </section>

        <section aria-labelledby="about-title" className="about section" id="about">
          <div className="about-visual">
            <div className="about-image-frame">
              <Image
                alt="A restorative facial treatment in a peaceful setting"
                className="cover-image"
                fill
                sizes="(max-width: 760px) 88vw, 42vw"
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85"
              />
            </div>
            <div className="image-side-note">CARE THAT MEETS YOU WHERE YOU ARE</div>
            <span aria-hidden="true" className="about-sun">✳</span>
          </div>
          <div className="about-copy" data-motion="reveal">
            <p className="eyebrow">A QUIETER KIND OF BEAUTY CARE</p>
            <h2 id="about-title">
              Beauty begins with the way you <em>feel.</em>
            </h2>
            <p className="body-copy">
              We believe beauty is personal. Every ritual and every detail
              should leave room for you to feel seen, cared for, and completely
              yourself.
            </p>
            <blockquote>
              “Not about changing who you are. A little time to feel more like
              yourself.”
            </blockquote>
            <a className="text-link text-link-arrow" href="#results">
              The Séra philosophy <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section
          aria-labelledby="treatments-title"
          className="treatments section"
          id="treatments"
        >
          <div className="section-heading treatments-heading">
            <div>
              <p className="eyebrow">THE EXPERIENCE</p>
              <h2 id="treatments-title">
                Rituals designed <em>around you.</em>
              </h2>
            </div>
            <p className="body-copy">
              Discover thoughtful treatments, expert hands, and a little time
              that belongs entirely to you.
            </p>
          </div>
          <div className="treatment-grid" data-motion="stagger">
            {treatments.map((treatment, index) => (
              <TreatmentCard
                featured={index === 0 || index === 3}
                key={treatment.id}
                treatment={treatment}
              />
            ))}
          </div>
          <a className="button button-outline" href="#contact">
            Find your treatment <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section
          aria-labelledby="results-title"
          className="results section"
          id="results"
        >
          <div className="results-copy" data-motion="reveal">
            <p className="eyebrow">A MORE PERSONAL APPROACH</p>
            <h2 id="results-title">
              Care that starts by <em>listening.</em>
            </h2>
            <p className="body-copy">
              Your skin has its own story. We begin with a conversation, take
              time to understand what matters to you, and shape each visit
              around your individual needs.
            </p>
            <p className="results-disclaimer">
              Every experience is personal. Treatments are not a promise of
              specific results.
            </p>
            <a className="text-link text-link-arrow" href="#contact">
              Begin with a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="results-visual">
            <Image
              alt="A close-up of skin receiving gentle, professional care"
              className="cover-image"
              fill
              sizes="(max-width: 760px) 88vw, 42vw"
              src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=85"
            />
            <div className="results-image-tag">
              <span aria-hidden="true">✳</span>
              <span>YOUR CARE, YOUR WAY</span>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="experience-title"
          className="experience section"
          id="experience"
        >
          <div className="experience-heading">
            <p className="eyebrow">THE SÉRA EXPERIENCE</p>
            <h2 id="experience-title">
              Thoughtfully designed.
              <br />
              <em>Beautifully experienced.</em>
            </h2>
          </div>
          <div className="experience-steps" data-motion="stagger">
            <article className="experience-step">
              <span className="step-number">01</span>
              <span aria-hidden="true" className="step-rule" />
              <h3>Discover</h3>
              <p>
                We start by understanding your needs, preferences, and what
                feeling good looks like to you.
              </p>
            </article>
            <article className="experience-step">
              <span className="step-number">02</span>
              <span aria-hidden="true" className="step-rule" />
              <h3>Personalize</h3>
              <p>
                Your visit is thoughtfully shaped around your individual
                requirements and comfort.
              </p>
            </article>
            <article className="experience-step">
              <span className="step-number">03</span>
              <span aria-hidden="true" className="step-rule" />
              <h3>Experience</h3>
              <p>
                Settle in, take a breath, and enjoy a moment dedicated entirely
                to you.
              </p>
            </article>
          </div>
        </section>

        <section aria-label="Studio Séra brand statement" className="statement">
          <div className="statement-content" data-motion="reveal">
            <p className="eyebrow">A LITTLE SPACE TO RESET</p>
            <p className="statement-quote">
              Not just a treatment.
              <br />
              A moment that belongs
              <br />
              entirely to <em>you.</em>
            </p>
            <p className="statement-caption">
              Take a breath. Slow down. Rediscover yourself.
            </p>
          </div>
          <span aria-hidden="true" className="statement-mark">S</span>
        </section>

        <section
          aria-labelledby="studio-title"
          className="studio section"
          id="studio"
        >
          <div className="studio-image">
            <Image
              alt="A softly lit, serene space for a considered self-care ritual"
              className="cover-image"
              fill
              sizes="(max-width: 760px) 88vw, 48vw"
              src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1400&q=85"
            />
            <span className="studio-image-caption">A PLACE TO EXHALE</span>
          </div>
          <div className="studio-copy" data-motion="reveal">
            <p className="eyebrow">COME AS YOU ARE</p>
            <h2 id="studio-title">
              Your little escape from the <em>everyday.</em>
            </h2>
            <p className="body-copy">
              Thoughtful care, beautiful details, and a welcoming atmosphere
              make space for a slower, more personal kind of visit.
            </p>
            <a className="text-link text-link-arrow" href="#contact">
              Plan your visit <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section
          aria-labelledby="gallery-title"
          className="gallery section"
          id="gallery"
        >
          <div className="section-heading gallery-heading">
            <div>
              <p className="eyebrow">A FEELING, IN DETAILS</p>
              <h2 id="gallery-title">
                The beauty <em>edit.</em>
              </h2>
            </div>
            <p className="body-copy">
              A glimpse into the softer moments, considered textures, and
              calming details that shape the Séra experience.
            </p>
          </div>
          <div className="gallery-grid" data-motion="stagger">
            {galleryImages.map((image, index) => (
              <figure
                className={`gallery-image ${image.className}`}
                key={image.src}
              >
                <Image
                  alt={image.alt}
                  className="cover-image"
                  fill
                  sizes="(max-width: 760px) 86vw, 30vw"
                  src={image.src}
                />
                <figcaption className="visually-hidden">
                  Studio Séra beauty edit, image {index + 1}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact" id="contact">
          <div className="contact-inner" data-motion="reveal">
            <p className="eyebrow">YOUR NEXT MOMENT OF CARE</p>
            <h2 id="contact-title">
              Find a little more beauty in <em>every day.</em>
            </h2>
            <p className="body-copy">
              Your next moment of self-care starts with a conversation. We’ll
              help you find the treatment that feels right for you.
            </p>
            <a className="button button-dark" href="#treatments">
              Explore the rituals <span aria-hidden="true">↗</span>
            </a>
            <p className="contact-note">
              Booking and contact details can be connected here when the
              salon&apos;s preferred booking method is confirmed.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a aria-label="Studio Sera home" className="footer-wordmark" href="#home">
            SÉRA<span>SKIN STUDIO</span>
          </a>
          <p>
            Thoughtful skin rituals and personal care, shaped around you.
          </p>
          <nav aria-label="Footer navigation" className="footer-nav">
            <a href="#about">Philosophy</a>
            <a href="#treatments">Treatments</a>
            <a href="#studio">The studio</a>
            <a href="#contact">Get in touch</a>
          </nav>
          <a className="footer-top" href="#home">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
        <div className="footer-bottom">
          <span>© SÉRA SKIN STUDIO</span>
          <span>CARE, WITH INTENTION.</span>
        </div>
      </footer>
      <MobileDock />
    </>
  );
}
