import type { BlogPostSection } from "@/content/blog/types";

export const articleBody = {
  sections: [
    {
      type: "p",
      text: "E-ticarette abonelik sistemi kurmak, ürün sayfasına bir «abone ol» butonu eklemekten ibaret değildir. Arka planda altı katmanın birlikte çalışması gerekir: hangi ürünün aboneliğe açılacağı, plan koşulları, kartın her dönem otomatik tahsil edilmesi, tahsilattan sonra siparişin mağazaya düşmesi, teslimat takvimi ve müşterinin aboneliğini kendi başına yönetebileceği bir portal. Bu rehber bu katmanları kurulum sırasına göre ele alıyor. Aboneliğin neden mantıklı olduğunu henüz tartışıyorsanız önce [tek seferlik satıştan tekrarlayan gelire geçiş rehberini](/blog/tek-seferlik-satistan-tekrarlayan-gelire-gecis) okuyun; burada kararın verildiğini varsayıyoruz.",
    },
    {
      type: "h2",
      text: "Kuruluma başlamadan önce netleştirilmesi gereken üç karar",
    },
    {
      type: "p",
      text: "Teknik kurulum genellikle en kısa kısımdır. Projeyi uzatan şey, kurulum sırasında yanıtı olmayan sorulardır. Aşağıdaki üç kararı yazılı hale getirmeden ilk adıma geçmeyin.",
    },
    {
      type: "ul",
      items: [
        "Pilot kapsamı: Tüm kataloğu değil, tüketim ritmi belli 3–10 ürünle başlamak ilk ayların hatalarını küçük tutar. Hangi ürünlerin pilota gireceğini isimle listeleyin.",
        "Başarı ölçütü: İlk 90 günde neye bakacağınızı önceden belirleyin; örneğin aktif abone sayısı, ikinci ve üçüncü yenilemeye kalan abone oranı, başarısız ödeme oranı. Metrik tanımları için [MRR hesaplama rehberi](/blog/mrr-tekrarlayan-gelir-hesaplama) iyi bir başlangıç noktasıdır.",
        "Sahiplik: Abonelik operasyonunun tek bir sorumlusu olmalı. Pazarlama teklifi, finans tahsilatı, depo teslimatı ayrı ayrı sahiplenirse arada kalan işler (kart güncellemesi bekleyen abone, adres değiştiren müşteri) kimsenin işi olmaz.",
      ],
    },
    {
      type: "h2",
      text: "Adım 1: Aboneliğe açılacak ürünleri seçin",
    },
    {
      type: "p",
      text: "Abonelik için en güvenilir sinyal, ürünün tükenme süresinin hesaplanabilir olmasıdır. 60 kapsüllük bir takviyeyi günde iki kapsül kullanan müşteri için tükenme süresi 30 gündür; teslimat sıklığı kendiliğinden ortaya çıkar. 1 kg çekirdek kahvede ise süre, hanede kaç kişinin içtiğine göre 2 ile 6 hafta arasında değişebilir; bu durumda tek plan yerine birkaç sıklık seçeneği sunmanız gerekir.",
    },
    {
      type: "p",
      text: "Ürün seçerken üç soruyu sorun: Ürün düzenli tüketiliyor mu? Her teslimatta kargo ve paketleme sonrası kâr kalıyor mu? Ürün stokta süreklilik gösterebiliyor mu? Sezonluk ya da sık stok dışı kalan ürünler abonelikte iptal sebebine dönüşür. Kategori bazlı daha ayrıntılı değerlendirme için [abonelik için uygun ürün kategorileri](/blog/abonelik-urun-kategorileri) yazısına bakabilirsiniz.",
    },
    {
      type: "p",
      text: "Pratik bir ön kontrol: Son 12 aylık sipariş verinizde aynı ürünü en az iki kez alan müşterileri çıkarın ve iki sipariş arasındaki ortalama gün sayısına bakın. Bu süre hem hangi ürünlerin aday olduğunu hem de ilk teslimat sıklığı varsayımınızı verir.",
    },
    {
      type: "h2",
      text: "Adım 2: Abonelik planlarını tasarlayın",
    },
    {
      type: "p",
      text: "Plan, bir ürünün abonelik koşullarıdır: sıklık (haftalık, aylık, yıllık periyotlar), abonelik fiyatının normal fiyata göre avantajı, plana dahil varyantlar ve aboneliğin süresi (belirli sayıda dönem sonra biten ya da süresiz). Aynı ürüne birden fazla plan tanımlamak çoğu zaman gerekir; örneğin «2 haftada bir» ve «ayda bir» seçenekleri farklı tüketim hızlarını karşılar.",
    },
    {
      type: "table",
      caption: "Yaygın abonelik teklif yapıları ve kullanım alanları",
      headers: ["Teklif yapısı", "Nasıl çalışır?", "Ne zaman uygun?"],
      rows: [
        [
          "Standart",
          "Her teslimat döneminde tahsilat yapılır, ardından sipariş oluşur.",
          "Çoğu tüketim ürünü için varsayılan başlangıç planı.",
        ],
        [
          "Ön ödemeli",
          "Birkaç dönemlik tutar (örneğin 3 veya 12 ay) peşin alınır, teslimatlar periyodik yapılır.",
          "Nakit akışını öne çekmek ve uzun dönem bağlılık kazanmak istediğinizde.",
        ],
        [
          "Paket (bundle)",
          "Birden fazla ürün tek abonelik teklifinde birleştirilir.",
          "Birlikte tüketilen ürünlerde sepet tutarını artırmak için (kahve + filtre gibi).",
        ],
        [
          "Tek seferlik + abonelik",
          "Aynı ürün hem tek seferlik hem abonelik seçeneğiyle sunulur.",
          "Mevcut müşteriyi zorlamadan aboneliğe davet etmek için.",
        ],
      ],
    },
    {
      type: "p",
      text: "İndirim oranı, ilk sipariş teşviki ve sıklık seçeneklerinin kârlılığa etkisi ayrı bir hesap gerektirir; bunu [indirim, teslimat sıklığı ve kargo stratejisi](/blog/abonelik-indirim-teslimat-kargo-stratejisi) yazısında örnek hesaplarla ele aldık. Bu aşamada yapmanız gereken, her pilot ürün için en fazla iki üç planla başlamaktır. Seçenek sayısı arttıkça hem müşterinin kararı zorlaşır hem de operasyon karmaşıklaşır. RELY Subs'ta plan tipleri ve paketler [abonelik planları](/ozellikler/abonelik-planlari) ile [paketler](/ozellikler/paketler) sayfalarında anlatılıyor.",
    },
    {
      type: "h2",
      text: "Adım 3: Otomatik tahsilatı kurun",
    },
    {
      type: "p",
      text: "Abonelikte müşteri her dönem ödeme sayfasına dönmez; kartı ilk ödemede bir kez girer ve sonraki yenilemeler otomatik çekilir. Bunun güvenli yolu kart saklama (tokenization) yöntemidir: Kart bilgisi ödeme kuruluşunda saklanır, siz ve abonelik sisteminiz yalnızca o karta karşılık gelen bir token ile işlem yaparsınız.",
    },
    {
      type: "p",
      text: "Kurulumda kontrol etmeniz gerekenler:",
    },
    {
      type: "ul",
      items: [
        "Sanal POS'unuz kart saklama ve tekrarlayan çekimi destekliyor mu? Craftgate, iyzico gibi ödeme kuruluşları bu hizmeti sunar; ancak hizmetin hesabınızda aktif olup olmadığını sağlayıcınızla teyit edin.",
        "Tahsilat ve sipariş sırası: Sipariş, tahsilat başarılı olduktan sonra oluşmalı. Aksi halde depo ödenmemiş siparişleri hazırlar.",
        "Başarısız ödeme akışı: Kart reddedildiğinde kaç kez, hangi aralıklarla yeniden deneneceği ve müşteriye ne zaman kart güncelleme bağlantısı gideceği baştan tanımlanmalı. Ayrıntılar [başarısız ödemelerden kaynaklanan gelir kaybı](/blog/basarisiz-odemeler-gelir-kaybi) yazısında.",
        "Yenileme hatırlatması: Çekimden önce müşteriye tarih ve tutar bildirilmeli; sürpriz çekim itiraz ve iptal riskini artırır.",
      ],
    },
    {
      type: "p",
      text: "Ödeme kuruluşunun sunduğu tekrarlayan ödeme altyapısının neleri kapsadığını, neleri abonelik sisteminin üstlenmesi gerektiğini [tekrarlayan ödeme sistemi ile abonelik platformu arasındaki farklar](/blog/tekrarlayan-odeme-ve-abonelik-platformu) yazısında karşılaştırdık. RELY Subs tarafındaki işleyiş için [otomatik tahsilat](/ozellikler/otomatik-tahsilat) ve [ödeme kurtarma](/ozellikler/odeme-kurtarma) sayfalarına bakabilirsiniz.",
    },
    {
      type: "h2",
      text: "Adım 4: Sipariş yönetimini mağazanıza bağlayın",
    },
    {
      type: "p",
      text: "Abonelik siparişlerinin ayrı bir ekranda değil, depo ekibinin zaten kullandığı mağaza panelinde görünmesi gerekir. Aksi halde iki ayrı sipariş kuyruğu oluşur ve stok, fatura, kargo etiketi süreçleri ikiye bölünür. Bu yüzden abonelik sistemi ile e-ticaret platformu arasında ürün ve sipariş senkronizasyonu kurulumun merkezindedir.",
    },
    {
      type: "ul",
      items: [
        "Ürün aktarımı: Aboneliğe açılacak ürün ve varyantlar mağazadan içe aktarılır; fiyat ve stok tek kaynaktan gelmelidir.",
        "Sipariş etiketi: Abonelik siparişlerini tek seferlik siparişlerden ayırt edecek bir etiket ya da not kullanın. Raporlama ve depo önceliklendirmesi bu etikete dayanır.",
        "Stok düşümü: Yenileme siparişleri stoktan normal sipariş gibi düşmeli. Yaklaşan yenilemelerin toplam adedini haftalık görmek, satın alma planlamasını kolaylaştırır.",
        "Fatura: E-fatura veya e-arşiv akışınızın abonelik siparişlerini de kapsadığını test edin.",
      ],
    },
    {
      type: "p",
      text: "RELY Subs; Shopify ve İkas ile hazır entegrasyon sunar, diğer e-ticaret altyapıları için API ile özel entegrasyon imkânı sağlar; mağaza altyapınızı değiştirmenizi gerektirmez. Bağlantı ayrıntıları [entegrasyonlar](/ozellikler/entegrasyonlar) sayfasında. Shopify kullanıyorsanız kurulum öncesi kontrol listesi için [Shopify mağazanızda abonelik öncesi bilmeniz gerekenler](/blog/shopify-abonelik-oncesi) yazısı ayrıca işinize yarar.",
    },
    {
      type: "h2",
      text: "Adım 5: Teslimat takvimini ve kargo kurallarını belirleyin",
    },
    {
      type: "p",
      text: "Abonelikte teslimat tarihi bir vaattir. Müşteri «ayın 5'inde gelir» diye bekliyorsa paketin 9'unda gelmesi, tek seferlik bir siparişteki gecikmeden daha fazla güven kaybettirir. Teslimat katmanında şu kuralları yazılı hale getirin:",
    },
    {
      type: "ul",
      items: [
        "Tahsilat ile kargoya veriliş arasındaki süre: Örneğin tahsilat sabah yapılıyor, sipariş aynı gün ya da ertesi iş günü kargoya veriliyor.",
        "Hafta sonu ve resmi tatiller: Yenileme tarihi tatile denk geldiğinde tahsilatın mı, kargonun mı kayacağını belirleyin.",
        "Değişiklik kesme süresi: Müşterinin adres, ürün veya tarih değişikliğini en geç yenilemeden kaç gün önce yapabileceğini netleştirin ve bunu bildirimlerde söyleyin.",
        "Kargo ücreti: Abonelik siparişlerinde kargonun ücretsiz mi, baremli mi olacağı kârlılığı doğrudan etkiler; hesap örnekleri [kargo stratejisi yazısında](/blog/abonelik-indirim-teslimat-kargo-stratejisi).",
      ],
    },
    {
      type: "h2",
      text: "Adım 6: Müşteri portalını açın",
    },
    {
      type: "p",
      text: "Müşteri portalı (abonelik sitesi), abonenin destek ekibine yazmadan aboneliğini yönetebildiği alandır. Portal olmadan her tarih değişikliği, adres güncellemesi veya kart yenilemesi bir destek talebine dönüşür; abone sayısı arttıkça bu yük doğrusal büyür.",
    },
    {
      type: "p",
      text: "Portalda en az şu işlemler bulunmalı: sonraki teslimat tarihini görme ve değiştirme, ürün ya da plan değiştirme, adres güncelleme, kart güncelleme, aboneliği duraklatma ve iptal etme. İptal butonunu gizlemek kısa vadede iptali azaltıyor gibi görünse de şikâyet ve ödeme itirazı riskini büyütür. Bunun yerine iptal akışında duraklatma veya sıklık değiştirme seçeneği sunmak daha sağlıklı bir yaklaşımdır; taktikler [abonelik iptallerini azaltmanın 10 yolu](/blog/churn-azaltma-10-yol) yazısında.",
    },
    {
      type: "p",
      text: "Portal ile birlikte bildirim şablonlarını da hazırlayın: yenileme hatırlatması, ödeme başarılı, ödeme başarısız, kart güncelleme gerekiyor ve abonelik iptali. RELY Subs tarafında bu başlıklar [abonelik vitrini](/ozellikler/abonelik-vitrini), [duraklatma ve iptal](/ozellikler/duraklatma-iptal) ve [bildirimler](/ozellikler/bildirimler) sayfalarında yer alıyor.",
    },
    {
      type: "h2",
      text: "Örnek kurulum takvimi",
    },
    {
      type: "p",
      text: "Aşağıdaki takvim, pilot ürünlerle başlayan orta ölçekli bir marka için örnek bir plandır. Süreler ekip büyüklüğüne, ödeme kuruluşu onay süresine ve mağaza altyapınıza göre kısalabilir veya uzayabilir.",
    },
    {
      type: "table",
      caption: "Örnek kurulum planı (varsayımsal süreler)",
      headers: ["Dönem", "Yapılacaklar", "Çıktı"],
      rows: [
        [
          "1. hafta",
          "Pilot ürün listesi, tüketim süresi analizi, başarı ölçütleri",
          "Yazılı pilot kapsamı",
        ],
        [
          "2. hafta",
          "Plan ve fiyat kurgusu, sanal POS kart saklama teyidi",
          "Plan tablosu, ödeme kuruluşu onayı",
        ],
        [
          "3. hafta",
          "Mağaza entegrasyonu, ürün aktarımı, sipariş etiketi",
          "Test ortamında oluşan abonelik siparişi",
        ],
        [
          "4. hafta",
          "Portal, bildirim şablonları, teslimat kuralları",
          "Müşteri gözünden uçtan uca akış",
        ],
        [
          "5. hafta",
          "Test senaryoları, destek ekibi eğitimi",
          "Test raporu ve yanıt şablonları",
        ],
        [
          "6. hafta",
          "Mevcut müşterilere sınırlı lansman",
          "İlk yenilemeler ve ilk geri bildirimler",
        ],
      ],
    },
    {
      type: "h2",
      text: "Canlıya almadan önce test edilmesi gereken senaryolar",
    },
    {
      type: "ul",
      items: [
        "Başarılı ilk ödeme: Kart kaydediliyor, sipariş mağaza paneline doğru etiketle düşüyor mu?",
        "Yenileme: Test aboneliğinin tarihini öne çekin; otomatik çekim ve sipariş oluşumu çalışıyor mu?",
        "Reddedilen kart: Yeniden deneme başlıyor, müşteriye kart güncelleme bağlantısı gidiyor mu?",
        "Kart güncelleme: Yeni kartla bir sonraki tahsilat sorunsuz yapılıyor mu?",
        "Duraklatma ve iptal: Duraklatılan abonelikte tahsilat ve gönderim gerçekten duruyor mu?",
        "Adres ve ürün değişikliği: Değişiklik bir sonraki siparişe yansıyor mu?",
        "Stok dışı ürün: Yenileme günü ürün stokta yoksa ne oluyor ve müşteriye ne söyleniyor?",
        "İade: Abonelik siparişinin iadesi muhasebede ve abonelik durumunda doğru işleniyor mu?",
      ],
    },
    {
      type: "h2",
      text: "Kurulumda sık yapılan hatalar",
    },
    {
      type: "ul",
      items: [
        "Tüm kataloğu ilk gün aboneliğe açmak: Hangi ürünün çalıştığını ayırt etmek zorlaşır.",
        "Tahsilattan önce sipariş oluşturmak: Ödenmemiş siparişler depoya düşer.",
        "Yenileme hatırlatmasını atlamak: Müşteri çekimi ekstresinde fark eder ve iptal eder.",
        "Portalı sonraya bırakmak: İlk yüz abonede bile destek ekibi manuel işlemlerle dolar.",
        "Başarısız ödemeyi iptal gibi saymak: Kurtarılabilir aboneleri raporlarda kaybedilmiş görürsünüz.",
      ],
    },
    {
      type: "h2",
      text: "Sonuç",
    },
    {
      type: "p",
      text: "Abonelik sistemi kurulumunun sırası önemlidir: önce ürün ve plan kararları, sonra tahsilat, ardından sipariş ve teslimat, en son müşteri portalı ve bildirimler. Her katman bir öncekinin doğru çalışmasına dayanır. Kurulumu altı katmanı ayrı ayrı araçlarla değil tek bir yapıda yürütmek isterseniz [e-ticaret abonelik sistemi](/e-ticaret-abonelik-sistemi) sayfamızda RELY Subs'ın mevcut mağazanızın yanında nasıl çalıştığını inceleyebilirsiniz. Lansman sonrasındaki ilk abone kazanımı için [abonelik modelinde ilk 1000 müşteri](/blog/abonelik-ilk-1000-musteri) yazısı doğal bir devam okumasıdır.",
    },
  ] satisfies BlogPostSection[],
  checklist: [
    "Pilot ürün listesini ve ilk 90 günlük başarı ölçütlerini yazılı hale getirin",
    "Tekrar alınan ürünlerde iki sipariş arasındaki ortalama gün sayısını çıkarın",
    "Her pilot ürün için en fazla iki üç plan tanımlayın",
    "Sanal POS'unuzda kart saklama ve tekrarlayan çekimin aktif olduğunu teyit edin",
    "Siparişin yalnızca başarılı tahsilattan sonra oluştuğunu test edin",
    "Abonelik siparişleri için mağaza panelinde ayırt edici bir etiket belirleyin",
    "Tatil ve hafta sonu için tahsilat ve kargo kayma kuralını yazın",
    "Müşteri portalında tarih, adres, kart, duraklatma ve iptal işlemlerini açın",
    "Yenileme hatırlatması ve ödeme başarısız bildirimlerini hazırlayın",
    "Canlıya almadan önce sekiz test senaryosunu uçtan uca çalıştırın",
  ],
};
