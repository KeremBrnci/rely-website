/**
 * E-ticaret abonelik sistemi SEO sayfası (TR) — /e-ticaret-abonelik-sistemi.
 * İçerik kaynağı: https://relysubs.com/e-ticaret-abonelik-sistemi
 * Ödeme/platform detayları docs/rely-product-reference.md ile hizalanır.
 */

import { routes } from "@/config/routes";
import {
  marketingCardStorageComplianceAnswer,
  marketingCardStorageFaqAnswer,
  marketingCustomIntegrationPhrase,
  marketingEcommerceIntegrationsSummary,
  marketingEcommercePlatformIntegrationsPhrase,
  marketingPaymentIntegrationShortPhrase,
  marketingPaymentIntegrationsPhrase,
  marketingSetupDurationPhrase,
} from "@/config/marketing/copy";

export type EcommerceSubscriptionStat = {
  id: string;
  value: string;
  label: string;
};

export type EcommerceSubscriptionSection = {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
};

export type EcommerceSubscriptionSector = {
  id: string;
  title: string;
  description: string;
};

export type EcommerceSubscriptionComparisonColumn = {
  id: "psp" | "builtIn" | "platform";
  label: string;
};

export type EcommerceSubscriptionComparisonRow = {
  id: string;
  criterion: string;
  values: Record<EcommerceSubscriptionComparisonColumn["id"], string>;
};

export type EcommerceSubscriptionFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const ecommerceSubscriptionMeta = {
  title: "E-ticaret Abonelik Sistemi ve Abonelikli Satış",
  description:
    "Ürün abonelik sistemi nasıl çalışır, abonelikli satış nasıl kurulur? Tekrarlı ödeme, entegrasyon seçenekleri ve ödeme kuruluşu ile abonelik platformu arasındaki farklar.",
} as const;

const contactCta = { label: "Hemen teklif alın", href: routes.contact };

