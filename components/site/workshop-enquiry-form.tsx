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
  idPrefix = "",
  anchored = true,
}: {
  workshop: string;
  interest: string;
  notePlaceholder: string;
  idPrefix?: string;
  anchored?: boolean;
}) {
  const ids = {
    name: `${idPrefix}ws-name`,
    email: `${idPrefix}ws-email`,
    company: `${idPrefix}ws-company`,
    note: `${idPrefix}ws-note`,
    honey: `${idPrefix}ws-honey`,
    nameError: `${idPrefix}ws-name-error`,
    emailError: `${idPrefix}ws-email-error`,
    companyError: `${idPrefix}ws-company-error`,
  };
  const [errors, setErrors] = useState<WorkshopEnquiryErrors>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deliveryError, setDeliveryError] = useState(false);
  const [backgroundFailed, setBackgroundFailed] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [mailto, setMailto] = useState(`mailto:${ENQUIRY_EMAIL}`);
  const [savedPayload, setSavedPayload] = useState<Record<string, string> | null>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!anchored || window.location.hash !== "#enquire") return;
    const field = document.getElementById(ids.name);
    if (field instanceof HTMLInputElement) field.focus({ preventScroll: true });
  }, [anchored, ids.name]);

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
      const firstId = nextErrors.name ? ids.name : nextErrors.email ? ids.email : nextErrors.company ? ids.company : null;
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
    <div className="ws-card" id={anchored ? "enquire" : undefined}>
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
          <h2>Enquire about the workshop</h2>
          <form className="ws-form" onSubmit={onSubmit} noValidate>
            <div className="hp" aria-hidden="true">
              <label htmlFor={ids.honey}>Company website</label>
              <input id={ids.honey} name="_honey" tabIndex={-1} autoComplete="off" />
            </div>
            <input type="hidden" name="workshop" value={workshop} />
            <input type="hidden" name="interest" value={interest} />

            <div className="field">
              <label htmlFor={ids.name}>Name</label>
              <input
                id={ids.name}
                name="name"
                type="text"
                autoComplete="name"
                required
                aria-required="true"
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? ids.nameError : undefined}
                onChange={() => clearError("name")}
              />
              <FieldError id={ids.nameError} message={errors.name} />
            </div>

            <div className="field">
              <label htmlFor={ids.email}>Work email</label>
              <input
                id={ids.email}
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-required="true"
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? ids.emailError : undefined}
                onChange={() => clearError("email")}
              />
              <FieldError id={ids.emailError} message={errors.email} />
            </div>

            <div className="field">
              <label htmlFor={ids.company}>Company or role</label>
              <input
                id={ids.company}
                name="company"
                type="text"
                autoComplete="organization"
                required
                aria-required="true"
                aria-invalid={errors.company ? true : undefined}
                aria-describedby={errors.company ? ids.companyError : undefined}
                onChange={() => clearError("company")}
              />
              <FieldError id={ids.companyError} message={errors.company} />
            </div>

            {noteOpen ? (
              <div className="field">
                <label htmlFor={ids.note}>Optional note</label>
                <textarea id={ids.note} name="message" rows={3} placeholder={notePlaceholder} />
              </div>
            ) : (
              <button className="ws-note-toggle" type="button" onClick={() => setNoteOpen(true)}>
                + Add a note about timing or goals
              </button>
            )}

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

      <p className="ws-fine">Virtual session. I reply personally within 1 business{"\u00A0"}day.</p>
    </div>
  );
}
