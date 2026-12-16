/**
 * Shopify abonelik sistemi sayfası (TR) — /shopify-abonelik-sistemi.
 * Yalnızca dokümante edilmiş entegrasyon kapsamı (help.relysubs.com/platform/shopify) kullanılır;
 * Shopify App Store veya resmi iş ortaklığı ifadesi kullanılmaz.
 */

import { routes } from "@/config/routes";
import {
  marketingCardStorageFaqAnswer,
  marketingConnectPaymentStepPhrase,
  marketingPaymentIntegrationsPhrase,
  marketingPlatformMonthlyFee,
  marketingSetupDurationPhrase,
  marketingSuccessFeeOnlySubscriptionRevenue,
  marketingSuccessFeeRateRangeLabel,
} from "@/config/marketing/copy";
import type { PricingFaqItem } from "@/components/marketing/pricing/pricing-page-faq";
import type { MarketingInternalLinks } from "@/content/marketing/link-types";
import type { SolutionFeature, SolutionStep } from "@/content/marketing/solutions";

const primaryCta = { label: "Demo Talep Et", href: routes.contactForm };
const secondaryCta = { label: "Abonelik platformunu inceleyin", href: routes.product };

export const shopifySubscriptionMeta = {
  title: "Shopify Abonelik Sistemi",
  description:
    "Shopify abonelik sistemi: ürünlerinizi içe aktarın, abonelik planları kurun, kendi sanal POS'unuzla tekrarlı tahsilat yapın; yenileme siparişleri Shopify'a aktarılır.",
} as const;

