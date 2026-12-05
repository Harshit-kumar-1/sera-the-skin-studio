"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import {
  formatTreatmentPrice,
  treatmentServices,
} from "@/data/treatment-catalog";

export function CartPageContent() {
  const { serviceIds, removeService, clearCart } = useCart();
  const selectedServices = treatmentServices.filter((service) =>
    serviceIds.includes(service.id),
  );
  const prototypeTotal = selectedServices.reduce(
    (total, service) => total + service.price,
    0,
  );

  const bookingParams = new URLSearchParams();
  selectedServices.forEach((service) =>
    bookingParams.append("services", service.id),
  );
  const bookingHref = `/booking?${bookingParams.toString()}`;

  return (
    <main className="cart-page">
      <div className="cart-page-shell">
        <header className="cart-page-heading">
          <p className="eyebrow">YOUR VISIT</p>
          <h1>
            Your <em>selections.</em>
          </h1>
          <p>
            Review the services you&apos;d like to request before continuing to
            booking.
          </p>
        </header>

        {selectedServices.length === 0 ? (
          <section aria-labelledby="cart-empty-title" className="cart-empty">
            <p className="eyebrow">NOTHING SELECTED YET</p>
            <h2 id="cart-empty-title">Start with a treatment.</h2>
            <p>
              Explore the service collections and add anything you&apos;d like
              to ask the studio about.
            </p>
            <Link className="button button-dark" href="/treatments">
              Browse treatments <span aria-hidden="true">↗</span>
            </Link>
          </section>
        ) : (
          <div className="cart-layout">
            <section aria-label="Selected treatments" className="cart-items">
              {selectedServices.map((service) => (
                <article className="cart-item" key={service.id}>
                  <div className="cart-item-image">
                    <Image
                      alt={service.imageAlt}
                      className="cover-image"
                      fill
                      sizes="120px"
                      src={service.image}
                    />
                  </div>
                  <div className="cart-item-copy">
                    <p className="eyebrow">{service.categoryName}</p>
                    <h2>
                      <Link
                        href={`/treatments/${service.categorySlug}/${service.slug}`}
                      >
                        {service.name}
                      </Link>
                    </h2>
                    <span className="cart-item-price">
                      {formatTreatmentPrice(service.price)}{" "}
                      <small>prototype price</small>
                    </span>
                  </div>
                  <button
                    aria-label={`Remove ${service.name} from cart`}
                    className="cart-remove"
                    onClick={() => removeService(service.id)}
                    type="button"
                  >
                    Remove
                  </button>
                </article>
              ))}
              <button
                className="cart-clear"
                onClick={clearCart}
                type="button"
              >
                Clear selections
              </button>
            </section>

            <aside aria-label="Prototype total" className="cart-summary">
              <p className="eyebrow">REQUEST SUMMARY</p>
              <h2>{selectedServices.length} selected services</h2>
              <div className="cart-summary-total">
                <span>Prototype total</span>
                <strong>{formatTreatmentPrice(prototypeTotal)}</strong>
              </div>
              <p>
                Example prices only. No payment is taken here; the salon must
                confirm actual prices and availability.
              </p>
              <Link className="button button-dark" href={bookingHref}>
                Continue to booking <span aria-hidden="true">↗</span>
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
