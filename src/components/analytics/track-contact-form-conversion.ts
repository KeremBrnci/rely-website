import { GOOGLE_ADS_FORM_SUBMISSION_CONVERSION } from "@/components/analytics/google-ads";
import { hasCookieConsent } from "@/lib/consent/cookie-consent-store";

/** Başarılı iletişim formu gönderimi — yalnızca API 2xx sonrası ve pazarlama onayı varsa çağrılır. */
export function trackContactFormConversion(): void {
  if (typeof window === "undefined") return;
  if (!hasCookieConsent("marketing")) return;
  if (typeof window.gtag !== "function") return;

  window.gtag("event", "conversion", {
    send_to: GOOGLE_ADS_FORM_SUBMISSION_CONVERSION,
  });
}
