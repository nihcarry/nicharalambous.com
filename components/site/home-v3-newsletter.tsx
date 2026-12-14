"use client";

import { useId, useState, type FormEvent } from "react";
import { NEWS_BUTTON, NEWS_PLACEHOLDER, NEWS_SENDING, NEWS_THANKS } from "@/lib/home-v3";
import { subscribeToKit } from "@/lib/kit";

/**
 * Homepage newsletter. Posts to Nic's existing Kit form through lib/kit.ts.
 */
export function HomeV3Newsletter() {
  const reactId = useId();
  const emailId = `${reactId}-email`;
  const errorId = `${reactId}-error`;
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setError(null);
    const result = await subscribeToKit({ email, firstName: "" });
    setSending(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <p className="thanks" role="status">
        {NEWS_THANKS}
      </p>
    );
  }

  return (
    <form className="news-form" onSubmit={onSubmit} noValidate>
      <label className="sr" htmlFor={emailId}>
        {NEWS_PLACEHOLDER}
      </label>
      <input
        id={emailId}
        name="email_address"
        type="email"
        required
        autoComplete="email"
        inputMode="email"
        placeholder={NEWS_PLACEHOLDER}
        value={email}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => setEmail(event.target.value)}
      />
      <button type="submit" disabled={sending} aria-busy={sending}>
        {sending ? NEWS_SENDING : NEWS_BUTTON}
      </button>
      {error ? (
        <p id={errorId} className="form-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
