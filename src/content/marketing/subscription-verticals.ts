/**
 * Sektör (abonelik dikeyi) sayfaları — /sektorler/*.
 * Her dikey: neden abonelik, avantajlar, neden RELY, SSS.
 */

import { routes } from "@/config/routes";
import {
  marketingEcommerceIntegrationsSummary,
  marketingSetupDurationPhrase,
} from "@/config/marketing/copy";
import {
  verticalAssetsByKey,
  type SubscriptionVerticalKey,
  type VerticalAssets,
} from "@/config/marketing/vertical-assets";
import { additionalSubscriptionVerticalsContent } from "@/content/marketing/subscription-verticals-additional";
import type { HomeFeatureIcon } from "@/content/marketing/home";
import type { SolutionContent } from "@/content/marketing/solutions";

export type { SubscriptionVerticalKey } from "@/config/marketing/vertical-assets";

export type SubscriptionVerticalSlug =
  | "coffee"
  | "beauty"
  | "supplements"
  | "pet-food"
  | "meal-kits"
  | "wellness"
  | "abonelik-kutulari"
  | "saglikli-atistirmaliklar"
  | "market-ihtiyaclari"
  | "ozel-tuketim-urunleri"
  | "ev-tuketim-urunleri"
  | "saglikli-icecekler"
  | "saglikli-protein";

export const subscriptionVerticalSlugToKey: Record<
  SubscriptionVerticalSlug,
  SubscriptionVerticalKey
> = {
  coffee: "coffee",
  beauty: "beauty",
  supplements: "supplements",
  "pet-food": "petFood",
  "meal-kits": "mealKits",
  wellness: "wellness",
  "abonelik-kutulari": "subscriptionBoxes",
  "saglikli-atistirmaliklar": "healthySnacks",
  "market-ihtiyaclari": "grocery",
  "ozel-tuketim-urunleri": "specialtyPantry",
  "ev-tuketim-urunleri": "householdEssentials",
  "saglikli-icecekler": "functionalBeverages",
  "saglikli-protein": "protein",
};

export type VerticalFaqItem = {
  id: string;
  question: string;
  answer: string;
};

type VerticalIntro = {
  eyebrow: string;
  title: string;
  titleEmphasis: string;
  description: string;
};

type VerticalFeature = {
  id: string;
  icon: HomeFeatureIcon;
  title: string;
  description: string;
};

export type SubscriptionVerticalContent = {
  key: SubscriptionVerticalKey;
  href: string;
  meta: { title: string; description: string };
  visuals: VerticalAssets;
  hero: SolutionContent["hero"];
  whyUsed: SolutionContent["outcome"];
  advantages: { intro: VerticalIntro; items: VerticalFeature[] };
  whyRely: { intro: VerticalIntro; items: VerticalFeature[] };
  faq: { title: string; items: VerticalFaqItem[] };
};

const primaryCta = { label: "Demo Talep Et", href: routes.contact };
const secondaryCta = { label: "Ürünü inceleyin", href: routes.product };

export const subscriptionVerticalsContent: Record<
  SubscriptionVerticalKey,
  Omit<SubscriptionVerticalContent, "visuals">
