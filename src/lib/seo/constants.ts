import type { Metadata } from "next";

/** Marka ve varsayılan SEO sabitleri — title: `Sayfa | Rely Subs` */
export const SEO_BRAND = "Rely Subs" as const;

/** Arama ve schema için birincil ifadeler — title/description’da doğal kullanım. */
export const SEO_KEYWORD_PHRASES = {
  primary: "e-ticaret abonelik altyapısı",
  secondary: "e-ticaret abonelik sistemi",
  tertiary: "abonelik e-ticaret",
} as const;

/** Kanonik `<title>` segmentleri — sayfa başına benzersiz olmalı. */
export const SEO_PAGE_TITLE_SEGMENTS = {
  home: "E-ticaret Abonelik Altyapısı",
  product: "Abonelik Platformu ve Abonelik Yazılımı",
} as const;

export const SEO_DEFAULT_DESCRIPTION =
  "E-ticaret abonelik altyapısı: mevcut mağazanıza abonelik planları, otomatik tahsilat, ödeme kurtarma ve müşteri portalı ekleyin. Tekrarlayan gelir için RELY Subs." as const;

export const SEO_LOCALE = "tr_TR" as const;

export const SEO_SITE_NAME = SEO_BRAND;

type SeoRobots = NonNullable<Metadata["robots"]>;

/** Kanonik pazarlama sayfaları — `<meta name="robots" content="index, follow">`. */
export const SEO_ROBOTS_INDEX_FOLLOW: SeoRobots = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

/** Redirect, 404 veya giriş gibi indekslenmemesi gereken sayfalar. */
export const SEO_ROBOTS_NOINDEX: SeoRobots = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
};

/** İnce / olgunlaşmamış içerik; iç linklerin takip edilmesi istenen sayfalar. */
export const SEO_ROBOTS_NOINDEX_FOLLOW: SeoRobots = {
  index: false,
  follow: true,
  googleBot: {
    index: false,
    follow: true,
  },
};
