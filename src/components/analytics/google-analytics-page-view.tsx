"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

import { GOOGLE_ADS_PAGE_VIEW_CONVERSION } from "@/components/analytics/google-ads";
import { GA_MEASUREMENT_ID } from "@/components/analytics/google-tag-consent";
import { routes } from "@/config/routes";
import { useCookieConsent } from "@/lib/consent/use-cookie-consent";

const GTAG_RETRY_MS = 250;
const GTAG_MAX_ATTEMPTS = 40;

function isHomePath(pathname: string): boolean {
  return pathname === routes.home || pathname === "";
}

/** gtag kuyruğu hazır olana kadar kısa aralıklarla yeniden dener. */
function whenGtagReady(send: (gtag: (...args: unknown[]) => void) => void): () => void {
  let cancelled = false;
  let attempts = 0;

  const run = () => {
    if (cancelled) return;
    if (typeof window.gtag !== "function") {
      if (attempts++ < GTAG_MAX_ATTEMPTS) window.setTimeout(run, GTAG_RETRY_MS);
      return;
    }
    send(window.gtag);
  };

  run();
  return () => {
    cancelled = true;
  };
}

export function GoogleAnalyticsPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const consent = useCookieConsent();
  const analytics = consent?.analytics === true;
  const marketing = consent?.marketing === true;

  useEffect(() => {
    if (!analytics || !GA_MEASUREMENT_ID) return;
    const query = searchParams.toString();
    const pagePath = query ? `${pathname}?${query}` : pathname;
    return whenGtagReady((gtag) => gtag("event", "page_view", { page_path: pagePath }));
  }, [analytics, pathname, searchParams]);

  useEffect(() => {
    if (!marketing || !isHomePath(pathname)) return;
    return whenGtagReady((gtag) =>
      gtag("event", "conversion", { send_to: GOOGLE_ADS_PAGE_VIEW_CONVERSION }),
    );
  }, [marketing, pathname]);

  return null;
}
