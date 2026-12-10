"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type Turnstile = {
  render(container: HTMLElement, options: {
    sitekey: string;
    theme: "light";
    size: "compact" | "flexible";
    "response-field": false;
    callback: (token: string) => void;
    "expired-callback": () => void;
    "timeout-callback": () => void;
    "error-callback": () => boolean;
  }): string;
  remove(widgetId: string): void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

export function FeedbackTurnstile({ siteKey, onTokenChange }: { siteKey: string; onTokenChange: (token: string | null) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const loadError = "The security check couldn’t load. Reload the page or send feedback by email.";

  useEffect(() => {
    const turnstile = window.turnstile;
    const node = container.current;
    if (!ready || !node || !turnstile) return;

    let widgetId: string | undefined;
    let size: "compact" | "flexible" | undefined;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      if (!width) return;
      const nextSize = width < 300 ? "compact" : "flexible";
      if (size === nextSize) return;
      size = nextSize;

      if (widgetId !== undefined) {
        turnstile.remove(widgetId);
        widgetId = undefined;
      }
      onTokenChange(null);
      setError("");

      try {
        widgetId = turnstile.render(node, {
          sitekey: siteKey,
          theme: "light",
          size,
          "response-field": false,
          callback(token) {
            setError("");
            onTokenChange(token);
          },
          "expired-callback": () => onTokenChange(null),
          "timeout-callback": () => onTokenChange(null),
          "error-callback": () => {
            onTokenChange(null);
            setError("The security check failed. If it doesn’t retry, reload the page.");
            return true;
          },
        });
      } catch {
        setError(loadError);
      }
    });
    observer.observe(node);

    return () => {
      observer.disconnect();
      if (widgetId !== undefined) turnstile.remove(widgetId);
    };
  }, [siteKey, ready, onTokenChange, loadError]);

  return (
    <div className="form-verification">
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => {
          if (window.turnstile) setReady(true);
          else setError(loadError);
        }}
        onError={() => setError(loadError)}
      />
      <div className="form-verification-widget" ref={container} />
      {error && <p className="form-error" role="status">{error}</p>}
    </div>
  );
}