export const ecommerceSubscriptionPage = {
  breadcrumb: "E-ticaret rehberi",

  hero: {
    eyebrow: "E-ticaret abonelik sistemi",
    title: "E-ticaret abonelik sistemi ile tekrar eden gelir modeli kurun",
    titleEmphasis: "tekrar eden gelir modeli",
    subtitle:
      "Ürün abonelik sistemi ile müşterileriniz seçtikleri sıklıkta otomatik sipariş verir; siz tahsilatı, siparişleri ve abone operasyonunu mevcut mağazanızı değiştirmeden tek panelden yönetirsiniz.",
    primaryCta: contactCta,
    secondaryCta: { label: "Ürünü inceleyin", href: routes.product },
    stats: [
      { id: "platforms", value: "Shopify · İkas", label: "Hazır mağaza entegrasyonu" },
      { id: "api", value: "API", label: "Diğer altyapılar için özel entegrasyon" },
      { id: "token", value: "Token", label: "Kart verisi ödeme kuruluşunuzda kalır" },
      { id: "panel", value: "Tek panel", label: "Plan, tahsilat, sipariş ve abone yönetimi" },
    ] satisfies EcommerceSubscriptionStat[],
  },

  sections: [
    {
      id: "dynamics",
      number: "01",
      title: "Abonelikli satış ve tekrarlı ödeme nasıl birlikte çalışır?",
      paragraphs: [
        "Abonelikli satışta müşteri bir ürünü bir kez satın almak yerine belirli bir sıklıkta (haftalık, aylık veya yıllık) düzenli teslim almayı seçer. Bu modelin teknik temelini tekrarlı ödeme oluşturur: müşteri kartını ilk siparişte bir kez girer, sonraki dönemlerde tahsilat otomatik yapılır.",
        `Tahsilatın tek başına yeterli olmadığı nokta operasyondur: hangi abonenin ne zaman yenileneceği, başarısız ödemelerin nasıl takip edileceği ve her yenilemede siparişin mağazaya nasıl düşeceği yönetilmelidir. RELY Subs, ${marketingPaymentIntegrationShortPhrase} üzerinden tahsilatı tetikler; plan, yenileme ve sipariş akışını ise kendi panelinde yönetir.`,
      ],
    },
    {
      id: "how-it-works",
      number: "02",
      title: "Ürün abonelik sistemi nasıl çalışır?",
      paragraphs: [
        `RELY Subs, mevcut e-ticaret altyapınıza API üzerinden bağlanır. ${marketingEcommerceIntegrationsSummary} Akış şu adımlardan oluşur:`,
      ],
      bullets: [
        "Subdomain entegrasyonu: Abonelik süreçleri ve müşteri paneli abonelik.markaniz.com gibi size ait bir subdomain üzerinden çalışır; ana sitenizin performansı etkilenmez.",
        "Ürün senkronizasyonu: Mevcut mağazanızdaki ürünler panele çekilir; stok ve fiyat API üzerinden güncel kalır.",
        "Abonelik planları: Ürünlere özel planlar, indirimler ve periyotlar (30, 60, 90 gün vb.) tanımlanır.",
        "Tekrarlı tahsilat: Yenileme zamanı geldiğinde RELY, ödeme kuruluşunuzdaki kart token'ı üzerinden tahsilatı başlatır; kart bilgileri RELY'de tutulmaz.",
        "Sipariş aktarımı: Başarılı tahsilat sonrası oluşan sipariş e-ticaret platformunuza iletilir; kargo ve paketleme mevcut akışınızla devam eder.",
      ],
      paragraphsAfterBullets: [
        "RELY Subs bir mağaza eklentisi değil; ürün verisini altyapınızdan çeken ve abonelik sürecini kendi panelinde yöneten bağımsız bir abonelik platformudur.",
      ],
    },
    {
      id: "platforms",
      number: "03",
      title: "Hangi e-ticaret altyapılarıyla çalışır?",
      paragraphs: [
        `${marketingEcommercePlatformIntegrationsPhrase} mağazaları hazır entegrasyonla bağlanır: ürünler içe aktarılır, abonelik siparişleri mağazaya geri iletilir. ${marketingCustomIntegrationPhrase} Entegrasyon kapsamı, kullandığınız altyapıya göre görüşmede netleştirilir.`,
        "Hangi altyapıyı kullanırsanız kullanın ödeme kuruluşunuz değişmez; kart saklama ve tekrarlı ödeme destekleyen mevcut sanal POS'unuzla çalışmaya devam edersiniz.",
      ],
      links: [
        { label: "Shopify abonelik sistemi", href: routes.shopifySubscription },
        { label: "Entegrasyonlar", href: routes.features.integrations },
        { label: "Abonelik platformu: ürün özellikleri", href: routes.product },
      ],
    },
    {
      id: "sectors",
      number: "04",
      title: "Hangi sektörler için uygundur?",
      paragraphs: [
        "Abonelik modeli her geçen gün yeni sektörlere yayılıyor. Bazı kategorilerde ise vazgeçilmez bir kanal haline geldi:",
      ],
    },
    {
      id: "advantages",
      number: "05",
      title: "Abonelik modelinin Türkiye'deki avantajları",
      paragraphs: [
        "Reklam maliyetlerinin (müşteri edinme maliyeti) arttığı bu dönemde abonelik modeli markalara somut avantajlar sağlar:",
      ],
      bullets: [
        "Nakit akışı stabilitesi: Her ay ne kadar ciro elde edeceğinizi bilmek finansal planlamayı kolaylaştırır.",
        "Stok yönetimi: Gelecek aylardaki gönderim hacmini öngörerek depo maliyetlerini optimize edersiniz.",
        "Kampanya bağımlılığının azalması: Sürekli indirim kovalamak yerine sadık bir kitleden düzenli gelir elde edersiniz.",
        "Müşteri bağlılığı: Abonelik sistemine dahil olan müşteri, rakiplere karşı daha korunaklı bir ilişki kurar.",
      ],
      paragraphsAfterBullets: [
        "Markanız için abonelik modelinin uygunluğunu öğrenmek ve size özel bir strateji geliştirmek için bizimle iletişime geçebilirsiniz.",
      ],
    },
    {
      id: "pricing-models",
      number: "06",
      title: "Fiyatlandırma modelleri nelerdir?",
      paragraphs: [
        "Bir e-ticaret abonelik sistemi kullanırken genellikle üç farklı fiyatlandırma yapısıyla karşılaşırsınız:",
        "Sabit aylık ücret: Platform kullanımı için ödenen sabit bedel.",
        "Komisyon bazlı (revenue share): Abonelik üzerinden yapılan başarılı tahsilatlardan belirli bir yüzde alınır.",
        "Hibrit model: Sabit platform ücreti ile komisyonun birleşimi. Karşılaştırma yaparken komisyonun yalnızca abonelik cirosuna mı yoksa tüm satışlara mı uygulandığını kontrol edin. Ödeme kuruluşunun işlem komisyonu bu ücretlerden ayrıdır.",
        "RELY Subs hibrit modelle çalışır: sabit platform ücreti ve yalnızca RELY üzerinden oluşan abonelik cirosuna uygulanan kademeli Başarı Payı. Tek seferlik siparişlerden pay alınmaz.",
      ],
      links: [
        { label: "Abonelik sistemi fiyatları", href: routes.pricingTr },
        { label: "Abonelikli satışın maliyet kalemleri", href: `${routes.blog}/abonelikli-satis-maliyeti` },
      ],
    },
    {
      id: "secure-payment",
      number: "07",
      title: "Güvenli tekrarlı ödeme sistemi nasıl kurulur?",
      paragraphs: [
        "Başarılı bir abonelik sistemi için en kritik parça tekrarlı ödeme altyapısıdır. Kart verileri sunucularda tutulmaz; ilk başarılı işlemden sonra ödeme kuruluşunda bir token oluşturulur.",
        `${marketingPaymentIntegrationsPhrase} Tekrarlı ödeme sistemi şu avantajları beraberinde getirir:`,
      ],
      bullets: [
        "Başarısız ödeme kurtarma: Bakiye yetersizliği veya süresi dolmuş kartta sistem yeniden dener ve müşteriye otomatik bilgi verir.",
        "Akıllı kart saklama: Müşteri bir kez kartını kaydettiğinde sonraki tüm dönemlerde ödemeler otomatik çekilir.",
        "Abonelik bazlı indirimler: Yalnızca tekrarlı ödemeyi kabul eden müşterilere özel kampanyalar kurgulayabilirsiniz.",
      ],
      links: [{ label: "Otomatik tahsilat ve tekrarlayan ödeme", href: routes.features.billing }],
    },
    {
      id: "architecture",
      number: "08",
      title: "Teknik altyapı: ayrı katman mı, platform içi modül mü?",
      paragraphs: [
        "Abonelik sistemini kurarken ilk karar, aboneliğin mağaza platformunun içinde mi yoksa ayrı bir katman olarak mı yönetileceğidir. Platform içi modüller kurulum kolaylığı sağlar; kapsamları ise kullanılan platformun sunduğu seçeneklerle sınırlıdır.",
        "Ayrı bir abonelik katmanında mağazanızın tasarımı ve sipariş akışı yerinde kalır; abonelik deneyimi kendi alan adınızdaki abonelik sitesinde çalışır. Platform değiştirmeniz gerekirse abonelik operasyonu ve ödeme kuruluşunuz aynı kalır.",
      ],
    },
  ] as (EcommerceSubscriptionSection & { paragraphsAfterBullets?: string[] })[],

  sectors: [
    {
      id: "coffee",
      title: "Kahve ve içecek",
      description:
        "Kahve markaları için abonelik; düzenli teslimat sıklığı, çekirdek/öğütme seçenekleri ve otomatik tahsilatla öngörülebilir sipariş hacmi sağlar.",
    },
    {
      id: "supplements",
      title: "Takviye ve sağlık ürünleri",
      description:
        "Vitamin ve protein tozları periyodik kullanım gerektirir. 30 günlük paketin tam zamanında kapıda olması rutin oluşturur; tekrar sipariş oranı yükselir.",
    },
    {
      id: "beauty",
      title: "Kozmetik ve kişisel bakım",
      description:
        "Cilt bakımı ve tıraş setleri abonelik için idealdir. Düzenli ürün gönderimi veya güzellik kutusu konseptiyle müşterinizin tek markası olabilirsiniz.",
    },
    {
      id: "pet",
      title: "Evcil hayvan ürünleri",
      description:
        "Mama ve kum gibi sürekli ihtiyaç duyulan ürünlerin aboneliği pet e-ticaret için vazgeçilmezdir; lojistik ve stok planlamasına net veri sağlar.",
    },
  ] satisfies EcommerceSubscriptionSector[],

  comparison: {
    eyebrow: "Karşılaştırma",
    title: "Ödeme kuruluşu, yerleşik modül ve bağımsız abonelik platformu",
    description:
      "Abonelikli satışa geçerken üç yaklaşım sık karşılaştırılır. Her biri farklı bir ihtiyaca yanıt verir; doğru seçim abonelik kanalının işletmenizdeki önemine ve operasyon yüküne bağlıdır.",
    columns: [
      { id: "psp", label: "Ödeme kuruluşu / sanal POS" },
      { id: "builtIn", label: "Yerleşik e-ticaret modülü" },
      { id: "platform", label: "Bağımsız abonelik platformu" },
    ] satisfies EcommerceSubscriptionComparisonColumn[],
    rows: [
      {
        id: "role",
        criterion: "Temel işlevi",
        values: {
          psp: "Kart bilgisini token olarak saklar ve tahsilatı gerçekleştirir.",
          builtIn: "Mağaza platformunun içinde abonelikli ürün satışı sunar.",
          platform: "Planları, yenilemeleri ve abone operasyonunu yönetir; tahsilatı ödeme kuruluşunuz yapar.",
        },
      },
      {
        id: "plans",
        criterion: "Abonelik planları",
        values: {
          psp: "Plan ve yenileme kurgusu genellikle markanın kendi yazılım geliştirmesine kalır.",
          builtIn: "Platformun sunduğu seçeneklerle sınırlıdır; kapsam platforma göre değişir.",
          platform: "Ürün bazında sıklık, indirim ve süre; standart, ön ödemeli ve dinamik plan tipleri.",
        },
      },
      {
        id: "failed",
        criterion: "Başarısız ödemeler",
        values: {
          psp: "Ödeme sonucunu bildirir; müşteri iletişimi ve takip süreci ayrıca kurgulanır.",
          builtIn: "Kapsam platforma göre değişir.",
          platform: "Yeniden deneme, kart güncelleme bağlantısı ve otomatik bildirimler.",
        },
      },
      {
        id: "operations",
        criterion: "Abone ve sipariş yönetimi",
        values: {
          psp: "Odak noktası ödeme işlemidir.",
          builtIn: "Mağaza paneli içinde, platformun sunduğu kapsamda.",
          platform: "Aktif, duraklatılmış ve iptal edilmiş abonelikler; abonelik olayları, sipariş ve ödeme geçmişi tek panelde.",
        },
      },
      {
        id: "dependency",
        criterion: "Platform bağımlılığı",
        values: {
          psp: "Mağaza platformundan bağımsızdır.",
          builtIn: "Kullanılan e-ticaret platformuna bağlıdır.",
          platform: "Mevcut mağazaya entegre olur; ödeme kuruluşunuzu korursunuz.",
        },
      },
      {
        id: "fit",
        criterion: "Kimler için uygun?",
        values: {
          psp: "Abonelik mantığını kendi yazılım ekibiyle geliştirecek markalar.",
          builtIn: "Abonelik ihtiyacı sınırlı olan ve tek platform içinde kalmak isteyen markalar.",
          platform: "Aboneliği ayrı bir gelir kanalı olarak büyütmek ve operasyonu tek panelden yönetmek isteyen markalar.",
        },
      },
    ] satisfies EcommerceSubscriptionComparisonRow[],
    note: "Karşılaştırma kategori düzeyindedir; belirli bir sağlayıcının veya platformun kapsamı farklı olabilir.",
    link: {
      label: "Tekrarlayan ödeme sistemi ile abonelik platformu arasındaki farklar",
      href: `${routes.blog}/tekrarlayan-odeme-ve-abonelik-platformu`,
    },
  },

  inlineCta: {
    title: "E-ticareti düzenli gelir modeline dönüştürün",
    description:
      "Abonelik modeli ile nakit akışınızı stabilize edin ve her ay sıfırdan satış yapma stresinden kurtulun.",
    cta: { label: "Hemen başlayın", href: routes.contact },
  },

  faq: {
    eyebrow: "Merak edilenler",
    title: "Sıkça sorulan sorular",
    items: [
      {
        id: "faq-what",
        question: "E-ticaret abonelik sistemi nedir?",
        answer:
          "E-ticaret abonelik sistemi, müşterilerin belirli aralıklarla otomatik olarak ürün veya hizmet almasını sağlayan, tekrarlı ödeme ve sipariş süreçlerini yöneten yazılım altyapısıdır. RELY Subs bu süreci mevcut mağazanızın üzerine ekler.",
      },
      {
        id: "faq-platforms",
        question: "Hangi e-ticaret altyapıları ile uyumlu?",
        answer: `${marketingEcommerceIntegrationsSummary} Kurulum sırasında ekibimiz altyapınıza göre adımları netleştirir.`,
      },
      {
        id: "faq-psp",
        question: "Abonelikli satış için ödeme kuruluşunun tekrarlı ödeme özelliği yeterli mi?",
        answer:
          "Ödeme kuruluşu kartı saklar ve tahsilatı yapar. Plan kurgusu, yenileme takvimi, başarısız ödeme takibi, abone yönetimi ve siparişlerin mağazaya aktarılması ise ayrıca yönetilmelidir. Bu işleri kendi yazılım ekibinizle geliştirebilir ya da bir abonelik platformu kullanabilirsiniz.",
      },
      {
        id: "faq-setup",
        question: "Mevcut mağazamda abonelik nasıl kurulur?",
        answer:
          "E-ticaret mağazanızı RELY'e bağlarsınız, ürünleri içe aktarır ve abonelik planlarını tanımlarsınız. Ardından ödeme kuruluşunuzu bağlar ve abonelik sitenizi yayına alırsınız; yenileme siparişleri mağaza panelinize yansır.",
      },
      {
        id: "faq-duration",
        question: "Kurulum ne kadar sürer?",
        answer: `${marketingSetupDurationPhrase} Ekibimiz ihtiyaçlarınıza göre bir canlıya geçiş planı hazırlar.`,
      },
      {
        id: "faq-pos",
        question: "Sanal POS ve ödeme kuruluşu uyumu nasıl?",
        answer: marketingCardStorageComplianceAnswer,
      },
    ] satisfies EcommerceSubscriptionFaqItem[],
  },

  closingCta: {
    title: "Daha öngörülebilir, daha kârlı bir e-ticaret",
    description:
      "Mevcut mağazanızı ve ödeme kuruluşunuzu koruyarak abonelikli satışa geçin. İhtiyaçlarınızı birlikte değerlendirip kurulum planını netleştirelim.",
    cta: contactCta,
  },

  seoProse: {
    title: "Abonelikli satışa geçmeden önce netleştirilmesi gerekenler",
    paragraphs: [
      "Ürün seçimi: Abonelik en iyi düzenli tüketilen ürünlerde çalışır. Kahve, takviye, kişisel bakım ve evcil hayvan maması gibi kategorilerde tüketim sıklığı tahmin edilebilir olduğu için teslimat periyodu net kurgulanır.",
      "Plan ve indirim: Teslimat sıklığını ürünün gerçek tüketim süresine göre belirleyin; abonelik indirimini kargo ve ürün maliyetiyle birlikte hesaplayın. Tek seferlik satın alma seçeneğini korumak müşteriye esneklik sağlar.",
      `Ödeme: Tekrarlı tahsilat için ödeme kuruluşunuzun kart saklama özelliğinin aktif olması gerekir. ${marketingCardStorageFaqAnswer}`,
      "Operasyon: Yenileme günlerindeki sipariş yoğunluğu, stok planı ve başarısız ödemelerin takibi baştan tanımlanmalıdır. Abone sayısı arttıkça bu süreçlerin manuel yürütülmesi zorlaşır.",
    ],
  },
} as const;
