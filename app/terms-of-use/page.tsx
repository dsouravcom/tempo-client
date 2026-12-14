import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../_components/legal-page";
import { contactEmail } from "../_components/site";

export const metadata: Metadata = {
  title: { absolute: "Terms of use · Tempodot" },
  applicationName: "Tempodot",
  description: "How to use Tempodot and what to expect from its timers, alerts, and feedback features.",
};

const sections = [
  {
    id: "using-tempo",
    title: "Using Tempodot",
    content: <p>Use Tempodot for everyday countdowns on your Android device. You can create, edit, and remove timers. When creating a timer, you can skip the name and Tempodot will choose the first available numbered name, such as Timer 1 or Timer 2. Presets and settings are stored on the device. Clearing Tempodot’s storage or uninstalling it can remove those records.</p>,
  },
  {
    id: "timer-alerts",
    title: "Timer alerts",
    content: <p>If you turn on sound or vibration for a timer, the alert is designed to repeat when the countdown ends. You can stop it in Tempodot. If notifications are allowed, you can also tap Stop on the completion notification while using another app. Sound, vibration, and notifications depend on your device settings and permissions. Android may delay or silence an alert because of battery settings, Do Not Disturb, or other system settings.</p>,
  },
  {
    id: "feedback-and-support",
    title: "Feedback and support",
    content: (
      <>
        <p>The Android app’s feedback demo checks and clears your entries without sending a message. To contact the developer, use the <Link href="/feedback">website feedback form</Link> or email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
        <p>The website form uses Cloudflare Turnstile to prevent automated submissions. The feedback service allows up to 10 submissions per hour per connection IP address, which can be shared by visitors. If you reach the limit, the form tells you when to try again. Read the <Link href="/privacy-policy#online-feedback">Privacy policy</Link> for details about online feedback.</p>
      </>
    ),
  },
  {
    id: "privacy-and-third-party-materials",
    title: "Privacy and third-party materials",
    content: <p>Tempodot’s <Link href="/privacy-policy">Privacy policy</Link> explains how the app handles data and how you can remove your local records. You can also find it in Settings. The app package contains notices for third-party fonts and libraries, which are covered by their own licenses.</p>,
  },
  {
    id: "updates-and-your-rights",
    title: "Updates and your rights",
    content: <p>Updates may change features or device compatibility. If these terms change, the developer will update the effective date. The store where you downloaded Tempodot may also have terms for downloads and updates. You keep any rights and remedies that apply to you under consumer protection law.</p>,
  },
];

export default function TermsOfUse() {
  return <LegalPage title="Terms of use" intro="Tempodot is an Android countdown timer provided by Sourav Dutta. These terms explain how to use it and what you can expect from it." sections={sections} />;
}
