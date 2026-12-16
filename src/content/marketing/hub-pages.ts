/**
 * Özellik ve sektör hub sayfaları — kurumsal dizin, ince ama taranabilir.
 */

import { routes } from "@/config/routes";
import { featuresContent, featuresOrder } from "@/content/marketing/features";
import { normalizeTitleSegment } from "@/lib/seo/title";
import {
  getSubscriptionVerticalBySlug,
  subscriptionVerticalSlugToKey,
  type SubscriptionVerticalSlug,
} from "@/content/marketing/subscription-verticals";

export type HubLinkItem = {
  href: string;
  title: string;
  description: string;
};

export const featuresHubMeta = {
  title: "Özellikler",
  description:
    "RELY Subs abonelik özellikleri: planlar, otomatik tahsilat, ödeme kurtarma, abonelik yönetimi, vitrin, entegrasyonlar ve mobil uygulama.",
} as const;

export const featuresHubContent = {
  hero: {
    eyebrow: "Ürün özellikleri",
    title: "Abonelik operasyonunu uçtan uca yöneten özellikler",
    titleEmphasis: "uçtan uca",
    subtitle:
      "Tekliften tahsilata, müşteri portalından operasyon paneline kadar abonelik yaşam döngüsünün her adımı için ayrıntılı özellik sayfaları.",
    primaryCta: { label: "Demo talep edin", href: routes.contactForm },
    secondaryCta: { label: "Ürünü inceleyin", href: routes.product },
  },
} as const;

export const sectorsHubMeta = {
  title: "Sektörler",
  description:
    "Kahve, takviye, güzellik, pet, yemek kiti ve diğer dikeylerde e-ticaret markaları için abonelik sistemi çözümleri.",
} as const;

export const sectorsHubContent = {
  hero: {
    eyebrow: "Sektör çözümleri",
    title: "Sektörünüze uygun abonelik sistemi",
    titleEmphasis: "abonelik sistemi",
    subtitle:
      "Fiziksel ürün aboneliklerinde tekrarlayan gelir, yenileme ve operasyon ihtiyaçları sektöre göre değişir. Her dikey için plan, tahsilat ve elde tutma yaklaşımını ayrı sayfalarda inceleyin.",
    primaryCta: { label: "Demo talep edin", href: routes.contactForm },
    secondaryCta: { label: "Platformu inceleyin", href: routes.product },
  },
} as const;

export function getFeaturesHubLinks(): HubLinkItem[] {
  return featuresOrder.map((key) => {
    const content = featuresContent[key];
    return {
      href: content.href,
      title: normalizeTitleSegment(content.meta.title),
      description: content.meta.description,
    };
  });
}

export function getSectorsHubLinks(): HubLinkItem[] {
  return (Object.keys(subscriptionVerticalSlugToKey) as SubscriptionVerticalSlug[]).map(
    (slug) => {
      const content = getSubscriptionVerticalBySlug(slug);
      return {
        href: content.href,
        title: normalizeTitleSegment(content.meta.title),
        description: content.meta.description,
      };
    },
  );
}
