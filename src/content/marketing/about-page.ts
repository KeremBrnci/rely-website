/**
 * Hakkımızda — yalnızca doğrulanmış kurumsal bilgiler.
 */

import { companyLegal, formatCompanyAddress } from "@/config/company";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import {
  marketingEcommercePlatformIntegrationsPhrase,
  marketingPaymentIntegrationsPhrase,
} from "@/config/marketing/copy";

export const aboutPageMeta = {
  title: "Hakkımızda",
  description:
    "RELY Subs, Türkiye’deki e-ticaret markaları için abonelik altyapısı sunan B2B platformdur. Şirket bilgileri, vizyon ve iletişim.",
} as const;

export const aboutPageContent = {
  hero: {
    eyebrow: "Kurumsal",
    title: "Türkiye’de e-ticaret abonelik altyapısı",
    titleEmphasis: "abonelik altyapısı",
    subtitle:
      "RELY Subs; mevcut e-ticaret mağazanızı değiştirmeden abonelik planları, tekrarlayan tahsilat, ödeme kurtarma ve müşteri portalını tek panelde yönetmenizi sağlayan bağımsız bir B2B platformdur.",
    primaryCta: { label: "Demo talep edin", href: routes.contactForm },
    secondaryCta: { label: "Ürünü inceleyin", href: routes.product },
  },

  mission: {
    title: "Ne için varız",
    body: "Markaların tek seferlik satışa bağımlılığını azaltıp öngörülebilir tekrarlayan gelir kurmasına yardımcı olmak. Abonelik operasyonunu ödeme kuruluşu veya mağaza platformunun yerine geçmeden, onların üzerine bir katman olarak yönetmek.",
  },

  expertise: {
    title: "Uzmanlık alanımız",
    items: [
      {
        title: "Abonelik operasyonu",
        body: "Plan, yenileme, duraklatma, iptal, bildirim ve abone self-servis süreçleri.",
      },
      {
        title: "Tekrarlayan tahsilat",
        body: marketingPaymentIntegrationsPhrase,
      },
      {
        title: "Mağaza entegrasyonu",
        body: `Hazır bağlantılar: ${marketingEcommercePlatformIntegrationsPhrase}. Diğer altyapılar için API ile özel entegrasyon.`,
      },
    ],
  },

  company: {
    title: "Şirket bilgileri",
    rows: [
      { label: "Ticari unvan", value: companyLegal.legalName },
      { label: "Marka", value: companyLegal.brandName },
      { label: "Adres", value: formatCompanyAddress() },
      { label: "Vergi dairesi", value: companyLegal.taxOffice },
      { label: "Vergi numarası", value: companyLegal.taxNumber },
      { label: "Ticaret sicil no", value: companyLegal.tradeRegistryNumber },
      { label: "MERSİS", value: companyLegal.mersis },
      { label: "E-posta", value: companyLegal.contactEmail },
      { label: "Web", value: siteConfig.url },
    ],
  },

  links: {
    title: "İlgili sayfalar",
    items: [
      { href: routes.product, label: "Abonelik platformu" },
      { href: routes.pricingTr, label: "Fiyatlandırma" },
      { href: routes.ecommerceSubscription, label: "E-ticaret abonelik sistemi" },
      { href: routes.contact, label: "İletişim" },
      { href: siteConfig.links.helpCenter, label: "Ürün dokümantasyonu", external: true },
    ],
  },
} as const;
