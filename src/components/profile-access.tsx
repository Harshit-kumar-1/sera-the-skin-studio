"use client";

import { useState, type FormEvent } from "react";

type AccountMode = "login" | "signup";

export function ProfileAccess() {
  const [mode, setMode] = useState<AccountMode>("signup");
  const [feedback, setFeedback] = useState("");

  function chooseMode(nextMode: AccountMode) {
    setMode(nextMode);
    setFeedback("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setFeedback(
      "Account access isn’t connected yet. Your information was not sent or saved.",
    );
  }

  return (
    <section aria-labelledby="profile-access-title" className="profile-access">
      <div className="profile-access-heading">
        <p className="eyebrow">WELCOME TO SÉRA</p>
        <h2 id="profile-access-title">
          {mode === "signup" ? "Create your account." : "Welcome back."}
        </h2>
        <p>
          {mode === "signup"
            ? "A few details are all we need to get started."
            : "Sign in to pick up where you left off."}
        </p>
      </div>

      <div
        aria-label="Account options"
        className="profile-mode-switch"
        role="group"
      >
        <button
          aria-pressed={mode === "login"}
          onClick={() => chooseMode("login")}
          type="button"
        >
          Log in
        </button>
        <button
          aria-pressed={mode === "signup"}
          onClick={() => chooseMode("signup")}
          type="button"
        >
          Sign up
        </button>
      </div>

      <p className="profile-prototype-note">
        Account services are not connected in this preview. Don’t use a real
        password; nothing entered here is transmitted or stored.
      </p>

      <form className="profile-access-form" onSubmit={handleSubmit}>
        {mode === "signup" && (
          <>
            <div className="contact-field">
              <label htmlFor="profile-username">Username</label>
              <input
                autoComplete="username"
                id="profile-username"
                maxLength={40}
                minLength={2}
                name="username"
                required
              />
            </div>
            <div className="contact-field">
              <label htmlFor="profile-email">Email address</label>
              <input
                autoComplete="email"
                id="profile-email"
                maxLength={254}
                name="email"
                required
                type="email"
              />
            </div>
            <div className="contact-field">
              <label htmlFor="profile-phone">Phone</label>
              <input
                autoComplete="tel"
                id="profile-phone"
                name="phone"
                required
                type="tel"
              />
            </div>
            <div className="contact-field">
              <label htmlFor="profile-gender">Gender</label>
              <select defaultValue="" id="profile-gender" name="gender">
                <option disabled value="">
                  Choose an option
                </option>
                <option value="woman">Woman</option>
                <option value="man">Man</option>
                <option value="non-binary">Non-binary</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
                <option value="self-describe">Prefer to self-describe</option>
              </select>
            </div>
          </>
        )}

        {mode === "login" && (
          <div className="contact-field profile-full-field">
            <label htmlFor="profile-email">Email address</label>
            <input
              autoComplete="email"
              id="profile-email"
              maxLength={254}
              name="email"
              required
              type="email"
            />
          </div>
        )}

        <div className="contact-field profile-full-field">
          <label htmlFor="profile-password">Password</label>
          <input
            autoComplete={
              mode === "signup" ? "new-password" : "current-password"
            }
            id="profile-password"
            minLength={mode === "signup" ? 8 : undefined}
            name="password"
            required
            type="password"
          />
          {mode === "signup" && (
            <span className="contact-field-hint">
              Use at least 8 characters. This preview will not save it.
            </span>
          )}
        </div>

        {feedback && (
          <p
            aria-live="polite"
            className="profile-access-feedback"
            role="status"
          >
            {feedback}
          </p>
        )}

        <button className="button button-dark" type="submit">
          {mode === "signup" ? "Create account" : "Log in"}
          <span aria-hidden="true">↗</span>
        </button>
      </form>

      <p className="profile-mode-prompt">
        {mode === "signup" ? "Already have an account?" : "New to Séra?"}{" "}
        <button
          onClick={() => chooseMode(mode === "signup" ? "login" : "signup")}
          type="button"
        >
          {mode === "signup" ? "Log in" : "Create an account"}
        </button>
      </p>
    </section>
  );
}
