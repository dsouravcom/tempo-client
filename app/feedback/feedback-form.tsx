"use client";

import { useState, type FormEvent } from "react";

const categories = ["General feedback", "Feature request", "Bug report", "Accessibility", "Other"];

export function FeedbackForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.namedItem("feedback-name") as HTMLInputElement;
    const message = form.elements.namedItem("feedback-message") as HTMLTextAreaElement;

    name.setCustomValidity(name.value.trim() ? "" : "Enter your name.");
    message.setCustomValidity(message.value.trim() ? "" : "Enter your feedback.");

    if (form.reportValidity()) {
      form.reset();
      setSubmitted(true);
    }
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit} onInput={() => setSubmitted(false)}>
      <div className="form-row">
        <label htmlFor="feedback-name">
          Name
          <input id="feedback-name" autoComplete="name" placeholder="Your name" required onInput={(event) => event.currentTarget.setCustomValidity("")} />
        </label>
        <label htmlFor="feedback-email">
          Email
          <input id="feedback-email" type="email" autoComplete="email" placeholder="you@example.com" required />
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
        <textarea id="feedback-message" placeholder="What would you like to tell us?" rows={5} required onInput={(event) => event.currentTarget.setCustomValidity("")} />
      </label>
      <button className="button button-primary" type="submit">Test submission</button>
      <div className="form-status" role="status">
        {submitted && <p>Test complete. Your entries were cleared and nothing was sent.</p>}
      </div>
      <noscript><p>Enable JavaScript to test the form, or use the email link to contact Sourav.</p></noscript>
    </form>
  );
}
