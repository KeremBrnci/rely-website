import { GOOGLE_ADS_ID } from "@/components/analytics/google-ads";
import type { CookieConsentChoices } from "@/lib/consent/cookie-consent-store";

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const configuredTagIds = new Set<string>();
let consentDefaultSent = false;

function toConsentValue(granted: boolean): "granted" | "denied" {
  return granted ? "granted" : "denied";
}

function ensureGtagQueue(): (...args: unknown[]) => void {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      // gtag.js komutları `arguments` nesnesi olarak bekler.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
  return window.gtag;
}

/** gtag.js script'inin yükleneceği birincil etiket kimliği (yalnızca onay varsa). */
export function getGoogleTagScriptId(choices: CookieConsentChoices): string | null {
  if (choices.analytics && GA_MEASUREMENT_ID) return GA_MEASUREMENT_ID;
  if (choices.marketing) return GOOGLE_ADS_ID;
  return null;
}

/**
 * Google Consent Mode v2 sinyallerini gönderir ve onaylanan etiketleri bir kez yapılandırır.
 * Hiçbir kategori onaylanmadıysa gtag kuyruğu oluşturulmaz.
 */
export function applyGoogleTagConsent(choices: CookieConsentChoices): void {
  if (!consentDefaultSent && !getGoogleTagScriptId(choices)) return;

  const gtag = ensureGtagQueue();
  const signals = {
    analytics_storage: toConsentValue(choices.analytics),
    ad_storage: toConsentValue(choices.marketing),
    ad_user_data: toConsentValue(choices.marketing),
    ad_personalization: toConsentValue(choices.marketing),
  };

  if (!consentDefaultSent) {
    gtag("consent", "default", signals);
    gtag("js", new Date());
    consentDefaultSent = true;
  } else {
    gtag("consent", "update", signals);
  }

  if (choices.analytics && GA_MEASUREMENT_ID && !configuredTagIds.has(GA_MEASUREMENT_ID)) {
    gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });
    configuredTagIds.add(GA_MEASUREMENT_ID);
  }

  if (choices.marketing && !configuredTagIds.has(GOOGLE_ADS_ID)) {
    gtag("config", GOOGLE_ADS_ID);
    configuredTagIds.add(GOOGLE_ADS_ID);
  }
}
