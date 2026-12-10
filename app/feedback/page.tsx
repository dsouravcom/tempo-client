import type { Metadata } from "next";
import Link from "next/link";
import { BackHome, Icon, contactEmail } from "../_components/site";
import { FeedbackForm } from "./feedback-form";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Send Tempo feedback to the developer about a feature, bug, or accessibility issue.",
};

export default function FeedbackPage() {
  return (
    <main id="main" className="shell inner-page">
      <BackHome />
      <div className="feedback-layout">
        <div className="feedback-intro">
          <h1>Feedback</h1>
          <p>Have a feature in mind, or run into something that didn’t work? Send feedback using the form or email Sourav directly.</p>
          <a className="email-link" href={`mailto:${contactEmail}`}><Icon name="mail" />{contactEmail}</a>
        </div>
        <div className="form-panel">
          <div className="form-notice">
            <p>Your feedback goes to the developer. Cloudflare Turnstile helps prevent spam. <Link href="/privacy-policy#online-feedback">How we handle your data</Link></p>
          </div>
          <FeedbackForm />
        </div>
      </div>
    </main>
  );
}
