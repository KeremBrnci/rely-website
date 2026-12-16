/**
 * Ana sayfa içeriği (TR). Sunum bileşenleri `components/marketing/home/*`.
 */

import { routes } from "@/config/routes";
import { SEO_PAGE_TITLE_SEGMENTS } from "@/lib/seo/constants";

export const homeMeta = {
  title: SEO_PAGE_TITLE_SEGMENTS.home,
  description:
    "E-ticaret abonelik altyapısı ile mevcut mağazanıza abonelik planları, otomatik tahsilat ve abone yönetimi ekleyin. Shopify ve İkas ile hazır entegrasyon.",
} as const;

/** Ana sayfada referanslar bandını göster (geçici olarak kapalı). */
export const homeTrustedBrandsVisible = false;

export const homeDemoRequestCta = {
  label: "Demo Talep Et",
  href: routes.contactForm,
} as const;

export const homeHero = {
  eyebrow: "E-ticaret abonelik altyapısı",
  title: "E-ticaret sitenize abonelik altyapısı ekleyin. Tekrarlayan gelir oluşturun.",
  titleEmphasis: "Tekrarlayan gelir",
  subtitle:
    "Mevcut mağazanıza entegre olun. Abonelikleri, otomatik tahsilatları ve müşteri süreçlerini tek panelden yönetin.",
  primaryCta: homeDemoRequestCta,
  secondaryCta: { label: "Nasıl çalışır?", href: "#how-it-works" },
} as const;

export const homeHeroMedia: { src: string; alt: string } | null = null;

/** Sayfa içi CTA bandı (`CtaSection`) — pre-footer ile uyumlu demo odaklı mesaj. */
export const homeCta = {
  title: "Abonelik altyapınızı birlikte kuralım",
  subtitle:
    "Mağazanıza özel demo ve kurulum planı için ekibimizle görüşün; entegrasyon ve go-live adımlarını netleştirelim.",
  primary: homeDemoRequestCta,
  secondary: { label: "Nasıl çalışır?", href: `${routes.home}#how-it-works` },
} as const;

export type HomeTrustedBrand = {
  id: string;
  name: string;
  href: string;
  src: string;
  /** Servet = 1 — optik ağırlık ölçeği (en-boy oranı korunur). */
  opticalScale: number;
  /** 1 = varsayılan; <1 yumuşatır (Netflix gibi yoğun wordmark). */
  opticalOpacity?: number;
  /** İnce optik baseline kaydırması (ör. "0.125rem", "-1px"). */
  opticalTranslateY?: string;
  /** İsteğe bağlı: geniş/wordmark logolar için slot genişliği. */
  slotMaxWidth?: string;
  intrinsicWidth?: number;
  intrinsicHeight?: number;
};

export const homeTrustedBrands: {
  title: string;
  brands: HomeTrustedBrand[];
} = {
  title: "Abonelik modeliyle büyüyen markalar",
  brands: [
    {
      id: "portakalbahcem",
      name: "Portakal Bahçem",
      href: "https://www.portakalbahcem.com/",
      src: "/images/logos/portakalbahcem.png",
      opticalScale: 0.97,
      opticalTranslateY: "0.0625rem",
      intrinsicWidth: 306,
      intrinsicHeight: 147,
    },
    {
      id: "servet",
      name: "Servet",
      href: "https://servet.com/",
      src: "/images/logos/servet.png",
      opticalScale: 1,
      intrinsicWidth: 300,
      intrinsicHeight: 117,
    },
    {
      id: "hasanbey",
      name: "Hasanbey Çiftliği",
      href: "https://hasanbey.com/",
      src: "/images/logos/hasanbey-v2.png",
      opticalScale: 1.12,
      opticalTranslateY: "0",
      intrinsicWidth: 896,
      intrinsicHeight: 256,
    },
    {
      id: "silva",
      name: "Silva",
      href: "https://silva.com.tr/",
      src: "/images/logos/silva-v2.png",
      opticalScale: 0.86,
      opticalTranslateY: "0.03125rem",
      intrinsicWidth: 852,
      intrinsicHeight: 385,
    },
    {
      id: "egricayir",
      name: "Eğriçayır",
      href: "https://www.egricayir.com/",
      src: "/images/logos/egricayir.png",
      opticalScale: 0.96,
      opticalTranslateY: "0.03125rem",
      intrinsicWidth: 162,
      intrinsicHeight: 37,
    },
  ],
};

export type HomeFeatureIcon =
  | "layers"
  | "gauge"
  | "shield"
  | "workflow"
  | "globe"
  | "sparkles";

export type HomeFeatureEntry = {
  id: string;
  title: string;
  description: string;
  icon: HomeFeatureIcon;
};

export const homeFaq = {
  intro: {
    eyebrow: "SSS",
    title: "Sık sorulan sorular",
    description:
      "RELY'nin mağazanızla nasıl çalıştığını, abonelik operasyonunu ve tahsilatı kısa cevaplarla özetledik. Daha fazlası için ekibimizle görüşebilirsiniz.",
    align: "center" as const,
  },
  items: [
    {
      id: "faq-store",
      question: "RELY mevcut mağazamla çalışır mı?",
      answer:
        "Evet. RELY; Shopify ve İkas ile hazır entegrasyonla çalışır, diğer e-ticaret altyapıları için API ile özel entegrasyon imkânı sunar. Ürünlerinizi senkronize eder ve abonelik operasyonlarını ayrı bir panel üzerinden yönetmenizi sağlar.",
    },
    {
      id: "faq-theme",
      question: "Mağazamı veya temamı değiştirmem gerekir mi?",
      answer:
        "Hayır. Mevcut mağazanızı kullanmaya devam edersiniz. RELY abonelik katmanını mevcut yapınıza ekler ve mevcut operasyonunuzu bozmaz.",
    },
    {
      id: "faq-storefront",
      question: "Abonelik sitesi ayrı mı çalışıyor?",
      answer:
        "Evet. Abonelik deneyimi markanıza özel subdomain veya özel domain üzerinde çalışabilir. Böylece abonelik müşterilerinizi ayrı bir deneyimle yönetebilirsiniz.",
    },
    {
      id: "faq-only-subscription",
      question: "Sadece abonelik mi satabilirim?",
      answer:
        "Hayır. İsterseniz tek seferlik satın alma ve abonelik seçeneklerini aynı ürün üzerinde birlikte sunabilirsiniz.",
    },
    {
      id: "faq-self-service",
      question: "Müşteriler aboneliklerini yönetebilir mi?",
      answer:
        "Evet. Müşteriler abonelik sitesi üzerinden aboneliklerini görüntüleyebilir; teslimat tarihini değiştirme, duraklatma ve iptal gibi işlemleri belirlediğiniz kurallar çerçevesinde yapabilir.",
    },
    {
      id: "faq-failed-payments",
      question: "Başarısız ödemelerde ne olur?",
      answer:
        "RELY otomatik yeniden deneme, kart güncelleme ve ödeme kurtarma akışlarıyla başarısız tahsilatları geri kazanmaya yardımcı olur.",
    },
  ],
};

