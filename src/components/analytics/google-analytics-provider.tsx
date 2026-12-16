import { Suspense } from "react";

import { CookieConsentBanner } from "@/components/analytics/cookie-consent-banner";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { GoogleAnalyticsPageView } from "@/components/analytics/google-analytics-page-view";
import { MicrosoftClarity } from "@/components/analytics/microsoft-clarity";

/** Zorunlu olmayan takip scriptleri yalnızca çerez onayından sonra yüklenir. */
export function GoogleAnalyticsProvider() {
  return (
    <>
      <GoogleAnalytics />
      <MicrosoftClarity />
      <Suspense fallback={null}>
        <GoogleAnalyticsPageView />
      </Suspense>
      <CookieConsentBanner />
    </>
  );
}
