"use client";

import { useState, type FormEvent } from "react";
import { EMAIL } from "./contact-links";

const METHODS = [
  { value: "email", label: "Email" },
  { value: "voice", label: "Voice" },
  { value: "text", label: "Text" },
] as const;

type Method = (typeof METHODS)[number]["value"];

/* "2027-03-14" -> "March 14, 2027" (no time zone shift). */
function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/*
 * The form sends nothing to a server. On submit it opens the visitor's default email app
 * with a draft to the practice: every field goes into the subject and body (a mailto: link).
 */
export function ContactForm({ submitLabel = "Send" }: { submitLabel?: string }) {
  const [sent, setSent] = useState(false);
  const [method, setMethod] = useState<Method | "">("");
  const phoneRequired = method === "voice" || method === "text";

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const name = `${get("fname")} ${get("lname")}`.trim();
    const methodLabel = METHODS.find((m) => m.value === get("method"))?.label ?? "";
    const due = get("due");

    const subject = `Website inquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone") || "(not given)"}`,
      `Preferred contact method: ${methodLabel}`,
      `Approximate due date: ${due ? formatDate(due) : "(not given)"}`,
      "",
      "Message:",
      get("message"),
    ].join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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
            Phone Number{phoneRequired && <span className="wh-form__req">(required)</span>}
          </span>
          <input name="phone" type="tel" autoComplete="tel" required={phoneRequired} />
        </label>
      </div>
      <fieldset className="wh-form__field">
        <legend className="wh-form__label">
          Preferred Contact Method<span className="wh-form__req">(required)</span>
        </legend>
        <div className="wh-form__options">
          {METHODS.map((m) => (
            <label key={m.value} className="wh-form__option">
              <input
                type="radio"
                name="method"
                value={m.value}
                required
                checked={method === m.value}
                onChange={() => setMethod(m.value)}
              />
              {m.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="wh-form__field">
        <label>
          <span className="wh-form__label">Approximate Due Date</span>
          <input name="due" type="date" />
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
          Your email app should open with a draft of your message. If it does not, write to {EMAIL}.
        </p>
      )}
    </form>
  );
}
