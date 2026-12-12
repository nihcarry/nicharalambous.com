"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { ENQUIRY_EMAIL, ENQUIRY_ENDPOINT } from "@/lib/site";
import { INTRO_CALL_URL } from "@/lib/offers";
import { enquiryMailto, finishEnquiry, postEnquiry } from "@/lib/enquiry-submit";
import {
  validateWorkshopEnquiry,
  workshopEnquiryPayload,
  type WorkshopEnquiryErrors,
} from "@/lib/workshop-enquiry";

export function scrollToWorkshopEnquire(focusName = true) {
  const target = document.getElementById("enquire");
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  if (window.location.hash !== "#enquire") {
    window.history.replaceState(null, "", "#enquire");
  }
  if (focusName) {
    window.setTimeout(() => {
      const field = document.getElementById("ws-name");
      if (field instanceof HTMLInputElement && !field.closest("[hidden]")) {
        field.focus({ preventScroll: true });
      }
    }, reduce ? 0 : 450);
  }
}

export function WorkshopEnquireLink({
  className = "btn",
  children = "Enquire about the workshop",
}: {
  className?: string;
  children?: string;
}) {
  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    scrollToWorkshopEnquire(true);
  }

  return (
    <a className={className} href="#enquire" onClick={onClick}>
      {children}
    </a>
  );
}

export function WorkshopChatLine({ className }: { className?: string }) {
  return (
    <p className={className}>
      Prefer a quick chat?{" "}
      <a href={INTRO_CALL_URL} target="_blank" rel="noopener noreferrer">
        Book a free 20-minute intro call
      </a>
      .
    </p>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p className="form-error" id={id} role="alert">
      {message}
    </p>
  );
}

export function WorkshopEnquiryForm({
  workshop,
  interest,
  notePlaceholder,
}: {
  workshop: string;
  interest: string;
  notePlaceholder: string;
}) {
  const [errors, setErrors] = useState<WorkshopEnquiryErrors>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deliveryError, setDeliveryError] = useState(false);
  const [backgroundFailed, setBackgroundFailed] = useState(false);
  const [mailto, setMailto] = useState(`mailto:${ENQUIRY_EMAIL}`);
  const [savedPayload, setSavedPayload] = useState<Record<string, string> | null>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.location.hash !== "#enquire") return;
    const field = document.getElementById("ws-name");
    if (field instanceof HTMLInputElement) field.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (done || backgroundFailed) statusRef.current?.focus();
  }, [done, backgroundFailed]);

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
    const data = new FormData(event.currentTarget);
    const input = {
      workshop: String(data.get("workshop") || workshop),
      interest: String(data.get("interest") || interest),
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      company: String(data.get("company") || ""),
      message: String(data.get("message") || ""),
      honey: String(data.get("_honey") || ""),
    };
    const nextErrors = validateWorkshopEnquiry(input);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFormError("Check the highlighted fields and try again.");
      setDeliveryError(false);
      const firstId = nextErrors.name ? "ws-name" : nextErrors.email ? "ws-email" : nextErrors.company ? "ws-company" : null;
      if (firstId) document.getElementById(firstId)?.focus();
      return;
    }
    if (input.honey.trim()) {
      setDone(true);
      return;
    }
    await deliver(workshopEnquiryPayload(input), false);
  }

  function retry() {
    if (!savedPayload || sending) return;
    void deliver(savedPayload, true);
  }

  function clearError(field: keyof WorkshopEnquiryErrors) {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <div className="ws-card" id="enquire">
      {backgroundFailed ? (
        <div className="ws-status" ref={statusRef} role="alert" tabIndex={-1}>
          <h2>Something went wrong.</h2>
          <p>
            Please try again or <a href={mailto}>email {ENQUIRY_EMAIL}</a>.
          </p>
          <button className="btn" type="button" onClick={retry} disabled={sending}>
            {sending ? "Sending..." : "Try again"}
          </button>
        </div>
      ) : null}

      {done ? (
        <div className="ws-status" ref={statusRef} role="status" tabIndex={-1}>
          <h2>Thanks. I&apos;ll reply within one business day.</h2>
          <p>
            If it is urgent, email <a href={`mailto:${ENQUIRY_EMAIL}`}>{ENQUIRY_EMAIL}</a>.
          </p>
        </div>
      ) : null}

      {backgroundFailed || done ? null : (
        <>
          <h2>
            Enquire about
            <br />
            the workshop
          </h2>
          <form className="ws-form" onSubmit={onSubmit} noValidate>
            <div className="hp" aria-hidden="true">
              <label htmlFor="ws-company-website">Company website</label>
              <input id="ws-company-website" name="_honey" tabIndex={-1} autoComplete="off" />
            </div>
            <input type="hidden" name="workshop" value={workshop} />
            <input type="hidden" name="interest" value={interest} />

            <div className="field">
              <label htmlFor="ws-name">Name</label>
              <input
                id="ws-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                aria-required="true"
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "ws-name-error" : undefined}
                onChange={() => clearError("name")}
              />
              <FieldError id="ws-name-error" message={errors.name} />
            </div>

            <div className="field">
              <label htmlFor="ws-email">Work email</label>
              <input
                id="ws-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-required="true"
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "ws-email-error" : undefined}
                onChange={() => clearError("email")}
              />
              <FieldError id="ws-email-error" message={errors.email} />
            </div>

            <div className="field">
              <label htmlFor="ws-company">Company or role</label>
              <input
                id="ws-company"
                name="company"
                type="text"
                autoComplete="organization"
                required
                aria-required="true"
                aria-invalid={errors.company ? true : undefined}
                aria-describedby={errors.company ? "ws-company-error" : undefined}
                onChange={() => clearError("company")}
              />
              <FieldError id="ws-company-error" message={errors.company} />
            </div>

            <div className="field">
              <label htmlFor="ws-note">Optional note</label>
              <textarea id="ws-note" name="message" rows={4} placeholder={notePlaceholder} />
            </div>

            {deliveryError ? (
              <p className="form-error" role="alert">
                Something went wrong. Please try again or <a href={mailto}>email {ENQUIRY_EMAIL}</a>.
              </p>
            ) : null}
            {formError ? (
              <p className="form-error" role="alert">
                {formError}
              </p>
            ) : null}

            <button className="btn" type="submit" disabled={sending} aria-busy={sending || undefined}>
              {sending ? "Sending..." : "Enquire about the workshop"}
            </button>
          </form>
        </>
      )}

      <WorkshopChatLine className="ws-alt" />
      <p className="ws-fine">I reply within 1 business day.</p>
    </div>
  );
}
