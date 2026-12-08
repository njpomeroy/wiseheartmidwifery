"use client";

import { useState, type FormEvent } from "react";

const TO = "wiseheartmidwifery@gmail.com";

/*
 * The source form posts to Squarespace's form service, which a clone cannot use.
 * This version keeps the same fields and look. On submit it opens the visitor's
 * email app with a message to the same address. Replace with a form service when hosting moves.
 */
export function ContactForm({ submitLabel = "Send" }: { submitLabel?: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const first = String(data.get("fname") ?? "");
    const last = String(data.get("lname") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = `Website inquiry from ${first} ${last}`.trim();
    const body = `${message}\n\n${first} ${last}\n${email}`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="wh-form" onSubmit={onSubmit}>
      <fieldset>
        <legend>Name</legend>
        <div className="wh-form__names">
          <label>
            <span className="wh-form__caption">
              First Name<span className="wh-form__req">(required)</span>
            </span>
            <input name="fname" type="text" autoComplete="given-name" required />
          </label>
          <label>
            <span className="wh-form__caption">
              Last Name<span className="wh-form__req">(required)</span>
            </span>
            <input name="lname" type="text" autoComplete="family-name" required />
          </label>
        </div>
      </fieldset>
      <div className="wh-form__field">
        <label>
          <span className="wh-form__label">
            Email<span className="wh-form__req">(required)</span>
          </span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="wh-form__field">
        <label>
          <span className="wh-form__label">
            Message<span className="wh-form__req">(required)</span>
          </span>
          <textarea name="message" required />
        </label>
      </div>
      <div className="wh-form__submit">
        <button type="submit" className="wh-btn">
          {submitLabel}
        </button>
      </div>
      {sent && (
        <p className="wh-form__note" role="status">
          Your email app should open with your message. If it does not, write to {TO}.
        </p>
      )}
    </form>
  );
}
