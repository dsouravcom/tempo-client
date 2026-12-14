import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "../_components/legal-page";
import { contactEmail } from "../_components/site";

export const metadata: Metadata = {
  title: { absolute: "Privacy policy · Tempodot" },
  applicationName: "Tempodot",
  description: "How Tempodot handles timer data on Android, notification permissions, and feedback on the app and website.",
};

const sections = [
  {
    id: "device-storage",
    title: "What Tempodot keeps on your device",
    content: <p>Tempodot stores timer names, durations, sound and vibration choices, preferences and the active or paused countdown on your device. You can leave the name blank when you create a timer and Tempodot will assign a name such as Timer 1. Tempodot uses these records to restore your timers and settings. It encrypts them in private app storage using a key held in Android Keystore. The records are kept outside Android’s backup area.</p>,
  },
  {
    id: "notifications",
    title: "Notifications and Android features",
    content: (
      <>
        <p>Tempodot uses Android alarms to finish a countdown in the background. At the end of the countdown, the app plays a sound or vibrates according to your choices.</p>
        <p>On Android versions that ask for notification permission, Tempodot asks once on the first launch after a fresh install. You can still use timers and stop alarms inside Tempodot if you decline. With notifications allowed, you can tap Stop on the completion notification while you’re using another app. The notification may show the timer name. You can change notification access and lock-screen visibility in Android Settings.</p>
        <p>Tempodot uses vibration for touch feedback when haptic feedback is on. You can also let Tempodot keep the screen awake while a fullscreen timer runs or rings.</p>
      </>
    ),
  },
  {
    id: "feedback",
    title: "Feedback demo",
    content: <p>The Android app’s demo form validates your name, email, category, and message on your device. It holds entries while the form is open, without sending or saving them. A successful test clears the form. Closing the page discards unfinished entries.</p>,
  },
  {
    id: "online-feedback",
    title: "Online feedback",
    content: (
      <>
        <p>When you submit the <Link href="/feedback">website feedback form</Link>, the website relays your name, email address, category, and message to the feedback service. The service emails those details, the submission time, and the connection IP address it receives to the developer. The developer uses the submission to review your feedback and respond if needed.</p>
        <p>Cloudflare Turnstile checks for automated activity when you open the form. The feedback service verifies the resulting token with Cloudflare and uses a hash of the connection IP address to enforce its hourly submission limit.</p>
      </>
    ),
  },
  {
    id: "retention-and-deletion",
    title: "Retention and deletion",
    content: <p>Saved timers and settings stay on your device until you remove them. To delete one timer, open its options and choose Remove. To delete all Tempodot data, open Android Settings, choose Apps, select the timer app, then choose Storage and Clear storage. A normal uninstall also removes Tempodot’s app data. The developer has no server copy of this data.</p>,
  },
  {
    id: "external-services",
    title: "External services",
    content: <p>Links to the developer’s site or email open in an app you choose. Your browser, email provider, Android, and the store you use may handle information under their own privacy policies. If you email the developer, the address and message you share are used to respond to your inquiry.</p>,
  },
  {
    id: "questions-and-changes",
    title: "Questions and changes",
    content: <p>For privacy questions or requests, email Sourav Dutta at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. If Tempodot changes how it handles data, the developer will update this policy and its effective date.</p>,
  },
];

export default function PrivacyPolicy() {
  return <LegalPage title="Privacy policy" intro="Tempodot is an Android countdown timer developed by Sourav Dutta. The Android app works offline and has no user accounts, ads, or analytics. It sends no personal data to the developer or third parties." sections={sections} />;
}
