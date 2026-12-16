/**
 * Özellik detay sayfaları içeriği (TR) — /ozellikler/*.
 * Header "Özellikler" mega-menüsündeki her başlık kendi sayfasına sahiptir.
 * Tüm yetenekler RELY Subs dokümantasyonundaki gerçek özelliklere dayanır
 * (bkz. docs/rely-product-reference.md). Sunum: components/marketing/solutions/*.
 */

import { routes } from "@/config/routes";
import {
  marketingConnectPaymentStepPhrase,
  marketingEcommerceIntegrationsSummary,
  marketingPaymentIntegrationsPhrase,
} from "@/config/marketing/copy";
import type { SolutionContent } from "@/content/marketing/solutions";

export type FeatureKey =
  | "plans"
  | "bundles"
  | "vouchers"
  | "storefront"
  | "management"
  | "notifications"
  | "recovery"
  | "pause"
  | "billing"
  | "integrations"
  | "mobileApp";

/** Özellik sayfası içeriği — çözüm sayfası şablonuyla aynı bölümleri kullanır. */
export type FeatureContent = Omit<SolutionContent, "key">;

const primaryCta = { label: "Demo Talep Et", href: routes.contact };
const secondaryCta = { label: "Ürünü inceleyin", href: routes.product };

export const featuresContent: Record<FeatureKey, FeatureContent> = {
  plans: {
    href: routes.features.plans,
    meta: {
      title: "Abonelik Planları — RELY Subs özellikleri",
      description:
        "E-ticaret abonelik altyapısında standart, ön ödemeli ve dinamik plan tipleri; haftalık, aylık, yıllık sıklık ve esnek indirimlerle her ürüne özel abonelik koşulu.",
    },
    hero: {
      eyebrow: "Özellik · Planlar",
      title: "Her ürün için doğru abonelik planı",
      titleEmphasis: "doğru abonelik planı",
      subtitle:
        "Bir ürüne birden çok plan tanımlayın; tip, sıklık, indirim ve süreyle abonelik koşullarını tam kontrol edin.",
      primaryCta,
      secondaryCta,
    },
    outcome: {
      problemLabel: "Sorun",
      problem: "Tek tip abonelik her ürüne ve her müşteriye uymuyor.",
      solutionLabel: "Sonuç",
      solution:
        "Plan tipleri, sıklık ve indirimle her ürüne özel abonelik koşulu tanımlarsınız.",
    },
    features: {
      intro: {
        eyebrow: "Neler sunar",
        title: "Esnek plan yapılandırması",
        titleEmphasis: "plan yapılandırması",
        description: "Her ürünün satış mantığına uyan abonelik koşulları kurun.",
      },
      items: [
        {
          id: "plans-types",
          icon: "layers",
          title: "Plan tipleri",
          description:
            "Standart, ön ödemeli, dinamik ve tek seferlik satış seçenekleri.",
        },
        {
          id: "plans-frequency",
          icon: "gauge",
          title: "Sıklık ve indirim",
          description: "Haftalık/aylık/yıllık periyot ve plana özel indirim oranı.",
        },
        {
          id: "plans-control",
          icon: "shield",
          title: "Varyant ve süre kontrolü",
          description:
            "Plana dahil varyantları seçin; süreli veya sınırsız tanımlayın.",
        },
      ],
    },
    steps: {
      intro: {
        eyebrow: "Nasıl çalışır",
        title: "Üç adımda plan oluşturun",
        titleEmphasis: "plan oluşturun",
        description: "Ürünü seçin, planı tanımlayın ve yayına alın.",
      },
      items: [
        {
          id: "plans-step-1",
          step: "01",
          title: "Ürünü seçin",
          description: "Aboneliğe açılacak ürünü belirleyin.",
        },
        {
          id: "plans-step-2",
          step: "02",
          title: "Plan tipini tanımlayın",
          description: "Tip, sıklık, indirim ve süreyi ayarlayın.",
        },
        {
          id: "plans-step-3",
          step: "03",
          title: "Yayına alın",
          description: "Toplu plan oluşturma ve kopyalama ile hızlandırın.",
        },
      ],
    },
  },

  bundles: {
    href: routes.features.bundles,
    meta: {
      title: "Paketler — RELY Subs özellikleri",
      description:
        "Birden fazla ürünü tek abonelik paketinde birleştirerek ortalama sepet tutarını artırın.",
    },
    hero: {
      eyebrow: "Özellik · Paketler",
      title: "Ürünleri tek teklifte birleştirin",
      titleEmphasis: "tek teklifte birleştirin",
      subtitle:
        "Tamamlayıcı ürünleri tek pakette sunarak değeri ve ortalama sipariş tutarını büyütün — mevcut satışı bozmadan.",
      primaryCta,
      secondaryCta,
    },
    outcome: {
      problemLabel: "Sorun",
      problem: "Tek ürünlü abonelikler ortalama sepet tutarını sınırlıyor.",
      solutionLabel: "Sonuç",
      solution:
        "Paketlerle tamamlayıcı ürünleri birleştirip değeri ve geliri büyütürsünüz.",
    },
    features: {
      intro: {
        eyebrow: "Neler sunar",
        title: "Değeri büyüten paketler",
        titleEmphasis: "paketler",
        description: "Ürünleri anlamlı kombinasyonlarda birleştirin.",
      },
      items: [
        {
          id: "bundles-combo",
          icon: "layers",
          title: "Ürün kombinasyonları",
          description: "Örn. kahve + filtre + kupa'yı tek pakette sunun.",
        },
        {
          id: "bundles-aov",
          icon: "gauge",
          title: "Sepeti büyütün",
          description: "Mevcut satışı bozmadan ortalama sipariş değerini artırın.",
        },
        {
          id: "bundles-merch",
          icon: "globe",
          title: "Koleksiyonlarla sunum",
          description: "Paketleri abonelik sitesinde ve koleksiyonlarda öne çıkarın.",
        },
      ],
    },
    steps: {
      intro: {
        eyebrow: "Nasıl çalışır",
        title: "Üç adımda paket yayınlayın",
        titleEmphasis: "paket yayınlayın",
        description: "Ürünleri seçin, paketi oluşturun ve sunun.",
      },
      items: [
        {
          id: "bundles-step-1",
          step: "01",
          title: "Ürünleri seçin",
          description: "Birlikte sunulacak ürünleri belirleyin.",
        },
        {
          id: "bundles-step-2",
          step: "02",
          title: "Paketi oluşturun",
          description: "Fiyat ve abonelik koşullarını tanımlayın.",
        },
        {
          id: "bundles-step-3",
          step: "03",
          title: "Abonelik sitesinde yayınlayın",
          description: "Koleksiyon ve menüde paketi görünür kılın.",
        },
      ],
    },
  },

  vouchers: {
    href: routes.features.vouchers,
    meta: {
      title: "Hediye Çekleri — RELY Subs özellikleri",
      description:
        "Yüzde veya tutar bazlı indirim kodlarıyla hoş geldin, ilk sipariş, sadakat ve dönemsel kampanyalar oluşturun.",
    },
    hero: {
      eyebrow: "Özellik · Hediye Çekleri",
      title: "İndirim kodlarıyla dönüşümü artırın",
      titleEmphasis: "dönüşümü artırın",
      subtitle:
        "Esnek kurallı indirim kodlarıyla doğru teklifi doğru müşteriye sunun; giriş bariyerini düşürün.",
      primaryCta,
      secondaryCta,
    },
    outcome: {
      problemLabel: "Sorun",
      problem: "İlk siparişin önündeki fiyat bariyeri dönüşümü düşürüyor.",
      solutionLabel: "Sonuç",
      solution:
        "Esnek indirim kodlarıyla doğru teklifi doğru müşteriye sunarsınız.",
    },
    features: {
      intro: {
        eyebrow: "Neler sunar",
        title: "Hassas kampanya kuralları",
        titleEmphasis: "kampanya kuralları",
        description: "Kodları kullanım amacına göre milimetrik ayarlayın.",
      },
      items: [
        {
          id: "vouchers-rules",
          icon: "layers",
          title: "Esnek kurallar",
          description:
            "Sabit tutar veya yüzde indirim; maksimum indirim, kullanım ve kişi başı limit.",
        },
        {
          id: "vouchers-target",
          icon: "sparkles",
          title: "Hedefli kampanyalar",
          description: "'Sadece ilk siparişe' ve 'sadece abonelikte' kuralları.",
        },
        {
          id: "vouchers-date",
          icon: "gauge",
          title: "Tarihli geçerlilik",
          description: "Başlangıç/bitiş tarihiyle dönemsel kampanya yönetin.",
        },
      ],
    },
    steps: {
      intro: {
        eyebrow: "Nasıl çalışır",
        title: "Üç adımda kampanya açın",
        titleEmphasis: "kampanya açın",
        description: "Çeki oluşturun, kuralları belirleyin ve yayınlayın.",
      },
      items: [
        {
          id: "vouchers-step-1",
          step: "01",
          title: "Çek oluşturun",
          description: "Kod, indirim tipi ve değerini tanımlayın.",
        },
        {
          id: "vouchers-step-2",
          step: "02",
          title: "Kuralları belirleyin",
          description: "Limit, süre ve geçerlilik koşullarını ayarlayın.",
        },
        {
          id: "vouchers-step-3",
          step: "03",
          title: "Yayınlayın",
          description: "Kampanyayı başlatın ve performansını izleyin.",
        },
      ],
    },
  },

  storefront: {
    href: routes.features.storefront,
    meta: {
      title: "Abonelik Vitrini — RELY Subs özellikleri",
      description:
        "Müşterilerin abonelik başlattığı ve yönettiği markanıza özel storefront; kendi domaininizde veya marka.relysubs.com altında yayınlanır.",
    },
    hero: {
      eyebrow: "Özellik · Abonelik vitrini",
      title: "Markanıza özel abonelik vitrini",
      titleEmphasis: "abonelik vitrini",
      subtitle:
        "Müşteriler abonelik başlatır, plan değiştirir ve kart günceller; ana mağaza deneyiminden kopmadan headless katman olarak çalışır.",
      primaryCta,
      secondaryCta,
    },
    outcome: {
      problemLabel: "Sorun",
      problem:
        "Abonelik checkout'u ana mağazadan kopuk olduğunda müşteri «aboneliğim nerede?» sorusuna cevap bulamaz.",
      solutionLabel: "Sonuç",
      solution:
        "Kendi domaininizde yayınlanan vitrinle abonelik deneyimini markanızla hizalarsınız.",
    },
    features: {
      intro: {
        eyebrow: "Neler sunar",
        title: "Müşteri odaklı abonelik sitesi",
        titleEmphasis: "abonelik sitesi",
        description: "Abonelik başlatma ve self-servis yönetim tek yerde toplanır.",
      },
      items: [
        {
          id: "storefront-domain",
          icon: "globe",
          title: "Kendi domaininiz",
          description:
            "abonelik.magazaniz.com gibi CNAME ile markanıza özel URL'de yayınlayın.",
        },
        {
          id: "storefront-checkout",
          icon: "layers",
          title: "Abonelik checkout",
          description:
            "Plan seçimi, varyant ve ödeme akışı Shopify veya İkas vitrininden ayrı yönetilir.",
        },
        {
          id: "storefront-collections",
          icon: "workflow",
          title: "Koleksiyon düzeni",
          description: "Ürünleri gruplayarak vitrin deneyimini markanıza göre kurgulayın.",
        },
      ],
    },
    steps: {
      intro: {
        eyebrow: "Nasıl çalışır",
        title: "Üç adımda vitrini yayına alın",
        titleEmphasis: "yayına alın",
        description: "Domaini bağlayın, ürünleri düzenleyin ve müşteriye açın.",
      },
      items: [
        {
          id: "storefront-step-1",
          step: "01",
          title: "Domaini ayarlayın",
          description: "CNAME ile kendi domaininizi veya varsayılan alt alan adını tanımlayın.",
        },
        {
          id: "storefront-step-2",
          step: "02",
          title: "Ürün ve koleksiyonları düzenleyin",
          description: "E-ticaret mağazanızdan içe aktarılan ürünleri vitrinde gruplayın.",
        },
        {
          id: "storefront-step-3",
          step: "03",
          title: "Abonelik akışını test edin",
          description: "Checkout, plan değişimi ve kart güncellemeyi mobilde doğrulayın.",
        },
      ],
    },
  },

  management: {
    href: routes.features.management,
    meta: {
      title: "Abonelik Yönetimi — RELY Subs özellikleri",
      description:
        "Abonelik yönetimi tek ekranda: aktif, duraklatılmış ve iptal edilmiş abonelikler, sonraki ödeme ve gönderim tarihleri, adres güncellemeleri ve abonelik olayları.",
    },
    hero: {
      eyebrow: "Özellik · Abonelik yönetimi",
      title: "Abonelik yönetimi tek operasyon ekranında",
      titleEmphasis: "tek operasyon ekranında",
      subtitle:
        "Durum, sonraki ödeme ve gönderim tarihi, müşteri bilgisi ve olay geçmişi tek panelde; destek talebi azalır.",
      primaryCta,
      secondaryCta,
    },
    outcome: {
      problemLabel: "Sorun",
      problem: "Abonelik verisi Excel ve farklı araçlara dağıldığında operasyon yavaşlar ve hata artar.",
      solutionLabel: "Sonuç",
      solution:
        "Tek ekrandan durum, adres ve plan değişikliklerini yöneterek ekibi hızlandırırsınız.",
    },
    features: {
      intro: {
        eyebrow: "Neler sunar",
        title: "Operasyon paneli",
        titleEmphasis: "Operasyon paneli",
        description: "Abonelik yaşam döngüsünü uçtan uca izleyin ve müdahale edin.",
      },
      items: [
        {
          id: "management-status",
          icon: "shield",
          title: "Durum yönetimi",
          description: "Aktif, duraklatılmış ve iptal edilmiş abonelikleri filtreleyin.",
        },
        {
          id: "management-address",
          icon: "layers",
          title: "Adres güncelleme",
          description: "Teslimat ve fatura adresi değişikliği bir sonraki siparişe uygulanır.",
        },
        {
          id: "management-timeline",
          icon: "workflow",
          title: "Abonelik olayları",
          description: "Ödeme, duraklatma ve plan değişikliklerini kronolojik izleyin.",
        },
      ],
    },
    steps: {
      intro: {
        eyebrow: "Nasıl çalışır",
        title: "Üç adımda operasyonu merkezileştirin",
        titleEmphasis: "merkezileştirin",
        description: "Aboneliği bulun, durumu görün ve gerektiğinde müdahale edin.",
      },
      items: [
        {
          id: "management-step-1",
          step: "01",
          title: "Aboneliği arayın",
          description: "Müşteri, ürün veya duruma göre filtreleyin.",
        },
        {
          id: "management-step-2",
          step: "02",
          title: "Detayı inceleyin",
          description: "Plan, sonraki ödeme tarihi ve geçmiş olayları görün.",
        },
        {
          id: "management-step-3",
          step: "03",
          title: "Güncelleyin veya müdahale edin",
          description: "Adres, plan veya durum değişikliğini panelden uygulayın.",
        },
      ],
    },
  },

  notifications: {
    href: routes.features.notifications,
    meta: {
      title: "Bildirimler — RELY Subs özellikleri",
      description:
        "Yenileme hatırlatması, ödeme sonucu, kart güncelleme ve iptal bildirimleri; e-posta ve SMS şablonları değişken destekli.",
    },
    hero: {
      eyebrow: "Özellik · Bildirimler",
      title: "Doğru zamanda otomatik bildirim",
      titleEmphasis: "otomatik bildirim",
      subtitle:
        "Yenileme öncesi hatırlatma, başarılı veya başarısız ödeme, kart güncelleme ve iptal mesajları hazır tetikleyicilerle gider.",
      primaryCta,
      secondaryCta,
    },
    outcome: {
      problemLabel: "Sorun",
      problem: "Manuel e-posta ve SMS operasyonu gecikir; başarısız ödemede müşteri haberdar olmaz.",
      solutionLabel: "Sonuç",
      solution:
        "Otomatik bildirim akışlarıyla recovery ve müşteri güvenini desteklersiniz.",
    },
    features: {
      intro: {
        eyebrow: "Neler sunar",
        title: "E-posta ve SMS şablonları",
        titleEmphasis: "şablonları",
        description: "Değişken destekli şablonlarla kişiselleştirilmiş mesajlar gönderin.",
      },
      items: [
        {
          id: "notifications-triggers",
          icon: "gauge",
          title: "Olay tetikleyicileri",
          description:
            "Yenileme hatırlatması, ödeme sonucu, kart güncelleme ve iptal otomatik tetiklenir.",
        },
        {
          id: "notifications-variables",
          icon: "layers",
          title: "Değişken desteği",
          description:
            "Müşteri adı, sonraki ödeme tarihi ve kart güncelleme bağlantısı şablona eklenir.",
        },
        {
          id: "notifications-channels",
          icon: "workflow",
          title: "E-posta ve SMS",
          description: "E-posta ve NetGSM SMS kanallarıyla çok kanallı iletişim kurun.",
        },
      ],
    },
    steps: {
      intro: {
        eyebrow: "Nasıl çalışır",
        title: "Üç adımda bildirimleri açın",
        titleEmphasis: "bildirimleri açın",
        description: "Kanalı bağlayın, şablonu düzenleyin ve tetikleyiciyi etkinleştirin.",
      },
      items: [
        {
          id: "notifications-step-1",
          step: "01",
          title: "Mesajlaşma kanalını bağlayın",
          description: "E-posta ve SMS (NetGSM) entegrasyonunu tanımlayın.",
        },
        {
          id: "notifications-step-2",
          step: "02",
          title: "Şablonları özelleştirin",
          description: "Marka tonunuza uygun metin ve değişkenleri ayarlayın.",
        },
        {
          id: "notifications-step-3",
          step: "03",
          title: "Tetikleyicileri etkinleştirin",
          description: "Ödeme kurtarma ve yenileme hatırlatmalarını devreye alın.",
        },
      ],
    },
  },

  recovery: {
    href: routes.features.recovery,
    meta: {
      title: "Ödeme Kurtarma — RELY Subs özellikleri",
      description:
        "Reddedilen tahsilatlar otomatik yeniden denenir ve müşteriye kart güncelleme bağlantısı gönderilir.",
    },
    hero: {
      eyebrow: "Özellik · Ödeme Kurtarma",
      title: "Başarısız ödemeleri otomatik kurtarın",
      titleEmphasis: "otomatik kurtarın",
      subtitle:
        "Yenilemede başarısız olan tahsilatlar yeniden denenir; müşteriye güvenli kart güncelleme bağlantısı iletilir.",
      primaryCta,
      secondaryCta,
    },
    outcome: {
      problemLabel: "Sorun",
      problem: "Başarısız kart ödemeleri sessiz bir gelir kaçağı yaratıyor.",
      solutionLabel: "Sonuç",
      solution:
        "Otomatik yeniden deneme ve kart güncelleme ile gelir kaçağını kapatırsınız.",
    },
    features: {
      intro: {
        eyebrow: "Neler sunar",
        title: "Geliri koruyan kurtarma akışı",
        titleEmphasis: "kurtarma akışı",
        description: "Başarısız ödemeleri otomatik sürece bağlayın.",
      },
      items: [
        {
          id: "recovery-retry",
          icon: "shield",
          title: "Otomatik yeniden deneme",
          description: "Başarısız tahsilatta sistem ödemeyi tekrar dener.",
        },
        {
          id: "recovery-card",
          icon: "workflow",
          title: "Kart güncelleme bağlantısı",
          description: "Müşteriye güvenli kart güncelleme linki iletilir.",
        },
        {
          id: "recovery-token",
          icon: "gauge",
          title: "Kayıtlı kart ile tahsilat",
          description: "Ödeme kuruluşunuzda saklanan kart bilgisiyle yenileme yapılır.",
        },
      ],
    },
    steps: {
      intro: {
        eyebrow: "Nasıl çalışır",
        title: "Üç adımda kaçağı kapatın",
        titleEmphasis: "kaçağı kapatın",
        description: "Ödeme altyapısını bağlayın ve kuralları açın.",
      },
      items: [
        {
          id: "recovery-step-1",
          step: "01",
          title: "Ödeme sağlayıcıyı bağlayın",
          description: marketingConnectPaymentStepPhrase,
        },
        {
          id: "recovery-step-2",
          step: "02",
          title: "Yeniden deneme kurallarını ayarlayın",
          description: "Yeniden deneme akışını tanımlayın.",
        },
        {
          id: "recovery-step-3",
          step: "03",
          title: "Bildirimleri açın",
          description: "Kart güncelleme bildirimini etkinleştirin.",
        },
      ],
    },
  },

  pause: {
    href: routes.features.pause,
    meta: {
      title: "Duraklatma & İptal — RELY Subs özellikleri",
      description:
        "Müşteri aboneliği duraklatabilir; durum ödeme ve gönderimi etkiler, sonra kaldığı yerden devam eder.",
    },
    hero: {
      eyebrow: "Özellik · Duraklatma & İptal",
      title: "İptal yerine duraklatma sunun",
      titleEmphasis: "duraklatma sunun",
      subtitle:
        "Aboneliği geçici durdurma seçeneğiyle ilişkiyi koruyun; duraklatılmış abonelikte ödeme ve gönderim durur.",
      primaryCta,
      secondaryCta,
    },
    outcome: {
      problemLabel: "Sorun",
      problem: "Tek seçenek iptal olduğunda müşteriyi tamamen kaybedersiniz.",
      solutionLabel: "Sonuç",
      solution:
        "Duraklatma seçeneğiyle ilişkiyi koruyup abone kaybını azaltırsınız.",
    },
    features: {
      intro: {
        eyebrow: "Neler sunar",
        title: "Esnek durum yönetimi",
        titleEmphasis: "durum yönetimi",
        description: "Aboneyi kaybetmeden esneklik tanıyın.",
      },
      items: [
        {
          id: "pause-resume",
          icon: "workflow",
          title: "Duraklat / devam ettir",
          description: "Aboneliği geçici durdurun; hazır olunca sürdürün.",
        },
        {
          id: "pause-status",
          icon: "shield",
          title: "Durum kontrolü",
          description: "Duraklatılmış abonelikte ödeme ve gönderim durur.",
        },
        {
          id: "pause-cancel",
          icon: "layers",
          title: "İptal yönetimi",
          description: "İptalleri tek ekrandan izleyin ve yönetin.",
        },
      ],
    },
    steps: {
      intro: {
        eyebrow: "Nasıl çalışır",
        title: "Üç adımda esneklik tanıyın",
        titleEmphasis: "esneklik tanıyın",
        description: "Kuralı tanımlayın, sunun ve akışı izleyin.",
      },
      items: [
        {
          id: "pause-step-1",
          step: "01",
          title: "Duraklatma kuralını tanımlayın",
          description: "Süre ve koşulları belirleyin.",
        },
        {
          id: "pause-step-2",
          step: "02",
          title: "Müşteri portalında sunun",
          description: "Müşteriye duraklatma seçeneğini abonelik yönetim ekranında açın.",
        },
        {
          id: "pause-step-3",
          step: "03",
          title: "Devam/iptal akışını izleyin",
          description: "Durumları tek panelden yönetin.",
        },
      ],
    },
  },

  billing: {
    href: routes.features.billing,
    meta: {
      title: "Otomatik Tahsilat ve Tekrarlayan Ödeme Sistemi — RELY Subs özellikleri",
      description:
        "Tekrarlayan ödeme sistemi: yenileme tarihinde kayıtlı kart token'ı ile otomatik tahsilat, başarılı ödemede otomatik sipariş, başarısız ödemede yeniden deneme.",
    },
    hero: {
      eyebrow: "Özellik · Otomatik Tahsilat",
      title: "Tekrarlayan ödeme sistemi ile her döngüde otomatik tahsilat",
      titleEmphasis: "otomatik tahsilat",
      subtitle:
        "Yenileme tarihinde sistem kayıtlı karttan tahsilat dener; başarılı ödemede siparişi otomatik oluşturur ve takip eder.",
      primaryCta,
      secondaryCta,
    },
    outcome: {
      problemLabel: "Sorun",
      problem:
        "Manuel tahsilat ve sipariş oluşturma ekibi yoruyor ve hata üretiyor.",
      solutionLabel: "Sonuç",
      solution:
        "Otomatik tahsilat–sipariş akışıyla operasyon arka planda kendi kendine yürür.",
    },
    features: {
      intro: {
        eyebrow: "Neler sunar",
        title: "Uçtan uca otomatik akış",
        titleEmphasis: "otomatik akış",
        description: "Tahsilattan sipariş takibine kadar her şey otomatik.",
      },
      items: [
        {
          id: "billing-charge",
          icon: "gauge",
          title: "Otomatik tahsilat",
          description: "Yenileme gününde kayıtlı karttan ödeme otomatik denenir.",
        },
        {
          id: "billing-order",
          icon: "workflow",
          title: "Otomatik sipariş",
          description: "Başarılı ödemede sipariş otomatik oluşturulur.",
        },
        {
          id: "billing-track",
          icon: "layers",
          title: "Sipariş takibi",
          description: "Aboneliklerden oluşan siparişleri izleyin ve yönetin.",
        },
      ],
    },
    steps: {
      intro: {
        eyebrow: "Nasıl çalışır",
        title: "Üç adımda otomasyonu kurun",
        titleEmphasis: "otomasyonu kurun",
        description: "Bağlayın, planlayın ve akışı otomasyona bırakın.",
      },
      items: [
        {
          id: "billing-step-1",
          step: "01",
          title: "Platform ve ödeme bağlayın",
          description: "E-ticaret ve ödeme sağlayıcısını tanımlayın.",
        },
        {
          id: "billing-step-2",
          step: "02",
          title: "Plan ve sıklığı tanımlayın",
          description: "Yenileme döngüsünü ayarlayın.",
        },
        {
          id: "billing-step-3",
          step: "03",
          title: "Akışı otomasyona bırakın",
          description: "Tahsilat ve sipariş arka planda çalışır.",
        },
      ],
    },
  },

  integrations: {
    href: routes.features.integrations,
    meta: {
      title: "Entegrasyonlar — RELY Subs özellikleri",
      description:
        "Shopify ve İkas ile hazır entegrasyon, diğer altyapılar için API ile özel entegrasyon. Kart saklama destekleyen sanal POS'unuz, e-posta ve NetGSM SMS ile çalışır.",
    },
    hero: {
      eyebrow: "Özellik · Entegrasyonlar",
      title: "Mevcut altyapınızla sorunsuz çalışır",
      titleEmphasis: "mevcut altyapınızla",
      subtitle:
        "RELY mevcut e-ticaret ve ödeme altyapınızın üzerine eklenir; platform değiştirme veya veri taşıma gerekmez.",
      primaryCta,
      secondaryCta,
    },
    outcome: {
      problemLabel: "Sorun",
      problem:
        "Yeni bir sistem genelde platform değiştirme ve veri taşıma riski getirir.",
      solutionLabel: "Sonuç",
      solution:
        "RELY mevcut altyapınızın üzerine eklenir; mağazanızı değiştirmeniz gerekmez.",
    },
    features: {
      intro: {
        eyebrow: "Neler sunar",
        title: "Hazır bağlantılar",
        titleEmphasis: "Hazır bağlantılar",
        description: "E-ticaret, ödeme ve mesajlaşma sağlayıcılarıyla çalışın.",
      },
      items: [
        {
          id: "integrations-commerce",
          icon: "globe",
          title: "E-ticaret",
          description: marketingEcommerceIntegrationsSummary,
        },
        {
          id: "integrations-payment",
          icon: "shield",
          title: "Ödeme",
          description: marketingPaymentIntegrationsPhrase,
        },
        {
          id: "integrations-messaging",
          icon: "workflow",
          title: "Mesajlaşma",
          description: "E-posta ve SMS (NetGSM).",
        },
      ],
    },
    steps: {
      intro: {
        eyebrow: "Nasıl çalışır",
        title: "Üç adımda bağlanın",
        titleEmphasis: "bağlanın",
        description: "Platform, ödeme ve mesajlaşmayı sırayla tanımlayın.",
      },
      items: [
        {
          id: "integrations-step-1",
          step: "01",
          title: "E-ticaret platformunu bağlayın",
          description: "Shopify veya İkas mağazanızı bağlayın; farklı bir altyapı kullanıyorsanız özel entegrasyon kapsamı birlikte belirlenir.",
        },
        {
          id: "integrations-step-2",
          step: "02",
          title: "Ödeme sağlayıcıyı tanımlayın",
          description:
            "Kart saklama destekleyen sanal POS API bilgilerinizi girin (Craftgate, İyzico ve diğerleri).",
        },
        {
          id: "integrations-step-3",
          step: "03",
          title: "Mesajlaşma kanallarını ekleyin",
          description: "E-posta ve SMS kanallarını bağlayın.",
        },
      ],
    },
  },

  mobileApp: {
    href: routes.features.mobileApp,
    meta: {
      title: "Mobil Uygulama — RELY Subs özellikleri",
      description:
        "Native iOS ve Android uygulama desteğiyle abonelik süreçlerinizi markanıza özel mobil uygulama olarak App Store ve Google Play'de yayınlayın.",
    },
    hero: {
      eyebrow: "Özellik · Mobil Uygulama",
      title: "Aboneliklerinizi markanıza özel uygulamaya taşıyın",
      titleEmphasis: "markanıza özel uygulamaya",
      subtitle:
        "RELY'nin native mobil uygulama desteğiyle abonelik deneyiminizi kendi markanızla App Store ve Google Play'de yayınlayın. Müşterileriniz aboneliklerini cebinden yönetsin.",
      primaryCta,
      secondaryCta,
    },
    outcome: {
      problemLabel: "Sorun",
      problem:
        "Abonelik yönetimi yalnızca web'de kalınca müşteriye ulaşmak e-posta ve reklama bağımlı hale gelir.",
      solutionLabel: "Sonuç",
      solution:
        "Markanıza özel uygulama ve anlık bildirimlerle aboneye doğrudan ulaşır, yenileme ve tekrar satın almayı güçlendirirsiniz.",
    },
    features: {
      intro: {
        eyebrow: "Neler sunar",
        title: "Native abonelik uygulaması",
        titleEmphasis: "abonelik uygulaması",
        description: "Web'deki abonelik altyapınız, markanızın uygulamasında aynı şekilde çalışır.",
      },
      items: [
        {
          id: "mobile-app-branded",
          icon: "sparkles",
          title: "Markanıza özel uygulama",
          description:
            "Logo, renk ve mağaza kimliğinizle iOS ve Android'de kendi uygulamanız olarak yayınlanır.",
        },
        {
          id: "mobile-app-self-service",
          icon: "layers",
          title: "Uygulama içi abonelik yönetimi",
          description:
            "Müşteriler abonelik oluşturur, plan ve teslimat tarihini değiştirir, duraklatır ve kart bilgisini günceller.",
        },
        {
          id: "mobile-app-sync",
          icon: "workflow",
          title: "Tek altyapı, senkron veri",
          description:
            "Uygulama, panel ve mağazanız aynı RELY altyapısını kullanır; abonelik ve sipariş verisi her kanalda günceldir.",
        },
      ],
    },
    steps: {
      intro: {
        eyebrow: "Nasıl çalışır",
        title: "Üç adımda uygulamanızı yayınlayın",
        titleEmphasis: "uygulamanızı yayınlayın",
        description: "Markanızı tanımlayın, abonelik akışlarını bağlayın ve mağazalarda yayına alın.",
      },
      items: [
        {
          id: "mobile-app-step-1",
          step: "01",
          title: "Marka kimliğini tanımlayın",
          description: "Logo, renk ve uygulama adını belirleyin.",
        },
        {
          id: "mobile-app-step-2",
          step: "02",
          title: "Abonelik akışlarını bağlayın",
          description: "Mevcut plan, ürün ve tahsilat ayarlarınız uygulamaya aktarılır.",
        },
        {
          id: "mobile-app-step-3",
          step: "03",
          title: "Mağazalarda yayınlayın",
          description: "Uygulamanız App Store ve Google Play'de markanız adına yayına alınır.",
        },
      ],
    },
  },
};

export const featuresOrder: FeatureKey[] = [
  "plans",
  "bundles",
  "vouchers",
  "storefront",
  "management",
  "notifications",
  "recovery",
  "pause",
  "billing",
  "integrations",
  "mobileApp",
];
