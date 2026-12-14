import type { Metadata, Viewport } from "next";
import { SiteFooter, SiteHeader } from "./_components/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Tempo. — Countdown timer for Android",
    template: "%s · Tempo.",
  },
  description: "A free, offline countdown timer for Android with saved presets, a fullscreen flip clock, and your choice of completion alerts.",
  applicationName: "Tempo.",
};

export const viewport: Viewport = { themeColor: "#f8f6ef" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
