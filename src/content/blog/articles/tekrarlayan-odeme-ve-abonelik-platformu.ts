import type { BlogPostSection } from "@/content/blog/types";

export const articleBody = {
  sections: [
    {
      type: "p",
      text: "Abonelik modeline geçmek isteyen markaların sık sorduğu bir soru var: «Ödeme kuruluşumuz zaten tekrarlayan ödeme hizmeti sunuyor; ayrıca bir abonelik platformuna neden ihtiyacımız olsun?» Soru haklı, çünkü iki kavram günlük dilde birbirinin yerine kullanılıyor. Oysa tekrarlayan ödeme sistemi paranın düzenli aralıklarla tahsil edilmesini sağlar; abonelik platformu ise o tahsilatın etrafındaki ürün, plan, sipariş, teslimat ve müşteri süreçlerini yönetir. Bu yazıda iki katmanın neyi üstlendiğini, fiziksel ürün aboneliğinde farkın neden büyüdüğünü ve hangi durumda hangisinin yeterli olduğunu karşılaştırıyoruz.",
    },
    {
      type: "h2",
      text: "Tekrarlayan ödeme sistemi nedir?",
    },
    {
      type: "p",
      text: "Tekrarlayan ödeme sistemi, ödeme kuruluşlarının ve sanal POS sağlayıcılarının sunduğu tahsilat altyapısıdır. Temel işlevi şudur: Müşterinin kartı ilk ödemede güvenli biçimde saklanır (tokenization) ve sonraki dönemlerde müşteri yeniden kart bilgisi girmeden aynı karttan çekim yapılır. Bazı sağlayıcılar bunun üzerine basit plan tanımları, belirli günlerde otomatik çekim ve çekim sonucunu bildiren teknik bildirimler (webhook) de sunar.",
    },
    {
      type: "p",
      text: "Bu altyapının odağı para hareketidir: kartı güvenle saklamak, çekimi yapmak, sonucu bildirmek ve kart verisine ilişkin güvenlik yükümlülüklerini taşımak. Ürününüzün ne olduğu, kaç adet gönderileceği, hangi adrese gideceği veya müşterinin bir sonraki teslimatı ertelemek isteyip istemediği bu katmanın kapsamı dışındadır.",
    },
    {
      type: "h2",
      text: "Abonelik platformu nedir?",
    },
    {
      type: "p",
      text: "Abonelik platformu, tekrarlayan ödemeyi bir iş modeline dönüştüren yönetim katmanıdır. Hangi ürünün hangi koşullarla aboneliğe açıldığını (plan, sıklık, indirim, varyant), her yenilemede hangi siparişin oluşacağını, siparişin mağaza paneline nasıl düşeceğini, müşterinin aboneliğini nasıl yöneteceğini ve ödeme başarısız olduğunda ne yapılacağını belirler. Ödemeyi kendisi taşımaz; tahsilat için ödeme kuruluşunun tekrarlayan ödeme altyapısını kullanır.",
    },
    {
      type: "p",
      text: "Kısacası ikisi rakip değil, üst üste çalışan iki katmandır. Asıl soru, ödeme katmanının üzerine gereken işleri bir platformun mu, yoksa ekibinizin ve kendi geliştirmelerinizin mi üstleneceğidir.",
    },
    {
      type: "h2",
      text: "Karşılaştırma: hangi iş hangi katmanda?",
    },
    {
      type: "p",
      text: "Aşağıdaki tablo tipik bir dağılımı gösterir. Ödeme kuruluşlarının sunduğu kapsam birbirinden farklıdır; kendi sağlayıcınızın hangi maddeleri karşıladığını ayrıca teyit edin.",
    },
    {
      type: "table",
      caption: "Tekrarlayan ödeme altyapısı ve abonelik platformu: tipik sorumluluk dağılımı",
      headers: ["Konu", "Tekrarlayan ödeme altyapısı", "Abonelik platformu"],
      rows: [
        [
          "Kart saklama (token)",
          "Kartı saklar, güvenlik yükümlülüğünü taşır.",
          "Kartı saklamaz; ödeme kuruluşundaki token'ı kullanır.",
        ],
        [
          "Periyodik çekim",
          "Çekimi gerçekleştirir.",
          "Çekimin ne zaman ve hangi tutarla yapılacağını belirler.",
        ],
        [
          "Ürün ve varyant",
          "Genellikle bilmez; yalnızca tutarı görür.",
          "Mağazadaki ürün ve varyantlarla eşleşen planlar tanımlar.",
        ],
        [
          "Plan ve teklif yapısı",
          "Varsa sabit tutarlı, basit planlar.",
          "Farklı sıklıklar, ön ödemeli planlar, paketler, abonelik indirimleri.",
        ],
        [
          "Sipariş oluşturma",
          "Kapsam dışı.",
          "Başarılı tahsilattan sonra mağazada sipariş oluşturur.",
        ],
        [
          "Teslimat takvimi",
          "Kapsam dışı.",
          "Sonraki gönderim tarihini yönetir, değişiklikleri sonraki siparişe uygular.",
        ],
        [
          "Tutar değişikliği",
          "Yeni tutar için plan güncellemesi veya yeni tanım gerekebilir.",
          "Ürün, adet veya plan değiştiğinde yeni tutarı kendisi hesaplar.",
        ],
        [
          "Başarısız ödeme",
          "Çekimin başarısız olduğunu bildirir; bazı sağlayıcılar yeniden deneme sunar.",
          "Yeniden deneme kuralını, kart güncelleme bağlantısını ve abonelik durumunu yönetir.",
        ],
        [
          "Müşteri self servis",
          "Genellikle yok ya da kart güncellemeyle sınırlı.",
          "Tarih, adres, ürün, kart değişikliği, duraklatma ve iptal.",
        ],
        [
          "Bildirimler",
          "Ödeme makbuzu düzeyinde.",
          "Yenileme hatırlatması, başarısız ödeme, kart güncelleme ve iptal bildirimleri.",
        ],
        [
          "Raporlama",
          "İşlem ve ciro raporu.",
          "Abone, plan, yenileme ve iptal düzeyinde abonelik raporları.",
        ],
      ],
    },
    {
      type: "h2",
      text: "Fiziksel ürün aboneliğinde fark neden büyür?",
    },
    {
      type: "p",
      text: "Dijital bir üyelikte her ödeme yalnızca erişimin bir dönem uzaması demektir; ödeme başarılıysa iş biter. Fiziksel üründe ise her başarılı ödeme bir siparişi, stoktan düşümü, paketlemeyi, kargoyu ve faturayı tetikler. Ödeme tarihiyle teslimat tarihi birbirine bağlıdır. Müşteri ürününü değiştirdiğinde tutar değişir; adresini değiştirdiğinde değişikliğin hangi siparişe uygulanacağı belirlenmelidir. Yalnızca ödeme katmanıyla çalışan bir yapıda bu bağlantıların her biri ekibinizin elle yaptığı bir iş haline gelir.",
    },
    {
      type: "h2",
      text: "Senaryo: yalnızca tekrarlayan ödeme ile yürütülen bir abonelik",
    },
    {
      type: "p",
      text: "Aşağıdaki hesap tamamen varsayımsaldır ve manuel iş yükünün nasıl büyüdüğünü göstermek için kurgulanmıştır. Bir takviye markası 400 aktif abonesini yalnızca ödeme kuruluşunun tekrarlayan çekim özelliğiyle yönetiyor. Her ay çekim raporu indiriliyor, başarılı ödemeler için mağazada sipariş elle açılıyor, değişiklik talepleri e-posta ve mesajla geliyor.",
    },
    {
      type: "table",
      caption: "Örnek aylık manuel iş yükü (varsayımlar)",
      headers: ["İş", "Varsayım", "Aylık süre"],
      rows: [
        ["Başarılı çekimler için sipariş açma", "400 sipariş × 3 dakika", "1.200 dk ≈ 20 saat"],
        [
          "Tarih, adres ve ürün değişikliği talepleri",
          "Abonelerin %10'u ayda bir talep → 40 talep × 10 dakika",
          "400 dk ≈ 6,7 saat",
        ],
        [
          "Reddedilen kartların takibi",
          "Aylık 20 ret × 15 dakika (arama, mesaj, yeni link)",
          "300 dk = 5 saat",
        ],
        ["Toplam", "", "≈ 31,7 saat"],
      ],
    },
    {
      type: "p",
      text: "Abone sayısı 1.200'e çıktığında aynı varsayımlarla bu yük üç katına, yaklaşık 95 saate ulaşır; bu da yarı zamanlı bir çalışanın neredeyse tüm ayı demektir. Üstelik süre hesabı hata maliyetini içermez: Yanlış adrese giden paket, iki kez açılan sipariş veya takibi unutulan reddedilmiş kart doğrudan gelir ve müşteri kaybıdır. Reddedilen kartların gelire etkisini [başarısız ödemeler yazısında](/blog/basarisiz-odemeler-gelir-kaybi) ayrıntılı ele aldık.",
    },
    {
      type: "h2",
      text: "Ne zaman tekrarlayan ödeme altyapısı tek başına yeterli olabilir?",
    },
    {
      type: "ul",
      items: [
        "Teslimat gerektirmeyen dijital üyelik, bağış veya hizmet aboneliklerinde.",
        "Tek ürün, tek tutar ve tek sıklıkla çalışan, değişiklik talebinin nadir olduğu yapılarda.",
        "Abone sayısının düşük olduğu ve manuel takibin ekip için yük oluşturmadığı kısa süreli denemelerde.",
        "Siparişleri ve müşteri portalını kendi yazılım ekibiyle geliştirmeyi ve sürdürmeyi bilinçli olarak seçen markalarda.",
      ],
    },
    {
      type: "h2",
      text: "Ne zaman abonelik platformu gerekir?",
    },
    {
      type: "ul",
      items: [
        "Her ödemenin bir fiziksel sipariş ve teslimat ürettiği durumlarda.",
        "Birden fazla ürün, varyant, sıklık veya ön ödemeli plan sunmak istediğinizde.",
        "Abonelik siparişlerinin mevcut mağaza panelinizde, normal siparişlerle aynı akışta işlenmesi gerektiğinde.",
        "Müşterinin tarih, adres, kart ve plan değişikliğini kendisinin yapmasını istediğinizde.",
        "Başarısız ödemelerin otomatik yeniden deneme ve bildirimle yönetilmesi gerektiğinde.",
      ],
    },
    {
      type: "h2",
      text: "İki katman birlikte nasıl çalışır?",
    },
    {
      type: "p",
      text: "Doğru kurgulanmış bir yapıda akış şöyle ilerler:",
    },
    {
      type: "ul",
      items: [
        "Müşteri abonelik sitesinde planını seçer ve ilk ödemeyi yapar; kartı ödeme kuruluşunda token olarak saklanır.",
        "Yenileme günü geldiğinde abonelik platformu tutarı hesaplar ve token üzerinden çekim talep eder.",
        "Çekim başarılıysa mağazada sipariş oluşur, stok düşer, sonraki ödeme ve gönderim tarihi güncellenir.",
        "Çekim başarısızsa yeniden deneme süreci başlar ve müşteriye kart güncelleme bağlantısı gönderilir.",
        "Müşteri aradaki her değişikliği portal üzerinden yapar; değişiklik bir sonraki siparişe uygulanır.",
      ],
    },
    {
      type: "p",
      text: "RELY Subs bu modelde abonelik katmanını üstlenir: Kart saklama destekleyen sanal POS'unuzla (Craftgate, iyzico ve diğerleri) token'lı tahsilat yapar, kart verisini tutmaz; kartlar ödeme kuruluşunuzda kalır. Ayrıntılar için [otomatik tahsilat](/ozellikler/otomatik-tahsilat), [ödeme kurtarma](/ozellikler/odeme-kurtarma) ve [abonelik yönetimi](/ozellikler/abonelik-yonetimi) sayfalarına bakabilirsiniz.",
    },
    {
      type: "h2",
      text: "Karar verirken sorulacak sorular",
    },
    {
      type: "ul",
      items: [
        "Ödeme kuruluşumuz kart saklama ve tekrarlayan çekimi hesabımızda aktif olarak sunuyor mu?",
        "Her başarılı ödemeden sonra siparişi kim, hangi sistemde oluşturacak?",
        "Müşteri tarih veya ürün değiştirmek istediğinde süreç kaç kişiden geçiyor?",
        "Reddedilen bir kart kaç gün içinde, kim tarafından takip ediliyor?",
        "Abone sayısı üç katına çıktığında bu süreçlerden hangisi ekibe yeni kişi eklemeyi gerektirir?",
      ],
    },
    {
      type: "h2",
      text: "Sonuç",
    },
    {
      type: "p",
      text: "Tekrarlayan ödeme sistemi, aboneliğin olmazsa olmaz tahsilat zeminidir; ancak tek başına bir abonelik işi yönetmez. Fiziksel ürün satan markalarda tahsilatın etrafındaki sipariş, teslimat ve müşteri süreçleri işin büyük bölümünü oluşturur. Altyapı değerlendirirken hangi kriterlere bakmanız gerektiğini [abonelik altyapısı seçim kriterleri](/blog/abonelik-altyapisi-secme-rehberi) yazısında, kurulumun adımlarını ise [abonelik sistemi kurulum rehberinde](/blog/e-ticaret-abonelik-sistemi-nasil-kurulur) bulabilirsiniz.",
    },
  ] satisfies BlogPostSection[],
  checklist: [
    "Ödeme kuruluşunuzun kart saklama ve tekrarlayan çekim kapsamını yazılı teyit edin",
    "Her başarılı ödemeden sonra siparişin hangi sistemde oluşacağını belirleyin",
    "Mevcut manuel iş yükünü sipariş, değişiklik ve ret takibi olarak ayrı ölçün",
    "Abone sayısı üç katına çıktığında aynı yükün kaç saate ulaşacağını hesaplayın",
    "Tutar değişikliği gerektiren senaryoları (ürün, adet, plan) listeleyin",
    "Reddedilen kartlar için yeniden deneme ve bildirim kuralını yazın",
    "Müşterinin kendi başına yapabileceği değişiklikleri netleştirin",
    "Kart verisinin hangi tarafta saklandığını güvenlik dokümanınıza ekleyin",
  ],
};
