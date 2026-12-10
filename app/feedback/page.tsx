import type { Metadata } from "next";
import { BackHome, Icon, contactEmail } from "../_components/site";
import { FeedbackForm } from "./feedback-form";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Try the Tempo feedback form or contact the developer about a feature, bug, or accessibility issue.",
};

export default function FeedbackPage() {
  return (
    <main id="main" className="shell inner-page">
      <BackHome />
      <div className="feedback-layout">
        <div className="feedback-intro">
          <h1>Feedback</h1>
          <p>Have a feature in mind, or run into something that didn’t work? You can email Sourav directly.</p>
          <a className="email-link" href={`mailto:${contactEmail}`}><Icon name="mail" />{contactEmail}</a>
        </div>
        <div className="form-panel">
          <div className="form-notice">
            <strong>Demo form</strong>
            <p>Tempo checks your entries in this browser. Your entries are cleared after a successful test.</p>
          </div>
          <FeedbackForm />
        </div>
      </div>
    </main>
  );
}
