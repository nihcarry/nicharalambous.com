"use client";

import { useEffect, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { ENQUIRY_ENDPOINT, ENQUIRY_EMAIL } from "@/lib/site";
import {
  INTERESTS,
  enquiryPayload,
  interestFromQuery,
  validateEnquiry,
  type EnquiryErrors,
} from "@/lib/enquiry";
import { enquiryMailto, finishEnquiry, postEnquiry } from "@/lib/enquiry-submit";

function EnquiryFields() {
  const [interest, setInterest] = useState("");
  useEffect(() => {
    const next = interestFromQuery(new URLSearchParams(window.location.search));
    if (next) setInterest(next);
  }, []);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deliveryError, setDeliveryError] = useState(false);
  const [backgroundFailed, setBackgroundFailed] = useState(false);
  const [mailto, setMailto] = useState(`mailto:${ENQUIRY_EMAIL}`);
  const [savedPayload, setSavedPayload] = useState<Record<string, string> | null>(null);

  async function deliver(payload: Record<string, string>, fromFallback: boolean) {
    setSavedPayload(payload);
    setMailto(enquiryMailto(payload));
    flushSync(() => {
      setSending(true);
      setFormError(null);
      setDeliveryError(false);
      setDone(false);
      if (!fromFallback) setBackgroundFailed(false);
    });

    const result = await finishEnquiry(postEnquiry(ENQUIRY_ENDPOINT, payload), {
      onPending: () => {
        setSending(false);
        setBackgroundFailed(false);
        setDone(true);
      },
    });

    setSending(false);
    if (result.ok) {
      setBackgroundFailed(false);
      setDone(true);
      return;
    }
    setDone(false);
    if (result.pending) setBackgroundFailed(true);
    else setDeliveryError(true);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const input = {
      interest,
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      message: String(data.get("message") || ""),
      honey: String(data.get("_honey") || ""),
    };
    const nextErrors = validateEnquiry(input);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFormError("Check the highlighted fields and try again.");
      setDeliveryError(false);
      return;
    }
    if (input.honey.trim()) {
      setDone(true);
      return;
    }

    await deliver(enquiryPayload(input), false);
  }

  function retry() {
    if (!savedPayload || sending) return;
    void deliver(savedPayload, true);
  }

  if (done) {
    return (
      <div className="card success" role="status">
        <h2>Thanks. I&apos;ll reply within one business day.</h2>
        <p>If it is urgent, email nic@nharry.com.</p>
        <a href="/keynotes/output-paradox-reengage-teams">Back to the keynote</a>
        <a href="/#newsletter">Get the weekly newsletter</a>
      </div>
    );
  }

  if (backgroundFailed) {
    return (
      <div className="card enquiry-fallback" role="alert">
        <h2>Something went wrong.</h2>
        <p>
          Please try again or <a href={mailto}>email nic@nharry.com</a>.
        </p>
        <button className="btn" type="button" onClick={retry} disabled={sending}>
          {sending ? "Sending..." : "Try again"}
        </button>
      </div>
    );
  }

  return (
    <form className="enquiry" onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label htmlFor="company-website">Company website</label>
        <input id="company-website" name="_honey" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grp">
        <span className="lab" id="interest-label">
          What are you interested in?
        </span>
        <div
          className="chips"
          role="radiogroup"
          aria-labelledby="interest-label"
          aria-required="true"
        >
          {INTERESTS.map((item) => (
            <label className={`chip${interest === item.value ? " is-on" : ""}`} key={item.value}>
              <input
                type="radio"
                name="interest"
                value={item.value}
                checked={interest === item.value}
                onChange={() => setInterest(item.value)}
              />
              {item.title}
            </label>
          ))}
        </div>
        {errors.interest ? (
          <p className="form-error" role="alert">
            {errors.interest}
          </p>
        ) : null}
      </div>

      <div className="two">
        <div className="field">
          <label htmlFor="enquiry-name">Name</label>
          <input
            id="enquiry-name"
            name="name"
            autoComplete="name"
            placeholder="Full name"
            required
            aria-invalid={errors.name ? true : undefined}
          />
          {errors.name ? (
            <p className="form-error" role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor="enquiry-email">Email</label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
            aria-invalid={errors.email ? true : undefined}
          />
          {errors.email ? (
            <p className="form-error" role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="field">
        <label htmlFor="enquiry-message">Tell me a bit about your team or what you need</label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          required
          placeholder="Rough timing, audience, or whatever is on your mind."
          aria-invalid={errors.message ? true : undefined}
        />
        {errors.message ? (
          <p className="form-error" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

      {deliveryError ? (
        <p className="form-error" role="alert">
          Something went wrong. Please try again or <a href={mailto}>email nic@nharry.com</a>.
        </p>
      ) : null}
      {formError ? (
        <p className="form-error" role="alert">
          {formError}
        </p>
      ) : null}

      <div className="submit">
        <p className="micro" style={{ maxWidth: 380 }}>
          I use these details to reply to your enquiry and nothing else. <a href="/privacy">Privacy policy</a>.
        </p>
        <button
          className="btn"
          type="submit"
          disabled={sending}
          aria-busy={sending || undefined}
        >
          {sending ? "Sending..." : "Send message"}
        </button>
      </div>
    </form>
  );
}

export function EnquiryForm() {
  return <EnquiryFields />;
}