export const shopifySubscriptionPage = {
  breadcrumb: "Shopify abonelik sistemi",

  hero: {
    eyebrow: "Shopify entegrasyonu",
    title: "Shopify mağazanız için abonelik sistemi",
    titleEmphasis: "abonelik sistemi",
    subtitle:
      "RELY Subs Shopify mağazanıza bağlanır: ürünlerinizi aboneliğe açar, tekrarlı tahsilatı kendi ödeme kuruluşunuz üzerinden yürütür ve yenileme siparişlerini Shopify'daki operasyonunuza iletir.",
    primaryCta,
    secondaryCta,
  },

  outcome: {
    problemLabel: "Sorun",
    problem:
      "Shopify'da abonelik satmak; yenileme takvimini, tekrarlı tahsilatı, başarısız ödemeleri ve abone taleplerini mağaza akışınızı bozmadan yönetmeyi gerektirir.",
    solutionLabel: "Sonuç",
    solution:
      "Abonelik operasyonu RELY panelinde yürür; Shopify temanız ve sipariş karşılama süreciniz olduğu gibi kalır.",
  },

  features: {
    intro: {
      eyebrow: "Shopify ile neler yapılır",
      title: "Shopify mağazanızın yanında çalışan abonelik katmanı",
      titleEmphasis: "abonelik katmanı",
      description:
        "Ürün aktarımından sipariş iletimine kadar abonelik sürecinin her adımı tek panelde yönetilir.",
    },
    items: [
      {
        id: "shopify-import",
        icon: "layers",
        title: "Ürün içe aktarma",
        description:
          "Bağlantı kurulduktan sonra Shopify ürünleriniz listelenir; yalnızca aboneliğe açmak istediklerinizi seçip içe aktarırsınız.",
      },
      {
        id: "shopify-plans",
        icon: "workflow",
        title: "Esnek abonelik planları",
        description:
          "Haftalık, aylık veya yıllık sıklık; abonelik indirimi, süre ve varyant kısıtlaması. Standart, ön ödemeli ve dinamik plan tipleri.",
      },
      {
        id: "shopify-billing",
        icon: "shield",
        title: "Kendi sanal POS'unuzla tahsilat",
        description: `${marketingPaymentIntegrationsPhrase} Kart bilgileri RELY'de tutulmaz.`,
      },
      {
        id: "shopify-orders",
        icon: "gauge",
        title: "Siparişler Shopify'a iletilir",
        description:
          "Başarılı yenilemede oluşan sipariş Shopify mağazanıza aktarılır; kargo ve paketleme mevcut akışınızla devam eder.",
      },
      {
        id: "shopify-storefront",
        icon: "globe",
        title: "Kendi alan adınızda abonelik sitesi",
        description:
          "Abonelik deneyimi abonelik.markaniz.com gibi size ait bir alan adında çalışır; Shopify temanızda değişiklik gerekmez.",
      },
      {
        id: "shopify-recovery",
        icon: "sparkles",
        title: "Ödeme takibi ve bildirimler",
        description:
          "Başarısız ödemede yeniden deneme ve kart güncelleme bağlantısı; yenileme hatırlatması ve ödeme bildirimleri e-posta ve SMS (NetGSM) ile gönderilir.",
      },
    ] satisfies SolutionFeature[],
  },

  steps: {
    intro: {
      eyebrow: "Kurulum",
      title: "Shopify mağazanızı üç adımda bağlayın",
      titleEmphasis: "üç adımda",
      description: marketingSetupDurationPhrase,
    },
    items: [
      {
        id: "shopify-step-1",
        step: "01",
        title: "Mağazayı bağlayın, ürünleri aktarın",
        description:
          "Panelde Shopify mağaza adresinizi (.myshopify.com) ve bağlantı bilgilerinizi girin; aboneliğe açılacak ürünleri seçin.",
      },
      {
        id: "shopify-step-2",
        step: "02",
        title: "Planları ve ödemeyi kurun",
        description: `Ürünlere sıklık ve indirim tanımlayın. ${marketingConnectPaymentStepPhrase}`,
      },
      {
        id: "shopify-step-3",
        step: "03",
        title: "Abonelik sitenizi yayına alın",
        description:
          "Alan adınızı bağlayın, abonelik sitesini yayınlayın; yenileme siparişleri Shopify'a düşmeye başlar.",
      },
    ] satisfies SolutionStep[],
  },

  faq: {
    title: "Shopify abonelik sistemi hakkında sık sorulanlar",
    items: [
      {
        id: "shopify-faq-theme",
        question: "Shopify temamı veya mağazamı değiştirmem gerekir mi?",
        answer:
          "Hayır. Shopify mağazanız ve temanız yerinde kalır. Abonelik deneyimi kendi alan adınızdaki abonelik sitesinde çalışır, siparişler Shopify'a iletilir.",
      },
      {
        id: "shopify-faq-app",
        question: "RELY Subs bir Shopify uygulaması mı?",
        answer:
          "RELY Subs, Shopify mağazanıza bağlantı bilgileriyle entegre olan bağımsız bir abonelik platformudur. Abonelik planları, tahsilat ve abone yönetimi RELY panelinden yapılır.",
      },
      {
        id: "shopify-faq-payments",
        question: "Abonelik tahsilatı hangi ödeme altyapısıyla yapılır?",
        answer: `Abonelik tahsilatı, kart saklama ve tekrarlı ödeme destekleyen kendi sanal POS'unuz üzerinden yapılır (Craftgate, İyzico ve diğerleri). ${marketingCardStorageFaqAnswer} Shopify mağazanızdaki tek seferlik satışların ödeme akışı değişmez.`,
      },
      {
        id: "shopify-faq-orders",
        question: "Abonelik siparişleri Shopify'da görünür mü?",
        answer:
          "Evet. Başarılı yenilemelerde oluşan siparişler bağlı Shopify mağazanıza iletilir; kargo, paketleme ve teslimat süreçlerini Shopify üzerinden yönetmeye devam edersiniz.",
      },
      {
        id: "shopify-faq-one-time",
        question: "Tek seferlik satışlarım etkilenir mi?",
        answer: `Hayır. Tek seferlik satışlar Shopify mağazanızda devam eder. ${marketingSuccessFeeOnlySubscriptionRevenue}`,
      },
      {
        id: "shopify-faq-pricing",
        question: "Shopify mağazaları için fiyatlandırma nasıl?",
        answer: `Tüm mağazalar için aynı model geçerlidir: aylık ${marketingPlatformMonthlyFee} platform ücreti ve yalnızca abonelik cirosuna uygulanan kademeli Başarı Payı (${marketingSuccessFeeRateRangeLabel}).`,
      },
      {
        id: "shopify-faq-setup",
        question: "Kurulum ne kadar sürer?",
        answer: `${marketingSetupDurationPhrase} Mevcut abonelerinizi başka bir sistemden taşıyacaksanız geçiş planı ekibimizle birlikte hazırlanır.`,
      },
    ] satisfies PricingFaqItem[],
  },

  internalLinks: {
    groups: [
      {
        title: "Platform",
        items: [
          { href: routes.product, label: "Abonelik platformu" },
          { href: routes.ecommerceSubscription, label: "E-ticaret abonelik sistemi" },
          { href: routes.pricingTr, label: "Abonelik sistemi fiyatları" },
        ],
      },
      {
        title: "Özellikler",
        items: [
          { href: routes.features.plans, label: "Abonelik planları" },
          { href: routes.features.billing, label: "Otomatik tahsilat" },
          { href: routes.features.storefront, label: "Abonelik vitrini" },
          { href: routes.features.integrations, label: "Entegrasyonlar" },
        ],
      },
      {
        title: "Blog",
        items: [
          {
            href: `${routes.blog}/shopify-abonelik-oncesi`,
            label: "Shopify mağazanızda abonelik öncesi bilmeniz gerekenler",
          },
          {
            href: `${routes.blog}/e-ticaret-abonelik-sistemi-nasil-kurulur`,
            label: "E-ticarette abonelik sistemi nasıl kurulur?",
          },
        ],
      },
    ],
  } satisfies MarketingInternalLinks,
} as const;
