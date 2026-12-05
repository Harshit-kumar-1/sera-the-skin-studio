"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  formatTreatmentPrice,
  treatmentCategories,
  treatmentServices,
} from "@/data/treatment-catalog";

const stepTitles = [
  "Your details",
  "Choose services",
  "Date & time",
  "Your stylist",
  "Payment",
  "Review",
];

const preferredTimes = ["09:00", "11:30", "14:00", "16:00"];

type BookingDetails = {
  name: string;
  email: string;
  phone: string;
  gender: string;
  preferredDate: string;
  preferredTime: string;
  stylistChoice: "any" | "specific";
  stylistName: string;
};

type BookingField = keyof BookingDetails | "services";
type BookingErrors = Partial<Record<BookingField, string>>;

const initialDetails: BookingDetails = {
  name: "",
  email: "",
  phone: "",
  gender: "",
  preferredDate: "",
  preferredTime: "",
  stylistChoice: "any",
  stylistName: "",
};

function formatRequestedDate(value: string) {
  if (!value) return "Not selected";

  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en", {
    dateStyle: "long",
  }).format(new Date(year, month - 1, day));
}

export function BookingForm({
  initialServiceIds,
}: {
  initialServiceIds: string[];
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [highestCompletedStep, setHighestCompletedStep] = useState(-1);
  const [details, setDetails] = useState(initialDetails);
  const [selectedServiceIds, setSelectedServiceIds] =
    useState<string[]>(initialServiceIds);
  const [serviceQuery, setServiceQuery] = useState("");
  const [serviceCategory, setServiceCategory] = useState("");
  const [errors, setErrors] = useState<BookingErrors>({});
  const [showPreview, setShowPreview] = useState(false);

  const selectedTreatments = treatmentServices.filter((service) =>
    selectedServiceIds.includes(service.id),
  );
  const visibleServices = treatmentServices.filter((service) => {
    const matchesCategory =
      !serviceCategory || service.categorySlug === serviceCategory;
    const normalizedQuery = serviceQuery.trim().toLowerCase();
    const matchesQuery =
      !normalizedQuery ||
      `${service.name} ${service.categoryName}`
        .toLowerCase()
        .includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });
  const selectedServiceNames = selectedTreatments.map(
    (service) => `${service.name} (${formatTreatmentPrice(service.price)})`,
  );
  const selectedServiceTotal = selectedTreatments.reduce(
    (total, service) => total + service.price,
    0,
  );

  function updateDetail<K extends keyof BookingDetails>(
    key: K,
    value: BookingDetails[K],
  ) {
    setDetails((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function toggleService(serviceId: string) {
    setSelectedServiceIds((current) =>
      current.includes(serviceId)
        ? current.filter((id) => id !== serviceId)
        : [...current, serviceId],
    );
    setErrors((current) => ({ ...current, services: undefined }));
  }

  function validateStep() {
    const nextErrors: BookingErrors = {};

    if (currentStep === 0) {
      if (!details.name.trim()) {
        nextErrors.name = "Enter your name.";
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
        nextErrors.email = "Enter a valid email address.";
      }

      const phoneDigits = details.phone.replace(/\D/g, "");
      if (
        !/^\+?[\d\s().-]+$/.test(details.phone.trim()) ||
        phoneDigits.length < 7 ||
        phoneDigits.length > 15
      ) {
        nextErrors.phone = "Enter a valid phone number.";
      }
    }

    if (currentStep === 1 && selectedServiceIds.length === 0) {
      nextErrors.services = "Choose at least one service to continue.";
    }

    if (currentStep === 2) {
      const requestedDate = details.preferredDate
        ? new Date(`${details.preferredDate}T00:00:00`)
        : null;
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (
        !requestedDate ||
        Number.isNaN(requestedDate.getTime()) ||
        requestedDate < today
      ) {
        nextErrors.preferredDate = "Choose today or a future date.";
      }

      if (!details.preferredTime) {
        nextErrors.preferredTime = "Choose a preferred time.";
      }
    }

    if (currentStep === 3 && details.stylistChoice === "specific") {
      if (!details.stylistName.trim()) {
        nextErrors.stylistName = "Enter the stylist you would like to request.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateStep()) return;

    if (currentStep < stepTitles.length - 1) {
      setHighestCompletedStep((highest) => Math.max(highest, currentStep));
      setCurrentStep((step) => step + 1);
      return;
    }

    setShowPreview(true);
  }

  function goToStep(step: number) {
    setCurrentStep(step);
    setErrors({});
  }

  const stylistSummary =
    details.stylistChoice === "specific"
      ? `Request ${details.stylistName.trim()}`
      : "Any available stylist";

  return (
    <main className="booking-page">
      <div className="booking-shell">
        <header className="booking-heading">
          <p className="eyebrow">A MOMENT, JUST FOR YOU</p>
          <h1>
            Plan your <em>visit.</em>
          </h1>
          <p>
            Tell us what works for you. We&apos;ll need to confirm your preferred
            time with the studio before anything is booked.
          </p>
        </header>

        <div className="booking-layout">
          <section aria-label="Appointment request" className="booking-main">
            {showPreview ? (
              <section
                aria-labelledby="booking-preview-title"
                className="booking-preview"
                role="status"
              >
                <p className="eyebrow">REQUEST PREVIEW</p>
                <h2 id="booking-preview-title">
                  Your visit, <em>at a glance.</em>
                </h2>
                <p className="booking-preview-notice">
                  This is a preview only. Nothing has been sent or booked, and
                  no appointment time is reserved. Booking requests will be
                  connected after the studio&apos;s live schedule and booking
                  process are confirmed.
                </p>
                <dl className="booking-review-list">
                  <div>
                    <dt>Your name</dt>
                    <dd>{details.name}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{details.email}</dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd>{details.phone}</dd>
                  </div>
                  <div>
                    <dt>Services</dt>
                    <dd>{selectedServiceNames.join(", ")}</dd>
                  </div>
                  <div>
                    <dt>Preferred date</dt>
                    <dd>{formatRequestedDate(details.preferredDate)}</dd>
                  </div>
                  <div>
                    <dt>Preferred time</dt>
                    <dd>{details.preferredTime}</dd>
                  </div>
                  <div>
                    <dt>Stylist preference</dt>
                    <dd>{stylistSummary}</dd>
                  </div>
                  <div>
                    <dt>Payment</dt>
                    <dd>Pay at the salon</dd>
                  </div>
                </dl>
                <button
                  className="button button-outline"
                  onClick={() => {
                    setShowPreview(false);
                    goToStep(stepTitles.length - 1);
                  }}
                  type="button"
                >
                  Back to review
                </button>
              </section>
            ) : (
              <>
                <ol aria-label="Booking steps" className="booking-progress">
                  {stepTitles.map((title, index) => {
                    const isAvailable = index <= highestCompletedStep;

                    return (
                      <li
                        aria-current={currentStep === index ? "step" : undefined}
                        className={
                          currentStep === index
                            ? "is-current"
                            : index < currentStep
                              ? "is-complete"
                              : ""
                        }
                        key={title}
                      >
                        {isAvailable ? (
                          <button
                            aria-label={`Edit step ${index + 1}: ${title}`}
                            onClick={() => goToStep(index)}
                            type="button"
                          >
                            <span>{String(index + 1).padStart(2, "0")}</span>
                            <span>{title}</span>
                          </button>
                        ) : (
                          <span className="booking-progress-label">
                            <span>{String(index + 1).padStart(2, "0")}</span>
                            <span>{title}</span>
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ol>

                <form className="booking-card" onSubmit={handleSubmit}>
                  <div className="booking-card-heading">
                    <p className="eyebrow">
                      STEP {String(currentStep + 1).padStart(2, "0")} OF{" "}
                      {String(stepTitles.length).padStart(2, "0")}
                    </p>
                    <h2>{stepTitles[currentStep]}</h2>
                  </div>

                  {currentStep === 0 && (
                    <div className="booking-fields">
                      <div className="booking-field">
                        <label htmlFor="booking-name">Full name</label>
                        <input
                          autoComplete="name"
                          id="booking-name"
                          onChange={(event) =>
                            updateDetail("name", event.target.value)
                          }
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "booking-name-error" : undefined
                          }
                          value={details.name}
                        />
                        {errors.name && (
                          <span className="booking-error" id="booking-name-error">
                            {errors.name}
                          </span>
                        )}
                      </div>
                      <div className="booking-field">
                        <label htmlFor="booking-email">Email address</label>
                        <input
                          autoComplete="email"
                          id="booking-email"
                          inputMode="email"
                          onChange={(event) =>
                            updateDetail("email", event.target.value)
                          }
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "booking-email-error" : undefined
                          }
                          type="email"
                          value={details.email}
                        />
                        {errors.email && (
                          <span className="booking-error" id="booking-email-error">
                            {errors.email}
                          </span>
                        )}
                      </div>
                      <div className="booking-field">
                        <label htmlFor="booking-phone">Phone number</label>
                        <input
                          autoComplete="tel"
                          id="booking-phone"
                          inputMode="tel"
                          onChange={(event) =>
                            updateDetail("phone", event.target.value)
                          }
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? "booking-phone-error" : undefined
                          }
                          type="tel"
                          value={details.phone}
                        />
                        {errors.phone && (
                          <span className="booking-error" id="booking-phone-error">
                            {errors.phone}
                          </span>
                        )}
                      </div>
                      <fieldset className="booking-field booking-gender">
                        <legend>
                          Gender <span>(optional)</span>
                        </legend>
                        <div className="booking-choice-row">
                          {[
                            ["woman", "Woman"],
                            ["man", "Man"],
                            ["non-binary", "Non-binary"],
                            ["prefer-not-to-say", "Prefer not to say"],
                          ].map(([value, label]) => (
                            <label className="booking-choice" key={value}>
                              <input
                                checked={details.gender === value}
                                name="booking-gender"
                                onChange={() =>
                                  updateDetail("gender", value)
                                }
                                type="radio"
                                value={value}
                              />
                              <span>{label}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      <p className="booking-privacy-note">
                        Your details are shown here only as a local preview.
                        Nothing is transmitted or stored. A privacy notice will
                        be provided before real booking submissions are enabled.
                      </p>
                    </div>
                  )}

                  {currentStep === 1 && (
                    <div className="booking-services">
                      <p className="booking-step-description">
                        Choose one or more services you&apos;d like to request.
                      </p>
                      {errors.services && (
                        <p className="booking-error" role="alert">
                          {errors.services}
                        </p>
                      )}
                      <div className="booking-service-controls">
                        <label className="visually-hidden" htmlFor="service-search">
                          Search services
                        </label>
                        <input
                          id="service-search"
                          onChange={(event) =>
                            setServiceQuery(event.target.value)
                          }
                          placeholder="Search treatments..."
                          type="search"
                          value={serviceQuery}
                        />
                        <label className="visually-hidden" htmlFor="service-category">
                          Filter by category
                        </label>
                        <select
                          id="service-category"
                          onChange={(event) =>
                            setServiceCategory(event.target.value)
                          }
                          value={serviceCategory}
                        >
                          <option value="">All categories</option>
                          {treatmentCategories.map((category) => (
                            <option key={category.slug} value={category.slug}>
                              {category.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="booking-service-list">
                        {visibleServices.map((service) => {
                          const isSelected = selectedServiceIds.includes(
                            service.id,
                          );

                          return (
                            <label
                              className={`booking-service${isSelected ? " is-selected" : ""}`}
                              key={service.id}
                            >
                              <input
                                checked={isSelected}
                                onChange={() => toggleService(service.id)}
                                type="checkbox"
                                value={service.id}
                              />
                              <span className="booking-service-check" />
                              <span className="booking-service-copy">
                                <span className="eyebrow">
                                  {service.categoryName}
                                </span>
                                <strong>{service.name}</strong>
                                <span>{service.description}</span>
                                <span className="booking-service-price">
                                  {formatTreatmentPrice(service.price)} ·
                                  prototype price
                                </span>
                              </span>
                            </label>
                          );
                        })}
                        {visibleServices.length === 0 && (
                          <p className="booking-service-empty">
                            No services match that search. Try another name or
                            category.
                          </p>
                        )}
                      </div>
                      <p className="booking-privacy-note">
                        Sample prices only. The studio will confirm actual
                        prices and service details before your visit.
                      </p>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <div className="booking-fields">
                      <p className="booking-step-description">
                        Share a date and time that would suit you. These are
                        preferences only, not live availability.
                      </p>
                      <div className="booking-field">
                        <label htmlFor="booking-date">Preferred date</label>
                        <input
                          id="booking-date"
                          onChange={(event) =>
                            updateDetail("preferredDate", event.target.value)
                          }
                          aria-invalid={Boolean(errors.preferredDate)}
                          aria-describedby={
                            errors.preferredDate
                              ? "booking-date-error"
                              : "booking-date-help"
                          }
                          type="date"
                          value={details.preferredDate}
                        />
                        <span className="booking-field-hint" id="booking-date-help">
                          The studio will confirm whether this date is available.
                        </span>
                        {errors.preferredDate && (
                          <span className="booking-error" id="booking-date-error">
                            {errors.preferredDate}
                          </span>
                        )}
                      </div>
                      <fieldset className="booking-field">
                        <legend>Preferred time</legend>
                        <div className="booking-time-options">
                          {preferredTimes.map((time) => (
                            <label
                              className={`booking-time-option${details.preferredTime === time ? " is-selected" : ""}`}
                              key={time}
                            >
                              <input
                                checked={details.preferredTime === time}
                                name="preferred-time"
                                onChange={() =>
                                  updateDetail("preferredTime", time)
                                }
                                type="radio"
                                value={time}
                              />
                              <span>{time}</span>
                            </label>
                          ))}
                        </div>
                        {errors.preferredTime && (
                          <span className="booking-error" role="alert">
                            {errors.preferredTime}
                          </span>
                        )}
                        <span className="booking-field-hint">
                          Example preferences only; no live time slots are
                          connected yet.
                        </span>
                      </fieldset>
                    </div>
                  )}

                  {currentStep === 3 && (
                    <div className="booking-fields">
                      <p className="booking-step-description">
                        We&apos;ll match your request with the studio&apos;s
                        team when they confirm the appointment.
                      </p>
                      <fieldset className="booking-field">
                        <legend>Who would you like to see?</legend>
                        <label className="booking-radio-card">
                          <input
                            checked={details.stylistChoice === "any"}
                            name="stylist-choice"
                            onChange={() => {
                              updateDetail("stylistChoice", "any");
                              updateDetail("stylistName", "");
                            }}
                            type="radio"
                            value="any"
                          />
                          <span>
                            <strong>Any available stylist</strong>
                            <small>
                              The studio can match you with the right team
                              member.
                            </small>
                          </span>
                        </label>
                        <label className="booking-radio-card">
                          <input
                            checked={details.stylistChoice === "specific"}
                            name="stylist-choice"
                            onChange={() =>
                              updateDetail("stylistChoice", "specific")
                            }
                            type="radio"
                            value="specific"
                          />
                          <span>
                            <strong>Request someone specific</strong>
                            <small>
                              This is a preference; the studio will confirm
                              availability.
                            </small>
                          </span>
                        </label>
                      </fieldset>
                      {details.stylistChoice === "specific" && (
                        <div className="booking-field">
                          <label htmlFor="booking-stylist">
                            Stylist name
                          </label>
                          <input
                            autoComplete="off"
                            id="booking-stylist"
                            onChange={(event) =>
                              updateDetail("stylistName", event.target.value)
                            }
                            aria-invalid={Boolean(errors.stylistName)}
                            aria-describedby={
                              errors.stylistName
                                ? "booking-stylist-error"
                                : undefined
                            }
                            value={details.stylistName}
                          />
                          {errors.stylistName && (
                            <span
                              className="booking-error"
                              id="booking-stylist-error"
                            >
                              {errors.stylistName}
                            </span>
                          )}
                        </div>
                      )}
                      <p className="booking-privacy-note">
                        The studio&apos;s staff list has not been provided, so
                        names are not shown here.
                      </p>
                    </div>
                  )}

                  {currentStep === 4 && (
                    <div className="booking-fields">
                      <p className="booking-step-description">
                        There is no online payment in this booking preview.
                      </p>
                      <label className="booking-radio-card is-selected">
                        <input
                          checked
                          name="payment-method"
                          readOnly
                          type="radio"
                          value="pay-at-salon"
                        />
                        <span>
                          <strong>Pay at the salon</strong>
                          <small>
                            Payment is made in person after your visit. No card
                            details are requested.
                          </small>
                        </span>
                      </label>
                    </div>
                  )}

                  {currentStep === 5 && (
                    <div className="booking-review">
                      <p className="booking-step-description">
                        Check your preferences before viewing the local
                        confirmation preview.
                      </p>
                      <dl className="booking-review-list">
                        <div>
                          <dt>Your details</dt>
                          <dd>
                            {details.name || "Not entered"}
                            <br />
                            {details.email || "Not entered"}
                            <br />
                            {details.phone || "Not entered"}
                          </dd>
                          <button
                            onClick={() => goToStep(0)}
                            type="button"
                          >
                            Edit
                          </button>
                        </div>
                        <div>
                          <dt>Services</dt>
                          <dd>
                            {selectedServiceNames.length
                              ? selectedServiceNames.join(", ")
                              : "None selected"}
                          </dd>
                          <button
                            onClick={() => goToStep(1)}
                            type="button"
                          >
                            Edit
                          </button>
                        </div>
                        <div>
                          <dt>Preferred date & time</dt>
                          <dd>
                            {formatRequestedDate(details.preferredDate)}
                            {details.preferredTime
                              ? `, ${details.preferredTime}`
                              : ""}
                          </dd>
                          <button
                            onClick={() => goToStep(2)}
                            type="button"
                          >
                            Edit
                          </button>
                        </div>
                        <div>
                          <dt>Stylist</dt>
                          <dd>{stylistSummary}</dd>
                          <button
                            onClick={() => goToStep(3)}
                            type="button"
                          >
                            Edit
                          </button>
                        </div>
                        <div>
                          <dt>Payment</dt>
                          <dd>Pay at the salon</dd>
                          <button
                            onClick={() => goToStep(4)}
                            type="button"
                          >
                            Edit
                          </button>
                        </div>
                      </dl>
                      <p className="booking-prototype-total">
                        Prototype total:{" "}
                        <strong>
                          {formatTreatmentPrice(selectedServiceTotal)}
                        </strong>
                      </p>
                      <p className="booking-preview-notice">
                        Your date and time are preferences only. This preview
                        does not send a request or reserve an appointment.
                        Prices shown are sample prototype values, not salon
                        quotes.
                      </p>
                    </div>
                  )}

                  <div className="booking-form-actions">
                    {currentStep > 0 && (
                      <button
                        className="booking-back-button"
                        onClick={() => goToStep(currentStep - 1)}
                        type="button"
                      >
                        Back
                      </button>
                    )}
                    <button className="button button-dark" type="submit">
                      {currentStep === stepTitles.length - 1
                        ? "View request preview"
                        : "Continue"}
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </form>
              </>
            )}
          </section>

          <aside aria-label="Request summary" className="booking-aside">
            <p className="eyebrow">YOUR VISIT</p>
            <h2>A few details, then we&apos;ll take it from there.</h2>
            <ul>
              <li>Choose the services you&apos;re interested in.</li>
              <li>Share a preferred date and time for the studio to check.</li>
              <li>Pay in person after your appointment.</li>
            </ul>
            <p className="booking-aside-note">
              No appointment is reserved by completing this preview. The
              booking request will be connected when the studio&apos;s schedule
              and process are confirmed.
            </p>
            <Link className="text-link text-link-arrow" href="/treatments">
              Browse treatments <span aria-hidden="true">↗</span>
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
