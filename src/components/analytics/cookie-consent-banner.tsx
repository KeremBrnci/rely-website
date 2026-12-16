"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";

import { cookieConsentCopy } from "@/config/cookie-consent";
import { routes } from "@/config/routes";
import {
  getCookieConsent,
  saveCookieConsent,
  subscribeCookiePreferencesOpen,
  type CookieConsentChoices,
} from "@/lib/consent/cookie-consent-store";
import { useCookieConsent } from "@/lib/consent/use-cookie-consent";
import { cn } from "@/lib/utils";

const buttonBase = cn(
  "inline-flex h-10 flex-1 items-center justify-center rounded-shell px-4",
  "font-sans text-[14px] font-medium tracking-[-0.01em] transition-colors duration-300",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--marketing-primary)]",
);

const primaryButton = cn(
  buttonBase,
  "bg-[color:var(--marketing-primary)] text-white hover:bg-[color:var(--marketing-primary-hover)]",
);

const secondaryButton = cn(
  buttonBase,
  "border border-[color:var(--marketing-border-subtle)] bg-[color:var(--marketing-background)]",
  "text-[color:var(--marketing-foreground-strong)] hover:border-[color:var(--marketing-primary)]",
);

const DENY_ALL: CookieConsentChoices = { analytics: false, marketing: false };
const GRANT_ALL: CookieConsentChoices = { analytics: true, marketing: true };

/** Bir kategori geri çekildiyse yüklenmiş üçüncü taraf scriptler ancak yeniden yüklemeyle tamamen durur. */
function isRevocation(next: CookieConsentChoices): boolean {
  const previous = getCookieConsent();
  return Boolean(
    (previous?.analytics && !next.analytics) || (previous?.marketing && !next.marketing),
  );
}

export function CookieConsentBanner() {
  const consent = useCookieConsent();
  const [preferencesRequested, setPreferencesRequested] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [draft, setDraft] = useState<CookieConsentChoices>(DENY_ALL);
  const titleId = useId();

  useEffect(
    () =>
      subscribeCookiePreferencesOpen(() => {
        const current = getCookieConsent();
        setDraft(current ? { analytics: current.analytics, marketing: current.marketing } : DENY_ALL);
        setShowDetails(true);
        setPreferencesRequested(true);
      }),
    [],
  );

  if (consent === undefined) return null;
  if (consent !== null && !preferencesRequested) return null;

  const commit = (choices: CookieConsentChoices) => {
    const reload = isRevocation(choices);
    saveCookieConsent(choices);
    setPreferencesRequested(false);
    setShowDetails(false);
    if (reload) window.location.reload();
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className={cn(
        "fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[25rem]",
        "rounded-shell border border-[color:var(--marketing-border-subtle)] bg-[color:var(--marketing-background)]",
        "p-5 shadow-[0_24px_60px_-28px_rgba(3,14,26,0.45)]",
      )}
    >
      <p
        id={titleId}
        className="font-heading text-[1rem] font-semibold tracking-[-0.02em] text-[color:var(--marketing-foreground-strong)]"
      >
        {cookieConsentCopy.title}
      </p>
      <p className="mt-2 text-pretty font-sans text-[13px] leading-[1.6] text-[color:var(--marketing-body-muted)]">
        {cookieConsentCopy.description}{" "}
        <Link
          href={routes.privacy}
          className="underline underline-offset-2 hover:text-[color:var(--marketing-primary)]"
        >
          {cookieConsentCopy.privacyLinkLabel}
        </Link>
      </p>

      {showDetails ? (
        <ul className="mt-4 flex flex-col gap-3 border-t border-[color:var(--marketing-border-subtle)] pt-4">
          {cookieConsentCopy.categories.map((category) => {
            const inputId = `${titleId}-${category.id}`;
            const checked = category.required
              ? true
              : draft[category.id as keyof CookieConsentChoices];
            return (
              <li key={category.id} className="flex items-start gap-3">
                <input
                  id={inputId}
                  type="checkbox"
                  role="switch"
                  checked={checked}
                  disabled={category.required}
                  onChange={(event) => {
                    if (category.required) return;
                    const key = category.id as keyof CookieConsentChoices;
                    setDraft((prev) => ({ ...prev, [key]: event.target.checked }));
                  }}
                  className="mt-0.5 size-4 shrink-0 accent-[color:var(--marketing-primary)] disabled:opacity-60"
                />
                <label htmlFor={inputId} className="font-sans text-[13px] leading-[1.55]">
                  <span className="font-medium text-[color:var(--marketing-foreground-strong)]">
                    {category.title}
                  </span>
                  <span className="block text-[color:var(--marketing-body-muted)]">
                    {category.description}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      ) : null}

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <button type="button" className={secondaryButton} onClick={() => commit(DENY_ALL)}>
          {cookieConsentCopy.rejectAll}
        </button>
        {showDetails ? (
          <button type="button" className={primaryButton} onClick={() => commit(draft)}>
            {cookieConsentCopy.save}
          </button>
        ) : (
          <button type="button" className={primaryButton} onClick={() => commit(GRANT_ALL)}>
            {cookieConsentCopy.acceptAll}
          </button>
        )}
      </div>
      {showDetails ? (
        <button
          type="button"
          onClick={() => commit(GRANT_ALL)}
          className="mt-3 w-full text-center font-sans text-[13px] text-[color:var(--marketing-body-muted)] underline underline-offset-2 hover:text-[color:var(--marketing-primary)]"
        >
          {cookieConsentCopy.acceptAll}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setShowDetails(true)}
          className="mt-3 w-full text-center font-sans text-[13px] text-[color:var(--marketing-body-muted)] underline underline-offset-2 hover:text-[color:var(--marketing-primary)]"
        >
          {cookieConsentCopy.manage}
        </button>
      )}
    </div>
  );
}
