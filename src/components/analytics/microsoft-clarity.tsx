"use client";

import Script from "next/script";

import { useCookieConsent } from "@/lib/consent/use-cookie-consent";

/** Microsoft Clarity — public project id (client-side). */
export const CLARITY_PROJECT_ID = "yt5pdyskxw";

/** Clarity yalnızca analitik çerez onayı verildiğinde yüklenir ve onay sinyali iletilir. */
export function MicrosoftClarity() {
  const consent = useCookieConsent();
  if (consent?.analytics !== true) return null;

  return (
    <Script id="microsoft-clarity" strategy="lazyOnload">
      {`
        (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
        window.clarity("consent");
      `}
    </Script>
  );
}
