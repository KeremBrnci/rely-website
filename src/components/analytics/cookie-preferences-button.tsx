"use client";

import { cookieConsentCopy } from "@/config/cookie-consent";
import { openCookiePreferences } from "@/lib/consent/cookie-consent-store";

/** Kaydedilmiş çerez tercihlerini yeniden açar (footer). */
export function CookiePreferencesButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={openCookiePreferences}>
      {cookieConsentCopy.footerLink}
    </button>
  );
}
