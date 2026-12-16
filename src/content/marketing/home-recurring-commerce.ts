/**
 * Ana sayfa — recurring commerce iş etkisi bölümü (#product).
 */

export type HomeCommerceOutcome = {
  id: string;
  index: string;
  title: string;
  description: string;
};

export const homeRecurringCommerce = {
  intro: {
    eyebrow: "Recurring commerce advantage",
    title: "Tek seferlik satışları düzenli gelire dönüştürün",
    description:
      "RELY, mevcut ecommerce altyapınızın üzerine recurring commerce katmanı ekleyerek daha öngörülebilir gelir, daha yüksek müşteri yaşam boyu değeri ve sürdürülebilir büyüme sağlar.",
    align: "center" as const,
  },
  outcomes: [
    {
      id: "outcome-predictable-revenue",
      index: "01",
      title: "Öngörülebilir gelir",
      description:
        "Tek seferlik siparişler yerine düzenli yenilenen gelir akışı oluşturun.",
    },
    {
      id: "outcome-ltv",
      index: "02",
      title: "Daha yüksek müşteri yaşam boyu değeri",
      description:
        "Abonelik modeliyle müşterilerinizi daha uzun süre elde tutun ve tekrar satın alımı artırın.",
    },
    {
      id: "outcome-automation",
      index: "03",
      title: "Operasyonel otomasyon",
      description:
        "Yenilemeler, failed payment süreçleri ve abonelik operasyonlarını manuel iş yükü olmadan yönetin.",
    },
    {
      id: "outcome-recovery",
      index: "04",
      title: "Gelir kurtarma",
      description:
        "Başarısız ödemeleri otomatik recovery akışlarıyla tekrar kazanın.",
    },
  ] satisfies HomeCommerceOutcome[],
} as const;