> = {
  coffee: {
    key: "coffee",
    href: routes.subscriptions.coffee,
    meta: {
      title: "Kahve abonelikleri — RELY Subs",
      description:
        "Kahve markaları için abonelik altyapısı: çekirdek ve öğütme seçeneklerine göre planlar, esnek teslimat sıklığı ve kayıtlı kartla otomatik tahsilat.",
    },
    hero: {
      eyebrow: "Sektör · Kahve",
      title: "Kahve markaları için abonelik altyapısı",
      titleEmphasis: "abonelik altyapısı",
      subtitle:
        "Müşterileriniz sevdiği kahveyi seçtiği sıklıkta düzenli olarak alsın; siz planları, tahsilatı ve siparişleri tek panelden yönetin.",
      primaryCta,
      secondaryCta,
    },
    whyUsed: {
      problemLabel: "Neden abonelik?",
      problem:
        "Kahve her gün tüketilen bir ürün. Tek seferlik satışta müşteri kahvesi bittiğinde yeniden sipariş vermeyi unutabilir ya da o an başka bir markayı deneyebilir.",
      solutionLabel: "Neden mantıklı?",
      solution:
        "Abonelikte kahve, müşterinin tüketimine göre belirlenen aralıklarla kendiliğinden yola çıkar. Siz de önümüzdeki haftalarda kaç paket göndereceğinizi önceden bilir, kavurma ve stok planınızı buna göre yaparsınız.",
    },
    advantages: {
      intro: {
        eyebrow: "Avantajlar",
        title: "Kahve aboneliğinin markanıza katkısı",
        titleEmphasis: "katkısı",
        description:
          "Kahvede aboneliği başarılı kılan üç şey var: doğru teslimat sıklığı, müşteriye uygun seçenekler ve planlı üretim.",
      },
      items: [
        {
          id: "coffee-adv-1",
          icon: "workflow",
          title: "Tüketime uygun teslimat sıklığı",
          description:
            "Haftalık, iki haftada bir ya da aylık planlar sunun. Müşteri tükettiği kadar kahve alır, elinde fazla paket birikmez.",
        },
        {
          id: "coffee-adv-2",
          icon: "layers",
          title: "Çekirdek, öğütme ve gramaj seçenekleri",
          description:
            "Mağazanızdaki ürün varyantlarını abonelik planlarına bağlayın; çekirdek, filtre veya espresso öğütme tercihleri aynı ürün altında sunulsun.",
        },
        {
          id: "coffee-adv-3",
          icon: "gauge",
          title: "Planlı kavurma ve stok",
          description:
            "Aktif abonelikler ve sonraki gönderim tarihleri, hangi hafta ne kadar kahve hazırlamanız gerektiğini önceden gösterir.",
        },
      ],
    },
    whyRely: {
      intro: {
        eyebrow: "Neden RELY",
        title: "Kahve aboneliğini RELY ile yönetin",
        titleEmphasis: "RELY ile",
        description:
          "Mevcut mağazanızı değiştirmeden abonelik satışı yapın; tahsilat kendi sanal POS hesabınız üzerinden ilerler.",
      },
      items: [
        {
          id: "coffee-rely-1",
          icon: "shield",
          title: "Başarısız ödeme takibi",
          description:
            "Ödeme alınamadığında sistem tahsilatı yeniden dener ve müşteriye kart güncelleme bağlantısı gönderir; sorunlu ödemeler tek ekrandan izlenir.",
        },
        {
          id: "coffee-rely-2",
          icon: "globe",
          title: "Kendi alan adınızda abonelik sitesi",
          description:
            "Abonelik sayfaları logonuz, renkleriniz ve yazı tipinizle kendi alan adınızda yayınlanır.",
        },
        {
          id: "coffee-rely-3",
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
          id: "coffee-faq-1",
          question: "Müşteri aboneliğine ara verebilir mi?",
          answer:
            "Evet. Abonelik iptal edilmek yerine duraklatılabilir; duraklatılan abonelikte ödeme alınmaz ve gönderim yapılmaz. Duraklatma ve iptal koşullarını markanızın politikasına göre belirlersiniz.",
        },
        {
          id: "coffee-faq-2",
          question: "Farklı çekirdek ve öğütme seçenekleri sunulabilir mi?",
          answer:
            "Evet. Bir ürüne birden fazla plan tanımlanabilir ve her plan belirli varyantlarla sınırlandırılabilir. Böylece örneğin çekirdek ve filtre öğütme seçeneklerini ayrı ayrı aboneliğe açabilirsiniz.",
        },
        {
          id: "coffee-faq-3",
          question: "İlk siparişe özel indirim verebilir miyim?",
          answer:
            "Evet. Hediye çeklerinde “sadece ilk sipariş” ve “sadece abonelik” kurallarını kullanarak yeni abonelere özel indirim tanımlayabilir, kullanım limiti ve geçerlilik tarihi belirleyebilirsiniz.",
        },
        {
          id: "coffee-faq-4",
          question: "Kurulum ne kadar sürer?",
          answer:
            marketingSetupDurationPhrase,
        },
      ],
    },
  },
  beauty: {
    key: "beauty",
    href: routes.subscriptions.beauty,
    meta: {
      title: "Güzellik & cilt bakımı abonelikleri — RELY Subs",
      description:
        "Güzellik ve cilt bakımı markaları için abonelik altyapısı: rutin ürünlerde düzenli teslimat, abonelik kutuları ve ilk siparişe özel kampanyalar.",
    },
    hero: {
      eyebrow: "Sektör · Güzellik & cilt bakımı",
      title: "Cilt bakımı rutinini aboneliğe taşıyın",
      titleEmphasis: "aboneliğe taşıyın",
      subtitle:
        "Düzenli kullanılan bakım ürünlerinde ve aylık güzellik kutularında planları, tahsilatı ve siparişleri tek panelden yönetin.",
      primaryCta,
      secondaryCta,
    },
    whyUsed: {
      problemLabel: "Neden abonelik?",
      problem:
        "Cilt bakımı ürünleri düzenli kullanıldığında anlam kazanır. Ürün bittiğinde yeniden sipariş vermeyen müşteri rutini bırakabilir ya da başka bir markaya geçebilir.",
      solutionLabel: "Neden mantıklı?",
      solution:
        "Abonelik, ürünü müşterinin kullanım süresine göre yeniden gönderir. Aylık kutular ise yeni ürünlerinizi abonelere tanıtmak için düzenli bir kanal sunar.",
    },
    advantages: {
      intro: {
        eyebrow: "Avantajlar",
        title: "Güzellik markalarında aboneliğin avantajları",
        titleEmphasis: "avantajları",
        description:
          "Rutin ürünler, kutu konsepti ve kampanyalar bu kategoride aboneliği güçlendirir.",
      },
      items: [
        {
          id: "beauty-adv-1",
          icon: "sparkles",
          title: "Farklı seviyelerde kutular",
          description:
            "Temel ve premium kutuları ayrı paketler olarak tanımlayın; her biri için farklı sıklık ve indirim belirleyin.",
        },
        {
          id: "beauty-adv-2",
          icon: "layers",
          title: "Rutin setleri",
          description:
            "Temizleyici, serum ve nemlendirici gibi birlikte kullanılan ürünleri adetleriyle birlikte tek pakette sunun.",
        },
        {
          id: "beauty-adv-3",
          icon: "gauge",
          title: "Kullanım süresine uygun sıklık",
          description:
            "30, 60 veya 90 günlük planlarla ürün bitmek üzereyken yenisi yola çıksın.",
        },
      ],
    },
    whyRely: {
      intro: {
        eyebrow: "Neden RELY",
        title: "Güzellik aboneliği için RELY",
        titleEmphasis: "için RELY",
        description:
          "Kampanyalar, bildirimler ve ödeme takibi aynı altyapıda çalışır.",
      },
      items: [
        {
          id: "beauty-rely-1",
          icon: "workflow",
          title: "Açık duraklatma ve iptal kuralları",
          description:
            "Aboneliğe ara verme ve iptal koşullarını markanızın politikasına göre belirleyin; net kurallar müşteriye güven verir.",
        },
        {
          id: "beauty-rely-2",
          icon: "globe",
          title: "Kendi alan adınızda abonelik sitesi",
          description:
            "Abonelik sayfaları logonuz, renkleriniz ve yazı tipinizle kendi alan adınızda yayınlanır.",
        },
        {
          id: "beauty-rely-3",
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
          id: "beauty-faq-1",
          question: "Müşteri farklı ürün seçenekleri arasından seçim yapabilir mi?",
          answer:
            "Evet. Planlar ürün varyantlarıyla sınırlandırılabilir; müşteri aboneliği başlatırken sunduğunuz seçeneklerden birini seçer.",
        },
        {
          id: "beauty-faq-2",
          question: "İptal ve duraklatma nasıl yönetilir?",
          answer:
            "Abonelikler panelden duraklatılabilir veya iptal edilebilir. Duraklatılan abonelikte ödeme alınmaz ve gönderim yapılmaz; iptal durumunda müşteriye otomatik bildirim gönderilebilir.",
        },
        {
          id: "beauty-faq-3",
          question: "Mevcut e-ticaret mağazamla çalışır mı?",
          answer:
            `${marketingEcommerceIntegrationsSummary} Abonelik siparişleri mağaza panelinize iletilir.`,
        },
        {
          id: "beauty-faq-4",
          question: "Kampanya ve iş birliği kodları kullanılabilir mi?",
          answer:
            "Evet. Hediye çekleriyle sabit tutarlı veya yüzdesel indirim kodları oluşturabilir, her kod için kullanım limiti ve geçerlilik tarihi belirleyebilirsiniz.",
        },
      ],
    },
  },
  supplements: {
    key: "supplements",
    href: routes.subscriptions.supplements,
    meta: {
      title: "Takviye & vitamin abonelikleri — RELY Subs",
      description:
        "Vitamin ve takviye markaları için abonelik altyapısı: kullanım süresine uygun planlar, ön ödemeli seçenekler ve otomatik yenileme.",
    },
    hero: {
      eyebrow: "Sektör · Takviye & vitamin",
      title: "Takviyede düzenli kullanımı aboneliğe bağlayın",
      titleEmphasis: "aboneliğe bağlayın",
      subtitle:
        "Müşterileriniz ürün bitmeden yenisini alsın; siz yenilemeleri, tahsilatı ve siparişleri tek akışta yönetin.",
      primaryCta,
      secondaryCta,
    },
    whyUsed: {
      problemLabel: "Neden abonelik?",
      problem:
        "Takviyeler düzenli kullanım için tasarlanır. Kutu bittiğinde yeniden sipariş vermeyi unutan müşteri kullanıma ara verir.",
      solutionLabel: "Neden mantıklı?",
      solution:
        "Abonelikte yenileme ürünün kullanım süresine göre planlanır ve ödeme otomatik alınır. Müşteri kullanıma ara vermez, siz de gelecek dönemin siparişlerini önceden görürsünüz.",
    },
    advantages: {
      intro: {
        eyebrow: "Avantajlar",
        title: "Takviye markalarında aboneliğin avantajları",
        titleEmphasis: "avantajları",
        description:
          "Kullanım süresi belli ürünlerde abonelik kurgusu net ve planlanabilir olur.",
      },
      items: [
        {
          id: "supp-adv-1",
          icon: "gauge",
          title: "Yenileme öncesi hatırlatma",
          description:
            "Ödeme tarihinden önce müşteriye otomatik hatırlatma gider; yenileme sürpriz olmaz.",
        },
        {
          id: "supp-adv-2",
          icon: "layers",
          title: "Birlikte kullanılan ürünler",
          description:
            "Birlikte tercih edilen ürünleri tek pakette sunarak müşterinin ihtiyacını tek abonelikle karşılayın.",
        },
        {
          id: "supp-adv-3",
          icon: "workflow",
          title: "Ön ödemeli planlar",
          description:
            "Üç veya altı aylık ödemeyi peşin alıp ürünü her ay gönderin; müşteri indirimden, siz öngörülebilir nakitten yararlanırsınız.",
        },
      ],
    },
    whyRely: {
      intro: {
        eyebrow: "Neden RELY",
        title: "Takviye aboneliği için RELY",
        titleEmphasis: "için RELY",
        description:
          "Düzenli tahsilat, açık bilgilendirme ve kolay yönetim aynı panelde.",
      },
      items: [
        {
          id: "supp-rely-1",
          icon: "shield",
          title: "Otomatik tahsilat",
          description:
            "Kayıtlı kart üzerinden her dönemde otomatik tahsilat; başarısız ödemelerde yeniden deneme ve kart güncelleme bağlantısı.",
        },
        {
          id: "supp-rely-2",
          icon: "globe",
          title: "Açık bilgilendirme",
          description:
            "Yenileme hatırlatması, ödeme ve iptal bildirimleri e-posta ve SMS ile otomatik gönderilir; şablonları markanızın diliyle düzenlersiniz.",
        },
        {
          id: "supp-rely-3",
          icon: "sparkles",
          title: "Abonelik geçmişi",
          description:
            "Her aboneliğin sonraki ödeme ve gönderim tarihi ile tüm hareketleri tek ekranda görünür; destek ekibiniz sorulara hızlı yanıt verir.",
        },
      ],
    },
    faq: {
      title: "Sıkça Sorulan Sorular",
      items: [
        {
          id: "supp-faq-1",
          question: "60 ve 90 günlük planlar oluşturabilir miyim?",
          answer:
            "Evet. Sıklık gün, hafta, ay veya yıl bazında tanımlanır; 60 ya da 90 günlük planları ürünün kullanım süresine göre kurabilirsiniz.",
        },
        {
          id: "supp-faq-2",
          question: "Abonelik belirli bir süre sonra kendiliğinden bitebilir mi?",
          answer:
            "Evet. Plana dönem sınırı ekleyebilirsiniz; örneğin üç dönemlik bir kullanım programı tamamlandığında abonelik otomatik olarak sona erer.",
        },
        {
          id: "supp-faq-3",
          question: "Birden fazla ürün tek abonelikte sunulabilir mi?",
          answer:
            "Evet. Paketlerle birden fazla ürünü adetleriyle birlikte tek teklif altında aboneliğe açabilirsiniz.",
        },
        {
          id: "supp-faq-4",
          question: "Ödeme alınamazsa ne olur?",
          answer:
            "Sistem ödemeyi yeniden dener ve müşteriye kart güncelleme bağlantısı içeren bir bildirim gönderir. Böylece abonelik, kart sorunu yüzünden sessizce sona ermez.",
        },
      ],
    },
  },
  petFood: {
    key: "petFood",
    href: routes.subscriptions.petFood,
    meta: {
      title: "Pet maması & bakım abonelikleri — RELY Subs",
      description:
        "Mama ve evcil hayvan ürünleri için abonelik altyapısı: düzenli mama teslimatı, paket seçenekleri ve otomatik tahsilat.",
    },
    hero: {
      eyebrow: "Sektör · Pet maması & bakım",
      title: "Evcil hayvan ürünlerinde düzenli teslimat",
      titleEmphasis: "düzenli teslimat",
      subtitle:
        "Mama, ödül maması ve kum gibi sürekli ihtiyaçları abonelikle düzenli gönderin; tahsilat ve sipariş akışı otomatik ilerlesin.",
      primaryCta,
      secondaryCta,
    },
    whyUsed: {
      problemLabel: "Neden abonelik?",
      problem:
        "Evcil hayvan sahipleri mamanın bitmesini istemez ama stoğu takip etmek de zahmetlidir. Son dakika siparişlerinde müşteri en hızlı teslim eden satıcıya yönelebilir.",
      solutionLabel: "Neden mantıklı?",
      solution:
        "Abonelikte mama, tüketime göre belirlenen aralıklarla gönderilir. Müşteri sipariş vermeyi düşünmez; siz de ağır ve hacimli ürünlerin sevkiyatını önceden planlarsınız.",
    },
    advantages: {
      intro: {
        eyebrow: "Avantajlar",
        title: "Pet markalarında aboneliğin avantajları",
        titleEmphasis: "avantajları",
        description:
          "Sürekli tüketilen ve hacimli ürünlerde düzenli teslimat hem müşteriye hem operasyona kolaylık sağlar.",
      },
      items: [
        {
          id: "pet-adv-1",
          icon: "workflow",
          title: "Ürüne göre sıklık",
          description:
            "Ambalaj büyüklüğüne ve tüketime göre iki haftalık, aylık veya daha uzun aralıklı planlar tanımlayın.",
        },
        {
          id: "pet-adv-2",
          icon: "layers",
          title: "Mama, ödül ve kum bir arada",
          description:
            "Birlikte alınan ürünleri tek pakette sunun; müşteri tek abonelikle tüm ihtiyacını karşılasın.",
        },
        {
          id: "pet-adv-3",
          icon: "gauge",
          title: "Planlı sevkiyat",
          description:
            "Sonraki gönderim tarihleri önceden görünür; depo ve kargo planını haftalık hacme göre yaparsınız.",
        },
      ],
    },
    whyRely: {
      intro: {
        eyebrow: "Neden RELY",
        title: "Pet aboneliği için RELY",
        titleEmphasis: "için RELY",
        description:
          "Sık tekrarlanan siparişlerde tahsilatın ve sipariş akışının sorunsuz çalışması gerekir.",
      },
      items: [
        {
          id: "pet-rely-1",
          icon: "shield",
          title: "Başarısız ödeme takibi",
          description:
            "Ödeme alınamadığında sistem tahsilatı yeniden dener ve müşteriye kart güncelleme bağlantısı gönderir; sorunlu ödemeler tek ekrandan izlenir.",
        },
        {
          id: "pet-rely-2",
          icon: "globe",
          title: "Adres güncellemesi",
          description:
            "Teslimat adresi değişiklikleri bir sonraki siparişe otomatik olarak uygulanır.",
        },
        {
          id: "pet-rely-3",
          icon: "workflow",
          title: "Duraklatma seçeneği",
          description:
            "Müşteri bir süre mama almayacaksa abonelik iptal yerine duraklatılabilir; bu sürede ödeme alınmaz, gönderim yapılmaz.",
        },
      ],
    },
    faq: {
      title: "Sıkça Sorulan Sorular",
      items: [
        {
          id: "pet-faq-1",
          question: "Kedi ve köpek ürünleri için ayrı planlar olabilir mi?",
          answer:
            "Evet. Her ürün için ayrı planlar tanımlayabilir, planları ambalaj büyüklüğü gibi belirli varyantlarla sınırlandırabilirsiniz.",
        },
        {
          id: "pet-faq-2",
          question: "Müşteri aboneliğine ara verebilir mi?",
          answer:
            "Evet. Abonelik iptal edilmek yerine duraklatılabilir; duraklatılan abonelikte ödeme alınmaz ve gönderim yapılmaz. Duraklatma ve iptal koşullarını markanızın politikasına göre belirlersiniz.",
        },
        {
          id: "pet-faq-3",
          question: "Teslimat adresi değişirse ne olur?",
          answer:
            "Adres güncellemesi bir sonraki siparişe uygulanır; abonelik aynı plan ve sıklıkla devam eder.",
        },
        {
          id: "pet-faq-4",
          question: "Tek seferlik satışlarım etkilenir mi?",
          answer:
            "Hayır. Tek seferlik satışlarınız mağazanızda olduğu gibi devam eder; aynı ürünü ayrıca abonelik seçeneğiyle sunarsınız.",
        },
      ],
    },
  },
  mealKits: {
    key: "mealKits",
    href: routes.subscriptions.mealKits,
    meta: {
      title: "Yemek kiti ve gıda abonelikleri — RELY Subs",
      description:
        "Yemek kiti ve hazır gıda markaları için abonelik altyapısı: haftalık planlar, menü paketleri ve öngörülebilir sipariş hacmi.",
    },
    hero: {
      eyebrow: "Sektör · Yemek kiti",
      title: "Yemek kitlerinde haftalık abonelik",
      titleEmphasis: "haftalık abonelik",
      subtitle:
        "Haftalık kutularınızı abonelikle satın; gelecek haftanın sipariş hacmini önceden görerek üretim ve sevkiyatı planlayın.",
      primaryCta,
      secondaryCta,
    },
    whyUsed: {
      problemLabel: "Neden abonelik?",
      problem:
        "Taze ürünlerle çalışan yemek kiti markalarında düzensiz sipariş, malzeme planlamasını zorlaştırır ve fireyi artırır.",
      solutionLabel: "Neden mantıklı?",
      solution:
        "Haftalık veya iki haftalık abonelik, sipariş hacmini öngörülebilir kılar. Müşteri her hafta sipariş vermeyi düşünmez; siz de malzeme alımını aktif abone sayısına göre yaparsınız.",
    },
    advantages: {
      intro: {
        eyebrow: "Avantajlar",
        title: "Yemek kiti markalarında aboneliğin avantajları",
        titleEmphasis: "avantajları",
        description:
          "Taze ürünlerle çalışırken aboneliğin en büyük katkısı planlamadır.",
      },
      items: [
        {
          id: "meal-adv-1",
          icon: "gauge",
          title: "Öngörülebilir üretim",
          description:
            "Aktif abonelikler ve sonraki gönderim tarihleri, haftalık malzeme ihtiyacını önceden gösterir.",
        },
        {
          id: "meal-adv-2",
          icon: "workflow",
          title: "Kişi sayısına göre seçenek",
          description:
            "İki ve dört kişilik kutuları ürün varyantı olarak tanımlayıp her biri için ayrı plan sunun.",
        },
        {
          id: "meal-adv-3",
          icon: "layers",
          title: "Farklı menü paketleri",
          description:
            "Vejetaryen, aile veya pratik menüler gibi farklı kutuları ayrı paketler olarak aboneliğe açın.",
        },
      ],
    },
    whyRely: {
      intro: {
        eyebrow: "Neden RELY",
        title: "Yemek kiti için RELY",
        titleEmphasis: "için RELY",
        description:
          "Yoğun haftalık operasyonda tahsilat, bildirim ve sipariş akışı otomatik ilerler.",
      },
      items: [
        {
          id: "meal-rely-1",
          icon: "workflow",
          title: "Otomatik sipariş oluşturma",
          description:
            "Başarılı tahsilatta sipariş otomatik oluşur ve mağaza panelinize aktarılır; ekibiniz siparişleri tek tek girmez.",
        },
        {
          id: "meal-rely-2",
          icon: "shield",
          title: "Ödeme öncesi hatırlatma",
          description:
            "Yenileme tarihinden önce müşteriye otomatik bildirim gider; müşteri ödemeden önceden haberdar olur.",
        },
        {
          id: "meal-rely-3",
          icon: "globe",
          title: "Kendi sitenizde doğrudan satış",
          description:
            "Abonelik satışı kendi alan adınızdaki sitede yapılır; müşteri ilişkisi sizde kalır.",
        },
      ],
    },
    faq: {
      title: "Sıkça Sorulan Sorular",
      items: [
        {
          id: "meal-faq-1",
          question: "Haftalık menü değişikliklerini nasıl yönetirim?",
          answer:
            "Menüyü kutu ürününün içeriği olarak yönetebilir ya da farklı menüleri ayrı paketler olarak sunabilirsiniz. Size uygun kurguyu kurulum sırasında birlikte netleştiririz.",
        },
        {
          id: "meal-faq-2",
          question: "Müşteri aboneliğine ara verebilir mi?",
          answer:
            "Evet. Abonelik iptal edilmek yerine duraklatılabilir; duraklatılan abonelikte ödeme alınmaz ve gönderim yapılmaz. Duraklatma ve iptal koşullarını markanızın politikasına göre belirlersiniz.",
        },
        {
          id: "meal-faq-3",
          question: "İlk kutuya indirim verebilir miyim?",
          answer:
            "Evet. Hediye çeklerinde “sadece ilk sipariş” kuralıyla ilk kutuya özel indirim tanımlayabilirsiniz. Dinamik planlarla ilk dönemlerde farklı indirim oranı da uygulayabilirsiniz.",
        },
        {
          id: "meal-faq-4",
          question: "Kurulum ne kadar sürer?",
          answer:
            marketingSetupDurationPhrase,
        },
      ],
    },
  },
  wellness: {
    key: "wellness",
    href: routes.subscriptions.wellness,
    meta: {
      title: "Wellness abonelikleri — RELY Subs",
      description:
        "Wellness ve kişisel bakım markaları için abonelik altyapısı: rutin setleri, süreli programlar ve esnek planlar.",
    },
    hero: {
      eyebrow: "Sektör · Wellness",
      title: "Wellness ürünlerinde düzenli rutin",
      titleEmphasis: "düzenli rutin",
      subtitle:
        "Bitki çayından kişisel bakıma, düzenli kullanılan ürünleri abonelikle sunun; müşterinizin rutini kesintiye uğramasın.",
      primaryCta,
      secondaryCta,
    },
    whyUsed: {
      problemLabel: "Neden abonelik?",
      problem:
        "Wellness ürünleri çoğunlukla düzenli kullanım için alınır. Ürün bittiğinde yeniden sipariş vermeyen müşteri rutini bırakabilir.",
      solutionLabel: "Neden mantıklı?",
      solution:
        "Abonelik, ürünü kullanım süresine göre yeniden gönderir. Süreli planlarla müşteriye başı ve sonu belli bir program da sunabilirsiniz.",
    },
    advantages: {
      intro: {
        eyebrow: "Avantajlar",
        title: "Wellness markalarında aboneliğin avantajları",
        titleEmphasis: "avantajları",
        description:
          "Rutin setleri ve süreli programlar bu kategoride sık tercih edilir.",
      },
      items: [
        {
          id: "well-adv-1",
          icon: "sparkles",
          title: "Süreli programlar",
          description:
            "Dönem sınırı olan planlarla örneğin üç aylık bir program sunun; program tamamlandığında abonelik kendiliğinden sona ersin.",
        },
        {
          id: "well-adv-2",
          icon: "layers",
          title: "Rutin setleri",
          description:
            "Birlikte kullanılan ürünleri tek pakette birleştirin; müşteri tek abonelikle tüm rutinini alsın.",
        },
        {
          id: "well-adv-3",
          icon: "gauge",
          title: "Sadakati ödüllendiren indirimler",
          description:
            "Dinamik planlarla aboneliğin ilerleyen dönemlerinde farklı indirim oranları uygulayın.",
        },
      ],
    },
    whyRely: {
      intro: {
        eyebrow: "Neden RELY",
        title: "Wellness için RELY",
        titleEmphasis: "için RELY",
        description:
          "Doğrudan satış, otomatik tahsilat ve bildirimler tek altyapıda.",
      },
      items: [
        {
          id: "well-rely-1",
          icon: "globe",
          title: "Doğrudan müşteri ilişkisi",
          description:
            "Abonelik satışını kendi alan adınızdaki sitede yaparsınız; müşteri ilişkisi pazaryerine bağlı kalmaz.",
        },
        {
          id: "well-rely-2",
          icon: "shield",
          title: "Ödeme takibi ve duraklatma",
          description:
            "Başarısız ödemelerde otomatik yeniden deneme; müşteri ara vermek istediğinde iptal yerine duraklatma seçeneği.",
        },
        {
          id: "well-rely-3",
          icon: "workflow",
          title: "Otomatik bildirimler",
          description:
            "Yenileme hatırlatması, ödeme ve iptal bildirimleri e-posta ve SMS ile otomatik gönderilir.",
        },
      ],
    },
    faq: {
      title: "Sıkça Sorulan Sorular",
      items: [
        {
          id: "well-faq-1",
          question: "Farklı programları aynı anda sunabilir miyim?",
          answer:
            "Evet. Her ürün için birden fazla plan ve farklı paketler tanımlayabilirsiniz; müşteri aboneliği başlatırken seçimini yapar.",
        },
        {
          id: "well-faq-2",
          question: "Program bitince abonelik kendiliğinden sona erer mi?",
          answer:
            "Plana dönem sınırı eklerseniz, belirlenen dönem sayısı tamamlandığında abonelik otomatik olarak sona erer. Sınır koymazsanız abonelik iptal edilene kadar devam eder.",
        },
        {
          id: "well-faq-3",
          question: "E-ticaret altyapımla çalışır mı?",
          answer:
            marketingEcommerceIntegrationsSummary,
        },
        {
          id: "well-faq-4",
          question: "Şirketlere yönelik toplu abonelik mümkün mü?",
          answer:
            "Bu tür özel ihtiyaçlar için satış ekibimizle görüşebilirsiniz; kapsamı ve uygulanabilirliği birlikte değerlendiririz.",
        },
      ],
    },
  },
  ...additionalSubscriptionVerticalsContent,
};

export function getSubscriptionVerticalBySlug(
  slug: SubscriptionVerticalSlug,
): SubscriptionVerticalContent {
  const key = subscriptionVerticalSlugToKey[slug];
  return {
    ...subscriptionVerticalsContent[key],
    visuals: verticalAssetsByKey[key],
  };
}
