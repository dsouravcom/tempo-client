"use client";

import { useRef, useState, type FormEvent } from "react";
import { FeedbackTurnstile } from "./turnstile";

const categories = ["General feedback", "Feature request", "Bug report", "Accessibility", "Other"];
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();

type FeedbackResponse = {
  ok?: boolean;
  details?: Record<string, string>;
  retryAfterSeconds?: number;
};

function getSubmissionError(status: number, result: FeedbackResponse | null) {
  if (status === 429) {
    const seconds = result?.retryAfterSeconds;
    if (typeof seconds === "number" && seconds > 0 && Number.isFinite(seconds)) {
      const minutes = Math.ceil(seconds / 60);
      return `You’ve reached the feedback limit. Try again in ${minutes} ${minutes === 1 ? "minute" : "minutes"}.`;
    }
    return "You’ve reached the feedback limit. Please try again later.";
  }

  if (status === 403 || result?.details?.turnstileToken) {
    return "The security check failed. Complete it again, then resend your feedback.";
  }

  if (status === 400) {
    return ["name", "email", "category", "feedback"]
      .map((field) => result?.details?.[field])
      .filter(Boolean)
      .join(" ") || "Check your details and try again.";
  }

  if (status === 413) return "Your feedback is too long. Shorten it and try again.";

  return "Tempo couldn’t confirm that your feedback was sent. Try again or send it by email.";
}

export function FeedbackForm() {
  const [token, setToken] = useState<string | null>(null);
  const [verificationAttempt, setVerificationAttempt] = useState(0);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const inFlight = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || !token) return;

    const form = event.currentTarget;
    const name = form.elements.namedItem("feedback-name") as HTMLInputElement;
    const email = form.elements.namedItem("feedback-email") as HTMLInputElement;
    const category = form.elements.namedItem("feedback-category") as HTMLSelectElement;
    const message = form.elements.namedItem("feedback-message") as HTMLTextAreaElement;

    name.setCustomValidity(name.value.trim() ? "" : "Enter your name.");
    message.setCustomValidity(message.value.trim() ? "" : "Enter your feedback.");
    if (!form.reportValidity()) return;

    inFlight.current = true;
    setSending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "omit",
        redirect: "error",
        signal: AbortSignal.timeout(20_000),
        body: JSON.stringify({
          name: name.value.trim(),
          email: email.value.trim(),
          category: category.value,
          feedback: message.value.trim(),
          turnstileToken: token,
        }),
      });
      const result = await response.json().catch(() => null) as FeedbackResponse | null;

      if (response.ok && result?.ok === true) {
        form.reset();
        setStatus({ type: "success", message: "Feedback sent. Thanks for helping improve Tempo." });
      } else {
        setStatus({ type: "error", message: getSubmissionError(response.status, result) });
      }
    } catch {
      setStatus({ type: "error", message: "Tempo couldn’t confirm that your feedback was sent. Check your connection or send it by email." });
    } finally {
      setToken(null);
      setVerificationAttempt((attempt) => attempt + 1);
      setSending(false);
      inFlight.current = false;
    }
  }

  return (
    <form className="feedback-form" method="post" onSubmit={handleSubmit} onInput={() => setStatus(null)}>
      <fieldset className="feedback-fields" aria-label="Your feedback" disabled={sending || !siteKey}>
        <div className="form-row">
          <label htmlFor="feedback-name">
            Name
            <input id="feedback-name" autoComplete="name" placeholder="Your name" maxLength={100} required onInput={(event) => event.currentTarget.setCustomValidity("")} />
          </label>
          <label htmlFor="feedback-email">
            Email
            <input id="feedback-email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required />
          </label>
        </div>
        <label htmlFor="feedback-category">
          Category
          <select id="feedback-category" defaultValue="" required>
            <option value="" disabled>Choose a category</option>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
        </label>
        <label htmlFor="feedback-message">
          Feedback
          <textarea id="feedback-message" placeholder="What would you like to tell us?" rows={5} maxLength={5000} required onInput={(event) => event.currentTarget.setCustomValidity("")} />
        </label>
      </fieldset>
      {siteKey ? (
        <FeedbackTurnstile key={verificationAttempt} siteKey={siteKey} onTokenChange={setToken} />
      ) : (
        <p className="form-error">Online feedback is unavailable. You can still send feedback by email.</p>
      )}
      <button className="button button-primary" type="submit" disabled={!token || sending}>
        {sending ? "Sending…" : "Send feedback"}
      </button>
      <div className="form-status" role="status">
        {status && <p className={status.type === "error" ? "form-error" : "form-success"}>{status.message}</p>}
      </div>
      <noscript><p>Enable JavaScript to send feedback, or use the email link to contact Sourav.</p></noscript>
    </form>
  );
}
