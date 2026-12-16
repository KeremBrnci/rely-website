"use client";

import Script from "next/script";
import { useEffect } from "react";

import {
  applyGoogleTagConsent,
  getGoogleTagScriptId,
} from "@/components/analytics/google-tag-consent";
import { useCookieConsent } from "@/lib/consent/use-cookie-consent";

/** gtag.js yalnızca analitik veya pazarlama onayı varsa bir kez yüklenir (GA4 + Google Ads). */
export function GoogleAnalytics() {
  const consent = useCookieConsent();
  const analytics = consent?.analytics === true;
  const marketing = consent?.marketing === true;

  useEffect(() => {
    if (consent === undefined || consent === null) return;
    applyGoogleTagConsent({ analytics, marketing });
  }, [consent, analytics, marketing]);

  const scriptId = getGoogleTagScriptId({ analytics, marketing });
  if (!scriptId) return null;

  return (
    <Script
      id="google-tag"
      src={`https://www.googletagmanager.com/gtag/js?id=${scriptId}`}
      strategy="lazyOnload"
    />
  );
}
