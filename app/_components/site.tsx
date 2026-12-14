import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const contactEmail = "hello@sourav.dev";
const defaultDownloadUrl =
  "https://github.com/dsouravcom/tempo-client/releases/download/v1.0/app-release.apk";
export const downloadUrl = process.env.NEXT_PUBLIC_TEMPO_DOWNLOAD_URL || defaultDownloadUrl;

const iconPaths = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  diagonal: <path d="M6 18 18 6M8 6h10v10" />,
  down: <path d="M12 4v15m-6-6 6 6 6-6" />,
  back: <path d="M20 12H5m6 6-6-6 6-6" />,
  presets: <><rect x="4" y="4" width="16" height="5" rx="1.5" /><rect x="4" y="15" width="16" height="5" rx="1.5" /></>,
  expand: <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" />,
  bell: <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
};

export function Icon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[name]}
    </svg>
  );
}

export function AppIcon({ size = 38 }: { size?: number }) {
  return <Image className="app-icon" src="/tempo/app-icon.avif" width={size} height={size} alt="" unoptimized />;
}

export function DownloadLink({ children, className = "button button-primary" }: { children: ReactNode; className?: string }) {
  if (downloadUrl) {
    return <a className={className} href={downloadUrl}>{children}<Icon name="diagonal" /></a>;
  }

  return <Link className={className} href="/#download">{children}<Icon name="arrow" /></Link>;
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href="/"><AppIcon />Tempo.</Link>
        <nav aria-label="Main navigation" className="site-nav">
          <Link href="/#features">Features</Link>
          <Link href="/#screenshots">Screenshots</Link>
          <Link href="/feedback">Feedback</Link>
        </nav>
        <DownloadLink className="button button-outline header-download">Get Tempo.</DownloadLink>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-brand">
          <Link className="brand" href="/"><AppIcon size={30} />Tempo.</Link>
          <p>Made by <a href="https://sourav.dev/">Sourav Dutta</a></p>
        </div>
        <nav aria-label="Footer navigation" className="footer-nav">
          <Link href="/feedback">Feedback</Link>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms-of-use">Terms of use</Link>
        </nav>
      </div>
    </footer>
  );
}

export function BackHome() {
  return <Link className="back-link" href="/"><Icon name="back" /> Back to home</Link>;
}
