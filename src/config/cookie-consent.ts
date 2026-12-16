/**
 * Çerez onayı — kategori tanımları ve saklama ayarları.
 * Zorunlu olmayan scriptler (GA4, Clarity, Google Ads) yalnızca ilgili kategori onaylanınca yüklenir.
 */

export type CookieConsentCategory = "analytics" | "marketing";

/** Sürüm değişirse kayıtlı tercihler geçersiz sayılır ve banner yeniden gösterilir. */
export const COOKIE_CONSENT_VERSION = 1;

export const COOKIE_CONSENT_STORAGE_KEY = "rely-cookie-consent";

/** Tercih bu süreden sonra yeniden sorulur. */
export const COOKIE_CONSENT_MAX_AGE_DAYS = 365;

/** Onay geri çekildiğinde silinecek çerez önekleri. */
export const COOKIE_CONSENT_COOKIE_PREFIXES: Record<CookieConsentCategory, readonly string[]> = {
  analytics: ["_ga", "_clck", "_clsk", "CLID", "ANONCHK", "MR", "MUID", "SM"],
  marketing: ["_gcl_"],
};

export const cookieConsentCopy = {
  title: "Çerez tercihleri",
  description:
    "Zorunlu çerezler sitenin çalışması için gereklidir. Analitik ve pazarlama çerezlerini yalnızca onay verirseniz kullanırız; tercihinizi dilediğiniz zaman sayfa altındaki “Çerez tercihleri” bağlantısından değiştirebilirsiniz.",
  privacyLinkLabel: "Gizlilik Politikası",
  acceptAll: "Tümünü kabul et",
  rejectAll: "Tümünü reddet",
  manage: "Tercihleri yönet",
  save: "Seçimleri kaydet",
  footerLink: "Çerez tercihleri",
  categories: [
    {
      id: "necessary",
      title: "Zorunlu",
      description: "Güvenlik ve temel site işlevleri için gereklidir; kapatılamaz.",
      required: true,
    },
    {
      id: "analytics",
      title: "Analitik",
      description:
        "Google Analytics ve Microsoft Clarity ile site kullanımını ölçmemize ve deneyimi iyileştirmemize yardımcı olur.",
      required: false,
    },
    {
      id: "marketing",
      title: "Pazarlama",
      description: "Google Ads ile reklam performansını ve dönüşümleri ölçmemizi sağlar.",
      required: false,
    },
  ],
} as const;
