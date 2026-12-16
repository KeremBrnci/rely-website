"use client";

import { useSyncExternalStore } from "react";

import {
  getCookieConsent,
  getServerCookieConsent,
  subscribeCookieConsent,
  type CookieConsentState,
} from "@/lib/consent/cookie-consent-store";

/** `undefined` (SSR / hidrasyon öncesi), `null` (karar yok) veya kayıtlı tercih. */
export function useCookieConsent(): CookieConsentState | null | undefined {
  return useSyncExternalStore(subscribeCookieConsent, getCookieConsent, getServerCookieConsent);
}
