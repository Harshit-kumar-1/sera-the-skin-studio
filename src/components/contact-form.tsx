"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";

type SubmissionStatus = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!event.currentTarget.reportValidity()) return;

    const formData = new FormData(event.currentTarget);
    const message = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      topic: String(formData.get("topic") ?? ""),
      message: String(formData.get("message") ?? "").trim(),
    };

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(message),
      });

      if (response.ok) {
        setStatus("success");
        setFeedback(
          "Your message has been received. The studio can follow up using the email you provided.",
        );
        return;
      }

      setStatus("error");

      if (response.status === 503) {
        setFeedback(
          "Our message service isn’t connected yet, so your message was not sent. Please check back soon. For an appointment request, use the booking form.",
        );
      } else if (response.status === 400) {
        setFeedback(
          "A few details need another look. Please check the form and try again.",
        );
      } else {
        setFeedback(
          "We couldn’t deliver your message just now. It hasn’t been confirmed as sent. Please try again shortly.",
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        "We couldn’t reach the message service. Your message was not sent. Please check your connection and try again.",
      );
    }
  }

  function resetForm() {
    formRef.current?.reset();
    setStatus("idle");
    setFeedback("");
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      ref={formRef}
    >
      {status === "success" ? (
        <div aria-live="polite" className="contact-form-feedback is-success">
          <span aria-hidden="true" className="contact-feedback-mark">
            ✓
          </span>
          <div>
            <h3>Thank you for reaching out.</h3>
            <p>{feedback}</p>
          </div>
          <button onClick={resetForm} type="button">
            Send another message
          </button>
        </div>
      ) : (
        <>
          <fieldset
            className="contact-form-fields"
            disabled={status === "sending"}
          >
            <div className="contact-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                autoComplete="name"
                id="contact-name"
                maxLength={100}
                name="name"
                required
              />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                autoComplete="email"
                id="contact-email"
                maxLength={254}
                name="email"
                required
                type="email"
              />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-topic">What is your message about?</label>
              <select defaultValue="general" id="contact-topic" name="topic">
                <option value="general">A general question</option>
                <option value="treatment">A treatment question</option>
                <option value="appointment">A question about an appointment</option>
                <option value="other">Something else</option>
              </select>
            </div>
            <div className="contact-field">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                maxLength={2000}
                minLength={10}
                name="message"
                required
                rows={5}
              />
              <span className="contact-field-hint">
                Please don&apos;t include payment details or sensitive personal
                information.
              </span>
            </div>
          </fieldset>

          {status === "error" && (
            <div
              aria-live="assertive"
              className="contact-form-feedback is-error"
              role="alert"
            >
              <span aria-hidden="true" className="contact-feedback-mark">
                !
              </span>
              <p>{feedback}</p>
            </div>
          )}

          <p className="contact-form-privacy">
            The studio&apos;s contact service is not connected yet. Your message
            will not be sent until that service and the privacy information are
            ready.
          </p>

          <div className="contact-submit-row">
            <button
              aria-busy={status === "sending"}
              className="button button-dark"
              disabled={status === "sending"}
              type="submit"
            >
              {status === "sending" ? (
                <>
                  <span
                    aria-hidden="true"
                    className="button-loading-spinner"
                  />
                  Sending…
                </>
              ) : (
                <>
                  Send message
                  <span aria-hidden="true">↗</span>
                </>
              )}
            </button>
            <span className="contact-submit-note">
              Need to request an appointment?{" "}
              <Link href="/booking">Use the booking form.</Link>
            </span>
          </div>
        </>
      )}
    </form>
  );
}
