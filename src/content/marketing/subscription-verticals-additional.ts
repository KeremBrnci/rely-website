/**
 * Ek sektör dikeyleri — subscription-verticals.ts ile birleştirilir.
 */

import { marketingSetupDurationPhrase } from "@/config/marketing/copy";
import { routes } from "@/config/routes";

type VerticalBlock = Omit<
  import("@/content/marketing/subscription-verticals").SubscriptionVerticalContent,
  "visuals"
>;

const primaryCta = { label: "Demo Talep Et", href: routes.contact };
const secondaryCta = { label: "Ürünü inceleyin", href: routes.product };

export const additionalSubscriptionVerticalsContent: Record<
  | "subscriptionBoxes"
  | "healthySnacks"
  | "grocery"
  | "specialtyPantry"
  | "householdEssentials"
  | "functionalBeverages"
  | "protein",
  VerticalBlock
> = {
  subscriptionBoxes: {
    key: "subscriptionBoxes",
    href: routes.subscriptions.subscriptionBoxes,
    meta: {
      title: "Abonelik kutuları — RELY Subs",
      description:
        "Aylık keşif ve temalı kutular için abonelik altyapısı: farklı kutu seviyeleri, ön ödemeli planlar ve kampanya kodları.",
    },
    hero: {
      eyebrow: "Sektör · Abonelik kutuları",
      title: "Abonelik kutularında düzenli gelir",
      titleEmphasis: "düzenli gelir",
      subtitle:
        "Her ay farklı içerikle hazırlanan kutularınızı abonelikle satın; tahsilatı, siparişleri ve kampanyaları tek panelden yönetin.",
      primaryCta,
      secondaryCta,
    },
    whyUsed: {
      problemLabel: "Neden abonelik?",
      problem:
        "Kutu modeli düzenli gönderimle anlam kazanır. Tek seferlik satışta müşteri kutuyu bir kez alır, sonraki ay geri dönmeyebilir.",
      solutionLabel: "Neden mantıklı?",
      solution:
        "Abonelikte kutu her dönem otomatik yola çıkar. Aktif abone sayısını önceden bildiğiniz için ürün tedarikini ve paketlemeyi buna göre planlarsınız.",
    },
    advantages: {
      intro: {
        eyebrow: "Avantajlar",
        title: "Abonelik kutularının avantajları",
        titleEmphasis: "avantajları",
        description:
          "Farklı fiyat seviyeleri, peşin ödeme seçenekleri ve kampanyalar kutu modelinin temelidir.",
      },
      items: [
        {
          id: "box-adv-1",
          icon: "sparkles",
          title: "Her ay yeni içerik",
          description:
            "Kutu içeriğini her dönem yenileyerek abonelerin ilgisini canlı tutun.",
        },
        {
          id: "box-adv-2",
          icon: "layers",
          title: "Standart ve premium kutular",
          description:
            "Farklı içerik ve fiyat seviyesindeki kutuları ayrı paketler olarak tanımlayın.",
        },
        {
          id: "box-adv-3",
          icon: "gauge",
          title: "Planlı tedarik",
          description:
            "Aktif abonelik sayısı, gelecek ay kaç kutu hazırlamanız gerektiğini önceden gösterir.",
        },
      ],
    },
    whyRely: {
      intro: {
        eyebrow: "Neden RELY",
        title: "Abonelik kutuları için RELY",
        titleEmphasis: "için RELY",
        description:
          "Paketler, planlar, hediye çekleri ve tahsilat aynı altyapıda.",
      },
      items: [
        {
          id: "box-rely-1",
          icon: "layers",
          title: "Peşin ödemeli planlar",
          description:
            "“Üç ay peşin öde, her ay gelsin” gibi ön ödemeli planlarla nakit akışını öne çekin.",
        },
        {
          id: "box-rely-2",
          icon: "shield",
          title: "Başarısız ödeme takibi",
          description:
            "Ödeme alınamadığında sistem tahsilatı yeniden dener ve müşteriye kart güncelleme bağlantısı gönderir; sorunlu ödemeler tek ekrandan izlenir.",
        },
        {
          id: "box-rely-3",
          icon: "globe",
          title: "Markalı abonelik sitesi",
          description:
            "Kutu seçenekleri, kampanya kodları ve abonelik başlatma adımları kendi alan adınızdaki sitede.",
        },
      ],
    },
    faq: {
      title: "Sıkça Sorulan Sorular",
      items: [
        {
          id: "box-faq-1",
          question: "Kutu içeriği her ay değişebilir mi?",
          answer:
            "Evet. Abonelik kutu ürününe bağlıdır; içeriği dönemden döneme kendi planınıza göre belirlersiniz.",
        },
        {
          id: "box-faq-2",
          question: "Süreli kutu aboneliği sunabilir miyim?",
          answer:
            "Evet. Ön ödemeli ve dönem sınırlı planlarla, örneğin üç ay için peşin ödenen ve süre sonunda biten bir kutu aboneliği kurgulayabilirsiniz.",
        },
        {
          id: "box-faq-3",
          question: "İlk kutuya indirim verebilir miyim?",
          answer:
            "Evet. Hediye çeklerinde “sadece ilk sipariş” kuralıyla ilk kutuya özel indirim tanımlayabilir, kullanım limitini ve geçerlilik tarihini belirleyebilirsiniz.",
        },
        {
          id: "box-faq-4",
          question: "Kurulum ne kadar sürer?",
          answer:
            marketingSetupDurationPhrase,
        },
      ],
    },
  },
  healthySnacks: {
    key: "healthySnacks",
    href: routes.subscriptions.healthySnacks,
    meta: {
      title: "Sağlıklı atıştırmalık abonelikleri — RELY Subs",
      description:
        "Sağlıklı atıştırmalık ve bar markaları için abonelik altyapısı: karma kutular, esnek teslimat sıklığı ve otomatik tahsilat.",
    },
    hero: {
      eyebrow: "Sektör · Sağlıklı atıştırmalık",
      title: "Sağlıklı atıştırmalıklarda düzenli teslimat",
      titleEmphasis: "düzenli teslimat",
      subtitle:
        "Protein bar, granola ve kuruyemiş gibi sık tüketilen ürünleri abonelikle sunun; tahsilat ve siparişler otomatik ilerlesin.",
      primaryCta,
      secondaryCta,
    },
    whyUsed: {
      problemLabel: "Neden abonelik?",
      problem:
        "Atıştırmalıklar hızlı tükenir. Müşteri ürün bittiğinde yeniden sipariş vermezse en yakın marketten başka bir markaya yönelebilir.",
      solutionLabel: "Neden mantıklı?",
      solution:
        "Abonelikte ürünler tüketim hızına göre düzenli gönderilir. Karma kutularla müşteri farklı tatları dener, siz de satışlarınızı öngörülebilir hale getirirsiniz.",
    },
    advantages: {
      intro: {
        eyebrow: "Avantajlar",
        title: "Atıştırmalık markalarında aboneliğin avantajları",
        titleEmphasis: "avantajları",
        description:
          "Çeşit, sıklık ve paket esnekliği bu kategoride öne çıkar.",
      },
      items: [
        {
          id: "snack-adv-1",
          icon: "layers",
          title: "Karma kutular",
          description:
            "Farklı tatları adetleriyle tek pakette birleştirin; müşteri her kutuda çeşitlilik bulsun.",
        },
        {
          id: "snack-adv-2",
          icon: "workflow",
          title: "Esnek sıklık",
          description:
            "Haftalık, iki haftalık veya aylık planlarla tüketime uygun teslimat aralığı sunun.",
        },
        {
          id: "snack-adv-3",
          icon: "gauge",
          title: "Raf ömrüne uygun planlama",
          description:
            "Sonraki gönderim tarihlerini önceden görerek üretimi ve stok devrini raf ömrüne göre planlayın.",
        },
      ],
    },
    whyRely: {
      intro: {
        eyebrow: "Neden RELY",
        title: "Atıştırmalık aboneliği için RELY",
        titleEmphasis: "için RELY",
        description:
          "Doğrudan satış yapan markalar için ödeme takibi, abonelik sitesi ve kampanya araçları tek panelde.",
      },
      items: [
        {
          id: "snack-rely-1",
          icon: "shield",
          title: "Başarısız ödeme takibi",
          description:
            "Ödeme alınamadığında sistem tahsilatı yeniden dener ve müşteriye kart güncelleme bağlantısı gönderir; sorunlu ödemeler tek ekrandan izlenir.",
        },
        {
          id: "snack-rely-2",
          icon: "globe",
          title: "Kendi alan adınızda abonelik sitesi",
          description:
            "Abonelik sayfaları logonuz, renkleriniz ve yazı tipinizle kendi alan adınızda yayınlanır.",
        },
        {
          id: "snack-rely-3",
          icon: "sparkles",
          title: "Kampanya kodları",
          description:
            "Hediye çekleriyle ilk siparişe veya yalnızca aboneliklere özel indirimler tanımlayın.",
        },
      ],
    },
    faq: {
      title: "Sıkça Sorulan Sorular",
      items: [
        {
          id: "snack-faq-1",
          question: "Müşteri farklı tatlar seçebilir mi?",
          answer:
            "Planları ürün varyantlarıyla sınırlandırabilir ya da farklı tat kombinasyonlarını ayrı paketler olarak sunabilirsiniz.",
        },
        {
          id: "snack-faq-2",
          question: "Abonelik indirimi nasıl belirlenir?",
          answer:
            "İndirimi plan bazında yüzde veya sabit tutar olarak tanımlarsınız. Dinamik planlarla ilerleyen dönemlerde farklı oran da uygulayabilirsiniz.",
        },
        {
          id: "snack-faq-3",
          question: "Tek seferlik satışlarım etkilenir mi?",
          answer:
            "Hayır. Tek seferlik satışlarınız mağazanızda olduğu gibi devam eder; aynı ürünü ayrıca abonelik seçeneğiyle sunarsınız.",
        },
        {
          id: "snack-faq-4",
          question: "Kurulum ne kadar sürer?",
          answer:
            marketingSetupDurationPhrase,
        },
      ],
    },
  },
  grocery: {
    key: "grocery",
    href: routes.subscriptions.grocery,
    meta: {
      title: "Market alışverişi abonelikleri — RELY Subs",
      description:
        "Temel gıda ve market ürünleri için abonelik altyapısı: düzenli sepet teslimatı, hazır paketler ve otomatik tahsilat.",
    },
    hero: {
      eyebrow: "Sektör · Market ihtiyaçları",
      title: "Market ihtiyaçlarında düzenli sepet",
      titleEmphasis: "düzenli sepet",
      subtitle:
        "Kahvaltılık, temel gıda ve sık alınan market ürünlerini abonelikle sunun; müşteriniz her seferinde aynı sepeti yeniden oluşturmasın.",
      primaryCta,
      secondaryCta,
    },
    whyUsed: {
      problemLabel: "Neden abonelik?",
      problem:
        "Temel market ürünleri düzenli alınır ama her seferinde yeniden sipariş vermek zaman alır. Müşteri bu yüzden en kolay seçeneğe yönelir.",
      solutionLabel: "Neden mantıklı?",
      solution:
        "Abonelikte sık alınan ürünler belirlenen aralıklarla gönderilir. Müşteri zaman kazanır, siz de düzenli sipariş hacmine göre stok planlarsınız.",
    },
    advantages: {
      intro: {
        eyebrow: "Avantajlar",
        title: "Market ürünlerinde aboneliğin avantajları",
        titleEmphasis: "avantajları",
        description:
          "Sık tekrarlanan alışverişlerde abonelik müşteriye zaman, markaya düzenli sipariş kazandırır.",
      },
      items: [
        {
          id: "grocery-adv-1",
          icon: "layers",
          title: "Hazır sepetler",
          description:
            "Kahvaltılık veya temel gıda gibi sık alınan ürünleri hazır paketler halinde sunun.",
        },
        {
          id: "grocery-adv-2",
          icon: "workflow",
          title: "Ürüne göre sıklık",
          description:
            "Hızlı tüketilen ürünlerde iki haftalık, diğerlerinde aylık planlar tanımlayın.",
        },
        {
          id: "grocery-adv-3",
          icon: "gauge",
          title: "Öngörülebilir stok",
          description:
            "Aktif abonelikler önümüzdeki haftaların sipariş hacmini gösterir; stok ve depo planı netleşir.",
        },
      ],
    },
    whyRely: {
      intro: {
        eyebrow: "Neden RELY",
        title: "Market abonelikleri için RELY",
        titleEmphasis: "için RELY",
        description:
          "Yüksek sipariş adedinde tahsilatın ve sipariş akışının otomatik çalışması gerekir.",
      },
      items: [
        {
          id: "grocery-rely-1",
          icon: "workflow",
          title: "Siparişler mağazanıza aktarılır",
          description:
            "Her başarılı yenilemede sipariş otomatik oluşturulur ve e-ticaret panelinize iletilir; kargo ve hazırlık süreciniz değişmez.",
        },
        {
          id: "grocery-rely-2",
          icon: "shield",
          title: "Başarısız ödeme takibi",
          description:
            "Ödeme alınamadığında sistem tahsilatı yeniden dener ve müşteriye kart güncelleme bağlantısı gönderir; sorunlu ödemeler tek ekrandan izlenir.",
        },
        {
          id: "grocery-rely-3",
          icon: "globe",
          title: "Adres güncellemesi",
          description:
            "Teslimat adresi değişiklikleri bir sonraki siparişe otomatik olarak uygulanır.",
        },
      ],
    },
    faq: {
      title: "Sıkça Sorulan Sorular",
      items: [
        {
          id: "grocery-faq-1",
          question: "Tek seferlik satışlarım etkilenir mi?",
          answer:
            "Hayır. Tek seferlik satışlarınız mağazanızda olduğu gibi devam eder; aynı ürünü ayrıca abonelik seçeneğiyle sunarsınız.",
        },
        {
          id: "grocery-faq-2",
          question: "Sepet içeriğini değiştirebilir miyim?",
          answer:
            "Hazır sepetleri paket olarak tanımlarsınız; paket içeriğini panelden güncelleyebilir, ürün ekleyip çıkarabilirsiniz.",
        },
        {
          id: "grocery-faq-3",
          question: "Ürünlere göre farklı sıklık tanımlanabilir mi?",
          answer:
            "Evet. Her ürün için ayrı plan tanımlayabilir, sıklığı gün, hafta veya ay bazında belirleyebilirsiniz.",
        },
        {
          id: "grocery-faq-4",
          question: "Kurulum ne kadar sürer?",
          answer:
            marketingSetupDurationPhrase,
        },
      ],
    },
  },
  specialtyPantry: {
    key: "specialtyPantry",
    href: routes.subscriptions.specialtyPantry,
    meta: {
      title: "Özel tüketim ürünleri abonelikleri — RELY Subs",
      description:
        "Tahin, pekmez, bal ve kuruyemiş gibi özel ürünler için abonelik altyapısı: kiler paketleri, süreli planlar ve kampanya kodları.",
    },
    hero: {
      eyebrow: "Sektör · Özel tüketim ürünleri",
      title: "Özel ürünlerinizi düzenli kiler paketine dönüştürün",
      titleEmphasis: "kiler paketine",
      subtitle:
        "Tahin, pekmez, zeytinyağı ve kuruyemiş gibi özel ürünlerinizi abonelikle düzenli olarak sunun.",
      primaryCta,
      secondaryCta,
    },
    whyUsed: {
      problemLabel: "Neden abonelik?",
      problem:
        "Özel üretim gıdalarda müşteri ürünü beğense de yeniden sipariş vermeyi unutabilir; marka çoğu zaman yalnızca kampanya dönemlerinde hatırlanır.",
      solutionLabel: "Neden mantıklı?",
      solution:
        "Abonelik, sevilen ürünlerin düzenli gönderilmesini sağlar. Mevsime göre yenilenen kiler paketleri müşterinin ilgisini canlı tutar.",
    },
    advantages: {
      intro: {
        eyebrow: "Avantajlar",
        title: "Özel tüketim ürünlerinde aboneliğin avantajları",
        titleEmphasis: "avantajları",
        description:
          "Sınırlı üretim ve mevsimsel ürünlerde abonelik hem planlamayı hem müşteri bağlılığını kolaylaştırır.",
      },
      items: [
        {
          id: "pantry-adv-1",
          icon: "layers",
          title: "Kiler paketleri",
          description:
            "Birlikte tüketilen ürünleri adetleriyle tek pakette sunun.",
        },
        {
          id: "pantry-adv-2",
          icon: "sparkles",
          title: "Mevsimsel içerik",
          description:
            "Hasat dönemine göre paket içeriğini güncelleyerek yeni ürünleri abonelerinize tanıtın.",
        },
        {
          id: "pantry-adv-3",
          icon: "gauge",
          title: "Üretime uygun planlama",
          description:
            "Aktif abonelikler, sınırlı üretilen ürünlerden ne kadar ayırmanız gerektiğini gösterir.",
        },
      ],
    },
    whyRely: {
      intro: {
        eyebrow: "Neden RELY",
        title: "Özel tüketim ürünleri için RELY",
        titleEmphasis: "için RELY",
        description:
          "Paket, kampanya ve tahsilat yönetimi tek panelde.",
      },
      items: [
        {
          id: "pantry-rely-1",
          icon: "globe",
          title: "Kendi alan adınızda abonelik sitesi",
          description:
            "Abonelik sayfaları logonuz, renkleriniz ve yazı tipinizle kendi alan adınızda yayınlanır.",
        },
        {
          id: "pantry-rely-2",
          icon: "sparkles",
          title: "Dönemsel kampanyalar",
          description:
            "Bayram ve özel günler için tarih aralığı olan indirim kodları oluşturun, kullanım limitlerini belirleyin.",
        },
        {
          id: "pantry-rely-3",
          icon: "shield",
          title: "Başarısız ödeme takibi",
          description:
            "Ödeme alınamadığında sistem tahsilatı yeniden dener ve müşteriye kart güncelleme bağlantısı gönderir; sorunlu ödemeler tek ekrandan izlenir.",
        },
      ],
    },
    faq: {
      title: "Sıkça Sorulan Sorular",
      items: [
        {
          id: "pantry-faq-1",
          question: "Paket içeriğini mevsime göre değiştirebilir miyim?",
          answer:
            "Evet. Paket içeriğini panelden güncelleyebilir, ürün ekleyip çıkarabilirsiniz.",
        },
        {
          id: "pantry-faq-2",
          question: "Abonelik süresi sınırlı olabilir mi?",
          answer:
            "Evet. Plana dönem sınırı ekleyerek belirli sayıda gönderimden sonra aboneliğin otomatik olarak sona ermesini sağlayabilirsiniz.",
        },
        {
          id: "pantry-faq-3",
          question: "Peşin ödemeli paket sunabilir miyim?",
          answer:
            "Evet. Ön ödemeli planlarla birkaç dönemin ödemesini peşin alıp ürünleri her dönem ayrı ayrı gönderebilirsiniz.",
        },
        {
          id: "pantry-faq-4",
          question: "Kurulum ne kadar sürer?",
          answer:
            marketingSetupDurationPhrase,
        },
      ],
    },
  },
  householdEssentials: {
    key: "householdEssentials",
    href: routes.subscriptions.householdEssentials,
    meta: {
      title: "Ev tüketim ürünleri abonelikleri — RELY Subs",
      description:
        "Deterjan, temizlik ve ev bakım ürünleri için abonelik altyapısı: düzenli yenileme, ev bakım setleri ve otomatik tahsilat.",
    },
    hero: {
      eyebrow: "Sektör · Ev tüketim ürünleri",
      title: "Ev tüketim ürünlerinde otomatik yenileme",
      titleEmphasis: "otomatik yenileme",
      subtitle:
        "Deterjan, temizlik ve kâğıt ürünleri gibi düzenli biten ihtiyaçları abonelikle sunun; müşteriniz ürün bitmeden yenisini alsın.",
      primaryCta,
      secondaryCta,
    },
    whyUsed: {
      problemLabel: "Neden abonelik?",
      problem:
        "Ev ürünleri genellikle bittiği anda fark edilir ve müşteri o an en hızlı seçeneğe yönelir.",
      solutionLabel: "Neden mantıklı?",
      solution:
        "Abonelikte ürün tüketim süresine göre otomatik gönderilir. Müşteri ürünün bitmesini beklemez, siz de düzenli tekrarlanan siparişler elde edersiniz.",
    },
    advantages: {
      intro: {
        eyebrow: "Avantajlar",
        title: "Ev ürünlerinde aboneliğin avantajları",
        titleEmphasis: "avantajları",
        description:
          "Sürekli tüketilen ürünlerde abonelik, müşteri için kolaylık ve marka için düzenli satış demektir.",
      },
      items: [
        {
          id: "home-adv-1",
          icon: "workflow",
          title: "Tüketime göre sıklık",
          description:
            "Hızlı biten ürünlerde aylık, diğerlerinde iki veya üç aylık planlar sunun.",
        },
        {
          id: "home-adv-2",
          icon: "layers",
          title: "Ev bakım setleri",
          description:
            "Çamaşır, bulaşık ve yüzey temizliği ürünlerini tek pakette birleştirin.",
        },
        {
          id: "home-adv-3",
          icon: "gauge",
          title: "Öngörülebilir talep",
          description:
            "Sonraki gönderim tarihleri önceden göründüğü için stok ve sevkiyat planı netleşir.",
        },
      ],
    },
    whyRely: {
      intro: {
        eyebrow: "Neden RELY",
        title: "Ev ürünleri için RELY",
        titleEmphasis: "için RELY",
        description:
          "Tekrarlanan siparişlerde tahsilat, bildirimler ve sipariş akışı otomatik çalışır.",
      },
      items: [
        {
          id: "home-rely-1",
          icon: "shield",
          title: "Başarısız ödeme takibi",
          description:
            "Ödeme alınamadığında sistem tahsilatı yeniden dener ve müşteriye kart güncelleme bağlantısı gönderir; sorunlu ödemeler tek ekrandan izlenir.",
        },
        {
          id: "home-rely-2",
          icon: "sparkles",
          title: "Yenileme hatırlatması",
          description:
            "Ödeme tarihinden önce müşteriye e-posta veya SMS ile hatırlatma gönderilir.",
        },
        {
          id: "home-rely-3",
          icon: "workflow",
          title: "Siparişler mağazanıza aktarılır",
          description:
            "Her başarılı yenilemede sipariş otomatik oluşturulur ve e-ticaret panelinize iletilir; kargo ve hazırlık süreciniz değişmez.",
        },
      ],
    },
    faq: {
      title: "Sıkça Sorulan Sorular",
      items: [
        {
          id: "home-faq-1",
          question: "Farklı ürünler için farklı sıklık olabilir mi?",
          answer:
            "Evet. Her ürün için ayrı plan tanımlayabilir, sıklığı gün, hafta veya ay bazında belirleyebilirsiniz.",
        },
        {
          id: "home-faq-2",
          question: "Müşteri aboneliğine ara verebilir mi?",
          answer:
            "Evet. Abonelik iptal edilmek yerine duraklatılabilir; duraklatılan abonelikte ödeme alınmaz ve gönderim yapılmaz. Duraklatma ve iptal koşullarını markanızın politikasına göre belirlersiniz.",
        },
        {
          id: "home-faq-3",
          question: "Abonelikte indirim nasıl uygulanır?",
          answer:
            "İndirimi plan bazında yüzde veya sabit tutar olarak tanımlarsınız; abone olan müşteri her dönemde bu indirimle ödeme yapar.",
        },
        {
          id: "home-faq-4",
          question: "Kurulum ne kadar sürer?",
          answer:
            marketingSetupDurationPhrase,
        },
      ],
    },
  },
  functionalBeverages: {
    key: "functionalBeverages",
    href: routes.subscriptions.functionalBeverages,
    meta: {
      title: "Sağlıklı içecek abonelikleri — RELY Subs",
      description:
        "Bitki çayı, kombucha ve fonksiyonel içecek markaları için abonelik altyapısı: karma paketler, deneme seçenekleri ve otomatik tahsilat.",
    },
    hero: {
      eyebrow: "Sektör · Sağlıklı içecekler",
      title: "Sağlıklı içeceklerde düzenli teslimat",
      titleEmphasis: "düzenli teslimat",
      subtitle:
        "Bitki çayı, kombucha ve soğuk içecekleri abonelikle sunun; müşterileriniz sevdikleri içecekleri düzenli olarak alsın.",
      primaryCta,
      secondaryCta,
    },
    whyUsed: {
      problemLabel: "Neden abonelik?",
      problem:
        "İçecekler hızlı tüketilir. Müşteri ürün bittiğinde yeniden sipariş vermezse rutini kesintiye uğrar ve başka bir markaya yönelebilir.",
      solutionLabel: "Neden mantıklı?",
      solution:
        "Abonelik, ürünleri tüketim hızına göre düzenli gönderir. Karma paketler de müşteriye yeni tatları deneme imkânı verir.",
    },
    advantages: {
      intro: {
        eyebrow: "Avantajlar",
        title: "İçecek markalarında aboneliğin avantajları",
        titleEmphasis: "avantajları",
        description:
          "Çeşit, sıklık ve planlı üretim bu kategoride öne çıkar.",
      },
      items: [
        {
          id: "bev-adv-1",
          icon: "layers",
          title: "Karma paketler",
          description:
            "Farklı tatları adetleriyle tek pakette sunun; müşteri her gönderimde çeşitlilik bulsun.",
        },
        {
          id: "bev-adv-2",
          icon: "workflow",
          title: "Esnek sıklık",
          description:
            "Haftalık, iki haftalık veya aylık planlarla tüketime uygun teslimat aralığı belirleyin.",
        },
        {
          id: "bev-adv-3",
          icon: "gauge",
          title: "Planlı üretim",
          description:
            "Raf ömrü kısa ürünlerde sonraki gönderim tarihlerine göre üretim yapın.",
        },
      ],
    },
    whyRely: {
      intro: {
        eyebrow: "Neden RELY",
        title: "İçecek abonelikleri için RELY",
        titleEmphasis: "için RELY",
        description:
          "Planlar, tahsilat ve abonelik sitesi tek altyapıda.",
      },
      items: [
        {
          id: "bev-rely-1",
          icon: "sparkles",
          title: "Dinamik indirimler",
          description:
            "Aboneliğin ilk dönemlerinde ve sonrasında farklı indirim oranları uygulayan planlar kurun.",
        },
        {
          id: "bev-rely-2",
          icon: "shield",
          title: "Başarısız ödeme takibi",
          description:
            "Ödeme alınamadığında sistem tahsilatı yeniden dener ve müşteriye kart güncelleme bağlantısı gönderir; sorunlu ödemeler tek ekrandan izlenir.",
        },
        {
          id: "bev-rely-3",
          icon: "globe",
          title: "Kendi alan adınızda abonelik sitesi",
          description:
            "Abonelik sayfaları logonuz, renkleriniz ve yazı tipinizle kendi alan adınızda yayınlanır.",
        },
      ],
    },
    faq: {
      title: "Sıkça Sorulan Sorular",
      items: [
        {
          id: "bev-faq-1",
          question: "Deneme paketi sunabilir miyim?",
          answer:
            "Evet. Tek seferlik satış plan tipiyle deneme paketi sunabilir, abonelik seçeneklerini aynı ürün altında gösterebilirsiniz.",
        },
        {
          id: "bev-faq-2",
          question: "Farklı tat seçenekleri sunulabilir mi?",
          answer:
            "Evet. Planları ürün varyantlarıyla sınırlandırabilir ya da farklı tat kombinasyonlarını ayrı paketler olarak sunabilirsiniz.",
        },
        {
          id: "bev-faq-3",
          question: "Müşteri aboneliğine ara verebilir mi?",
          answer:
            "Evet. Abonelik iptal edilmek yerine duraklatılabilir; duraklatılan abonelikte ödeme alınmaz ve gönderim yapılmaz. Duraklatma ve iptal koşullarını markanızın politikasına göre belirlersiniz.",
        },
        {
          id: "bev-faq-4",
          question: "Kurulum ne kadar sürer?",
          answer:
            marketingSetupDurationPhrase,
        },
      ],
    },
  },
  protein: {
    key: "protein",
    href: routes.subscriptions.protein,
    meta: {
      title: "Sağlıklı protein tozu abonelikleri — RELY Subs",
      description:
        "Protein tozu ve spor besini markaları için abonelik altyapısı: kullanım süresine uygun planlar, paketler ve otomatik tahsilat.",
    },
    hero: {
      eyebrow: "Sektör · Protein & spor besinleri",
      title: "Protein ve spor besinlerinde abonelik",
      titleEmphasis: "abonelik",
      subtitle:
        "Protein tozu, kreatin ve protein bar gibi düzenli kullanılan ürünleri abonelikle sunun; müşteriniz programını aksatmasın.",
      primaryCta,
      secondaryCta,
    },
    whyUsed: {
      problemLabel: "Neden abonelik?",
      problem:
        "Protein tozu ve spor besinleri düzenli kullanılır. Kutu bittiğinde sipariş vermeyi geciktiren müşteri ya kullanıma ara verir ya da o an indirimde olan başka bir markaya geçer.",
      solutionLabel: "Neden mantıklı?",
      solution:
        "Abonelikte ürün kullanım süresine göre otomatik yenilenir. Abonelere özel indirimlerle müşterinin markanızda kalmasını kolaylaştırırsınız.",
    },
    advantages: {
      intro: {
        eyebrow: "Avantajlar",
        title: "Spor besinlerinde aboneliğin avantajları",
        titleEmphasis: "avantajları",
        description:
          "Düzenli kullanılan ve kullanım süresi belli ürünlerde abonelik kolayca kurgulanır.",
      },
      items: [
        {
          id: "protein-adv-1",
          icon: "layers",
          title: "Antrenman paketleri",
          description:
            "Protein tozu, kreatin ve shaker gibi birlikte alınan ürünleri tek pakette sunun.",
        },
        {
          id: "protein-adv-2",
          icon: "workflow",
          title: "Kutu boyutuna göre sıklık",
          description:
            "Farklı gramaj seçeneklerini varyant olarak tanımlayıp her biri için uygun yenileme aralığını belirleyin.",
        },
        {
          id: "protein-adv-3",
          icon: "gauge",
          title: "Sadakati ödüllendirin",
          description:
            "Dinamik planlarla uzun süreli abonelere ilerleyen dönemlerde farklı indirim oranı uygulayın.",
        },
      ],
    },
    whyRely: {
      intro: {
        eyebrow: "Neden RELY",
        title: "Spor besinleri için RELY",
        titleEmphasis: "için RELY",
        description:
          "Tahsilat, duraklatma ve abonelik sitesi tek altyapıda.",
      },
      items: [
        {
          id: "protein-rely-1",
          icon: "shield",
          title: "Başarısız ödeme takibi",
          description:
            "Ödeme alınamadığında sistem tahsilatı yeniden dener ve müşteriye kart güncelleme bağlantısı gönderir; sorunlu ödemeler tek ekrandan izlenir.",
        },
        {
          id: "protein-rely-2",
          icon: "workflow",
          title: "Duraklatma seçeneği",
          description:
            "Sakatlık veya ara dönemlerde abonelik iptal edilmek yerine duraklatılabilir; bu sürede ödeme alınmaz.",
        },
        {
          id: "protein-rely-3",
          icon: "globe",
          title: "Kendi alan adınızda abonelik sitesi",
          description:
            "Abonelik sayfaları logonuz, renkleriniz ve yazı tipinizle kendi alan adınızda yayınlanır.",
        },
      ],
    },
    faq: {
      title: "Sıkça Sorulan Sorular",
      items: [
        {
          id: "protein-faq-1",
          question: "Farklı aroma ve gramaj seçenekleri sunulabilir mi?",
          answer:
            "Evet. Bir ürüne birden fazla plan tanımlayabilir ve planları belirli varyantlarla sınırlandırabilirsiniz.",
        },
        {
          id: "protein-faq-2",
          question: "Birden fazla ürünü paket olarak sunabilir miyim?",
          answer:
            "Evet. Paketlerle birlikte alınan ürünleri adetleriyle birlikte tek abonelik teklifinde birleştirebilirsiniz.",
        },
        {
          id: "protein-faq-3",
          question: "Müşteri aboneliğine ara verebilir mi?",
          answer:
            "Evet. Abonelik iptal edilmek yerine duraklatılabilir; duraklatılan abonelikte ödeme alınmaz ve gönderim yapılmaz. Duraklatma ve iptal koşullarını markanızın politikasına göre belirlersiniz.",
        },
        {
          id: "protein-faq-4",
          question: "Kurulum ne kadar sürer?",
          answer:
            marketingSetupDurationPhrase,
        },
      ],
    },
  },
};
