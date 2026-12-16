/**
 * Çerez onayı durumu — localStorage + abonelik (useSyncExternalStore ile kullanılır).
 * `undefined`: henüz okunmadı (SSR), `null`: karar verilmedi, nesne: kayıtlı tercih.
 */

import {
  COOKIE_CONSENT_COOKIE_PREFIXES,
  COOKIE_CONSENT_MAX_AGE_DAYS,
  COOKIE_CONSENT_STORAGE_KEY,
  COOKIE_CONSENT_VERSION,
  type CookieConsentCategory,
} from "@/config/cookie-consent";

export type CookieConsentChoices = Record<CookieConsentCategory, boolean>;

export type CookieConsentState = CookieConsentChoices & {
  version: number;
  updatedAt: string;
};

const PREFERENCES_EVENT = "rely:cookie-preferences-open";
const DAY_MS = 24 * 60 * 60 * 1000;

const listeners = new Set<() => void>();
let cached: CookieConsentState | null | undefined;

function isValidState(value: unknown): value is CookieConsentState {
  if (!value || typeof value !== "object") return false;
  const v = value as Partial<CookieConsentState>;
  if (v.version !== COOKIE_CONSENT_VERSION) return false;
  if (typeof v.analytics !== "boolean" || typeof v.marketing !== "boolean") return false;
  const updated = Date.parse(v.updatedAt ?? "");
  if (Number.isNaN(updated)) return false;
  return Date.now() - updated < COOKIE_CONSENT_MAX_AGE_DAYS * DAY_MS;
}

function readStorage(): CookieConsentState | null {
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidState(parsed) ? parsed : null;
  } catch (error) {
    console.warn("[cookie-consent] Kayıtlı tercih okunamadı:", error);
    return null;
  }
}

function deleteCookiesWithPrefixes(prefixes: readonly string[]): void {
  const hostParts = window.location.hostname.split(".");
  const domains = hostParts
    .map((_, i) => hostParts.slice(i).join("."))
    .filter((domain) => domain.includes("."));

  for (const pair of document.cookie.split(";")) {
    const name = pair.split("=")[0]?.trim();
    if (!name || !prefixes.some((prefix) => name.startsWith(prefix))) continue;
    const expire = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = expire;
    for (const domain of domains) {
      document.cookie = `${expire}; domain=.${domain}`;
    }
  }
}

export function getCookieConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null;
  if (cached === undefined) cached = readStorage();
  return cached;
}

export function getServerCookieConsent(): undefined {
  return undefined;
}

export function hasCookieConsent(category: CookieConsentCategory): boolean {
  return getCookieConsent()?.[category] === true;
}

export function subscribeCookieConsent(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function saveCookieConsent(choices: CookieConsentChoices): void {
  const previous = getCookieConsent();
  const next: CookieConsentState = {
    ...choices,
    version: COOKIE_CONSENT_VERSION,
    updatedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(next));
  } catch (error) {
    console.warn("[cookie-consent] Tercih kaydedilemedi; yalnızca bu oturum için geçerli:", error);
  }

  (Object.keys(COOKIE_CONSENT_COOKIE_PREFIXES) as CookieConsentCategory[]).forEach((category) => {
    if (previous?.[category] && !next[category]) {
      deleteCookiesWithPrefixes(COOKIE_CONSENT_COOKIE_PREFIXES[category]);
    }
  });

  cached = next;
  listeners.forEach((listener) => listener());
}

export function openCookiePreferences(): void {
  window.dispatchEvent(new Event(PREFERENCES_EVENT));
}

export function subscribeCookiePreferencesOpen(listener: () => void): () => void {
  window.addEventListener(PREFERENCES_EVENT, listener);
  return () => window.removeEventListener(PREFERENCES_EVENT, listener);
}
