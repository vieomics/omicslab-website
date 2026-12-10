"use client";

import { useEffect, useState } from "react";
import { Dictionary } from "@/i18n";

const STORAGE_KEY = "omicslab-analytics-consent";
const GA_ID = "G-H4DR9KS6SL";

let analyticsLoaded = false;

/**
 * Analytics must never run outside production: this covers the Next dev
 * server, `next start`/static preview on any port, 127.0.0.0/8,
 * `*.localhost`, `*.local` mDNS names, and `file://` pages. The hostname
 * check matters because a production build previewed locally still has
 * `NODE_ENV=production`.
 */
function isAnalyticsEnabledEnvironment(): boolean {
  if (process.env.NODE_ENV !== "production") return false;
  const hostname = window.location.hostname.toLowerCase();
  return !(
    hostname === "" ||
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.startsWith("127.") ||
    hostname === "::1" ||
    hostname === "0.0.0.0"
  );
}

/**
 * `localStorage` throws when storage is blocked (privacy settings, embedded
 * browsers, quota). Consent is a preference, not a requirement, so a failure
 * must not take the page down with it.
 */
function readStoredConsent(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function storeConsent(value: "accepted" | "declined"): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // The choice still applies to this page view.
  }
}

/**
 * Loads Google Analytics only after the visitor accepted analytics.
 * Consent Mode starts everything as denied, so no cookie is written before
 * the visitor presses "Accept".
 */
function enableAnalytics() {
  if (analyticsLoaded || typeof window === "undefined") return;
  if (!isAnalyticsEnabledEnvironment()) return;
  analyticsLoaded = true;

  const w = window as typeof window & { dataLayer?: unknown[]; gtag?: unknown };
  w.dataLayer = w.dataLayer || [];
  // gtag.js only processes queued dataLayer entries that are `arguments`
  // objects (it checks `[object Arguments]` / a `callee` property). A
  // rest-parameter array is silently ignored, so push `arguments` itself.
  const gtag = function () {
    w.dataLayer?.push(arguments);
  } as (...args: unknown[]) => void;
  w.gtag = gtag;

  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  gtag("js", new Date());
  gtag("config", GA_ID, { anonymize_ip: true });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

/**
 * Consent notice for the only optional cookie on this site: Google Analytics.
 * The choice is stored in localStorage; declining never loads the tag.
 */
const CookieConsent = ({ dict }: { dict: Dictionary }) => {
  const { cookieConsent } = dict;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Local/non-production: no banner and no tag — nothing to consent to.
    if (!isAnalyticsEnabledEnvironment()) return;
    const stored = readStoredConsent();
    if (stored === "accepted") {
      enableAnalytics();
    } else if (stored !== "declined") {
      setVisible(true);
    }
  }, []);

  const decide = (value: "accepted" | "declined") => {
    storeConsent(value);
    if (value === "accepted") {
      enableAnalytics();
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={cookieConsent.title}
      className="fixed inset-x-0 bottom-0 z-[999] border-t border-white/20 bg-black/95 backdrop-blur-[6px]"
    >
      <div className="page-width flex flex-col gap-5 py-5 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="max-w-[760px]">
          <p className="micro-label text-accent">{cookieConsent.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            {cookieConsent.message}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="btn-editorial btn-editorial-inverse min-h-[46px] px-6"
          >
            {cookieConsent.accept}
          </button>
          <button
            type="button"
            onClick={() => decide("declined")}
            className="min-h-[46px] border border-white/40 px-6 text-[12px] font-extrabold uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            {cookieConsent.decline}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
