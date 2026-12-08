import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact information for the fictional Séra Skin Studio portfolio concept. The sample contact form is not connected to a live salon.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ContactPage() {
  return (
    <main className="contact-page">
      <div className="contact-page-shell">
        <header className="contact-page-heading">
          <p className="eyebrow">WE&apos;RE HERE TO HELP</p>
          <h1>
            Let&apos;s <em>talk.</em>
          </h1>
          <p>
            Questions about treatments, your visit, or anything else? Send us a
            note and we&apos;ll be glad to hear from you.
          </p>
        </header>

        <div className="contact-page-layout">
          <section aria-labelledby="contact-information-title">
            <p className="eyebrow">CONTACT INFORMATION</p>
            <h2 id="contact-information-title">A note about studio details</h2>
            <p className="contact-information-copy">
              The studio&apos;s address, opening hours, phone number, and direct
              email haven&apos;t been confirmed yet. We&apos;ll add verified
              details here before launch rather than publish information that
              may be incorrect.
            </p>
            <div className="contact-booking-callout">
              <span className="eyebrow">LOOKING TO BOOK?</span>
              <p>
                Use the appointment request form to share your service and
                preferred time. This contact form is for questions and
                messages, not appointment reservations.
              </p>
              <Link className="text-link text-link-arrow" href="/booking">
                Go to the booking form <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </section>

          <section aria-labelledby="contact-form-title">
            <div className="contact-form-heading">
              <p className="eyebrow">SEND A MESSAGE</p>
              <h2 id="contact-form-title">What can we help with?</h2>
              <p>
                You can ask a general question, ask about a treatment, or ask
                about an appointment. To request or change an appointment, use
                the booking form.
              </p>
            </div>
            <ContactForm />
          </section>
        </div>
      </div>
    </main>
  );
}
