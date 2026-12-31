"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { clearMarketingAttribution, persistMarketingAttribution } from "./analytics-attribution";
import { ANALYTICS_CONSENT_KEY } from "./analytics-consent";

const GA_ID = "G-EZSJL5TG8N";

type Consent = "granted" | "denied" | null;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    rrAnalyticsInitialised?: boolean;
  }
}

function setGaDisabled(disabled: boolean) {
  const gaFlags = window as unknown as Record<string, unknown>;
  gaFlags[`ga-disable-${GA_ID}`] = disabled;
}

function expireAnalyticsCookies() {
  const host = window.location.hostname.replace(/^www\./, "");
  const domains = ["", `; domain=${host}`, `; domain=.${host}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0]?.trim();
    if (!name || !/^_ga(_|$)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}; SameSite=Lax`;
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
}

export function CookieConsent() {
  const [consent, setConsent] = useState<Consent>(null);
  const [isOpen, setIsOpen] = useState(false);
  const bannerRef = useRef<HTMLElement>(null);
  const settingsBtnRef = useRef<HTMLButtonElement>(null);
  const reopenedRef = useRef(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
      if (saved === "granted") {
        setGaDisabled(false);
        initialiseAnalytics();
      }
      if (saved === "denied") {
        setGaDisabled(true);
        clearMarketingAttribution();
        expireAnalyticsCookies();
      }
      if (saved === "granted" || saved === "denied") setConsent(saved);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen) {
      bannerRef.current?.focus();
    } else if (reopenedRef.current) {
      reopenedRef.current = false;
      settingsBtnRef.current?.focus();
    }
  }, [isOpen]);

  function initialiseAnalytics() {
    if (window.rrAnalyticsInitialised) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag(..._args: unknown[]) {
      window.dataLayer.push(arguments);
    };
    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    window.rrAnalyticsInitialised = true;
    persistMarketingAttribution();
    window.dispatchEvent(new Event("rr:analytics-ready"));
  }

  function confirmAnalyticsReady() {
    if (window.localStorage.getItem(ANALYTICS_CONSENT_KEY) !== "granted") return;
    setGaDisabled(false);
    initialiseAnalytics();
    persistMarketingAttribution();
    window.dispatchEvent(new Event("rr:analytics-ready"));
  }

  function choose(nextConsent: Exclude<Consent, null>) {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, nextConsent);
    if (nextConsent === "denied") {
      setGaDisabled(true);
      clearMarketingAttribution();
      expireAnalyticsCookies();
      setConsent(nextConsent);
      setIsOpen(false);
      window.dispatchEvent(new Event("rr:consent-changed"));
      return;
    }

    setGaDisabled(false);
    const alreadyInitialised = Boolean(window.rrAnalyticsInitialised);
    if (!alreadyInitialised) {
      initialiseAnalytics();
    } else {
      persistMarketingAttribution();
      window.gtag?.("consent", "update", { analytics_storage: "granted" });
      window.dispatchEvent(new Event("rr:analytics-ready"));
    }
    setConsent(nextConsent);
    setIsOpen(false);
    window.dispatchEvent(new Event("rr:consent-changed"));
  }

  const showBanner = consent === null || isOpen;

  return <>
    {consent === "granted" && (
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
        onLoad={confirmAnalyticsReady}
      />
    )}
    {showBanner && <aside ref={bannerRef} tabIndex={-1} className="consent-banner" aria-label="Cookie preferences">
      <div><strong>Cookies and privacy</strong><p>We use Google Analytics to understand visits and improve this site. Analytics storage is denied until you choose “Accept analytics”. <Link href="/privacy">Read our privacy notice</Link>.</p></div>
      <div className="consent-actions"><button type="button" className="consent-reject" onClick={() => choose("denied")}>Reject analytics</button><button type="button" className="consent-accept" onClick={() => choose("granted")}>Accept analytics</button></div>
    </aside>}
    {consent !== null && !isOpen && <button ref={settingsBtnRef} className="cookie-settings" type="button" onClick={() => { reopenedRef.current = true; setIsOpen(true); }}>Cookie settings</button>}
  </>;
}
