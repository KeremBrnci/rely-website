import type { BlogPostSection } from "@/content/blog/types";

export const articleBody = {
  sections: [
    {
      type: "p",
      text: "Abonelik altyapısı seçimi, ilk bakışta özellik listelerinin karşılaştırılması gibi görünür. Oysa seçim hatalarının çoğu özellik eksikliğinden değil, sonradan fark edilen bağımlılıklardan doğar: ödeme sağlayıcısını değiştirememek, siparişlerin mağaza paneline düşmemesi, abone sayısı arttıkça manuel işin büyümesi ya da toplam maliyetin sözleşmede görünenden yüksek çıkması. Bu yazı, Türkiye'de fiziksel ürün satan e-ticaret markalarının altyapı değerlendirirken kullanabileceği 10 kriteri ve her kriter için sorulması gereken soruları topluyor. Kurulum adımlarının kendisini [abonelik sistemi kurulum rehberinde](/blog/e-ticaret-abonelik-sistemi-nasil-kurulur) ayrıca anlattık.",
    },
    {
      type: "h2",
      text: "Değerlendirmeye başlamadan önce: ihtiyacınızı tarif edin",
    },
    {
      type: "p",
      text: "Kriterlerin ağırlığı markanın durumuna göre değişir. Günde birkaç abonelik siparişi olan bir pilot ile binlerce aktif abonesi olan bir marka aynı şeye öncelik vermez. Bu yüzden görüşmelere başlamadan önce şu dört bilgiyi tek sayfada toplayın: kullandığınız e-ticaret platformu, çalıştığınız sanal POS veya ödeme kuruluşu, aboneliğe açmayı planladığınız ürün sayısı ve 12 ay sonra hedeflediğiniz aktif abone aralığı. Bu sayfa hem sağlayıcıyla konuşmayı hızlandırır hem de aşağıdaki puanlamada ağırlıkları belirlemenize yardım eder.",
    },
    {
      type: "h2",
      text: "1. Mevcut e-ticaret platformunuzla entegrasyon",
    },
    {
      type: "p",
      text: "İlk soru, altyapının mağazanızı değiştirmenizi gerektirip gerektirmediğidir. Abonelik için platform değiştirmek; SEO, ürün verisi, entegre muhasebe ve kargo akışları açısından ayrı bir projedir. Entegrasyonun derinliği de önemlidir: Yalnızca ürün listesini çekmek yetmez; varyantlar, stok, fiyat güncellemeleri ve en önemlisi abonelik siparişlerinin mağaza paneline geri yazılması gerekir.",
    },
    {
      type: "ul",
      items: [
        "Ürün ve varyant aktarımı otomatik mi, manuel eşleştirme mi gerekiyor?",
        "Abonelik siparişleri mağaza panelinde mevcut siparişlerle aynı akışta görünüyor mu?",
        "Mağazada yapılan fiyat veya stok değişikliği abonelik tarafına nasıl yansıyor?",
      ],
    },
    {
      type: "h2",
      text: "2. Ödeme sağlayıcısından bağımsızlık",
    },
    {
      type: "p",
      text: "Bazı çözümler yalnızca kendi ödeme altyapılarıyla çalışır. Bu, komisyon pazarlığı yapma ve sağlayıcı değiştirme esnekliğinizi kısıtlar. Kendi sanal POS anlaşmanızı kullanabildiğiniz bir yapı, ödeme maliyetini ayrı bir kalem olarak yönetmenizi sağlar. Burada kritik koşul, ödeme kuruluşunuzun kart saklama (token) ve tekrarlayan çekim hizmetini desteklemesidir.",
    },
    {
      type: "p",
      text: "Sorulması gereken zor soru şudur: İleride ödeme kuruluşunu değiştirirseniz mevcut abonelerin kayıtlı kartlarına ne olur? Token'lar genellikle onları üreten sağlayıcıya bağlıdır; taşınıp taşınamayacağı sağlayıcılar arasındaki sürece bağlıdır. Bu nedenle cevabı hem abonelik altyapısından hem ödeme kuruluşundan yazılı alın. Ödeme altyapısının üstlendiği işler ile abonelik yönetiminin üstlendiği işlerin ayrımını [tekrarlayan ödeme sistemi ile abonelik platformu farkları](/blog/tekrarlayan-odeme-ve-abonelik-platformu) yazısında açtık.",
    },
    {
      type: "h2",
      text: "3. Kart verisi ve güvenlik",
    },
    {
      type: "p",
      text: "Kart bilgisinin nerede tutulduğu, hem güvenlik hem uyumluluk yükü açısından belirleyicidir. Kart verisinin abonelik yazılımında değil, PCI-DSS uyumlu ödeme kuruluşunda saklandığı ve yalnızca token ile işlem yapıldığı bir yapı, sizin tarafınızdaki riski azaltır. Bunun yanında panel kullanıcılarının yetki seviyeleri, müşteri kişisel verilerinin işlenmesine ilişkin KVKK süreçleri ve abonelik üzerindeki her işlemin kayıt altına alınması (kim, ne zaman, neyi değiştirdi) değerlendirilmelidir.",
    },
    {
      type: "h2",
      text: "4. Plan ve teklif esnekliği",
    },
    {
      type: "p",
      text: "Bugün tek bir aylık plana ihtiyacınız olabilir; altı ay sonra ön ödemeli planlar, paketler veya yalnızca ilk siparişe uygulanan kampanya kodları isteyeceksiniz. Altyapı şu yapıları destekliyor mu, kontrol edin: farklı sıklıklar (haftalık, aylık, yıllık periyotlar), aynı ürüne birden fazla plan, ön ödemeli planlar, plana dahil varyant seçimi, belirli dönem sonunda biten abonelikler, paketler ve abonelik özelinde indirim kuralları. Teklif tasarımının kârlılık tarafı için [indirim, teslimat sıklığı ve kargo stratejisi](/blog/abonelik-indirim-teslimat-kargo-stratejisi) yazısına bakabilirsiniz.",
    },
    {
      type: "h2",
      text: "5. Başarısız ödeme yönetimi",
    },
    {
      type: "p",
      text: "Abonelikte kart reddi kaçınılmazdır: limit dolar, kartın süresi biter, banka işlemi reddeder. Altyapının bu durumda ne yaptığı, aboneliğin sessizce kaybedilip kaybedilmeyeceğini belirler. Otomatik yeniden deneme kuralları, müşteriye giden kart güncelleme bağlantısı ve bu süreçte aboneliğin durumu (aktif mi, beklemede mi) net olmalıdır. Konunun ayrıntıları ve ölçülmesi gereken metrikler [başarısız ödemeler yazısında](/blog/basarisiz-odemeler-gelir-kaybi).",
    },
    {
      type: "h2",
      text: "6. Operasyon ve sipariş yönetimi",
    },
    {
      type: "p",
      text: "Günlük operasyonu yürütecek ekibin panelde ne gördüğü, satın alma kararında en çok atlanan kriterdir. Demo sırasında yönetici ekranına değil, operasyon ekibinin yapacağı işlere bakın: Bir abonenin sonraki ödeme ve gönderim tarihini değiştirmek kaç tık? Bir aboneliğin geçmişindeki tüm olaylar (ödeme, değişiklik, duraklatma) tek ekranda görülüyor mu? Yaklaşan yenilemelerin listesi depo planlaması için dışa aktarılabiliyor mu? Bu soruların cevabı, abone sayısı arttıkça ekibinizin büyümesi gerekip gerekmeyeceğini belirler.",
    },
    {
      type: "h2",
      text: "7. Müşteri deneyimi ve self servis",
    },
    {
      type: "p",
      text: "Aboneler; teslimat tarihini değiştirmek, adres ya da kart güncellemek, aboneliği duraklatmak veya iptal etmek için destek ekibine yazmak zorunda kalmamalı. Müşteri portalının mobilde rahat kullanılabilmesi, markanızın kendi alan adında yayınlanabilmesi ve Türkçe arayüz sunması değerlendirmeye girmeli. İptal akışında duraklatma veya sıklık değiştirme alternatifi sunulabilmesi, elde tutma açısından da fark yaratır; bu konuda [abonelik iptallerini azaltmanın 10 yolu](/blog/churn-azaltma-10-yol) yazısı yol gösterir.",
    },
    {
      type: "h2",
      text: "8. Bildirim ve iletişim kanalları",
    },
    {
      type: "p",
      text: "Yenileme hatırlatması, ödeme başarılı, ödeme başarısız, kart güncelleme ve iptal bildirimleri abonelik deneyiminin görünmez omurgasıdır. Türkiye'de SMS, e-postayla birlikte yaygın kullanılan bir kanal olduğu için yerel SMS sağlayıcı desteği önemlidir. Şablonların marka diliyle düzenlenebilmesi ve müşteri adı, sonraki ödeme tarihi, kart güncelleme bağlantısı gibi değişkenleri desteklemesi gerekir.",
    },
    {
      type: "h2",
      text: "9. Ölçeklenebilirlik ve veri erişimi",
    },
    {
      type: "p",
      text: "Abonelikte yük eşit dağılmaz; yenilemeler belirli günlerde yoğunlaşabilir. Altyapının o gün yüzlerce tahsilatı ve sipariş oluşturmayı gecikmeden işleyebildiğini sorun. Ölçek yalnızca teknik bir konu da değildir: Abone, sipariş ve ödeme verisini dışa aktarabiliyor musunuz? Kendi raporlamanızı kurmak istediğinizde veri size ait mi? [MRR hesaplama rehberinde](/blog/mrr-tekrarlayan-gelir-hesaplama) anlattığımız raporları kurabilmek için abone düzeyinde ham veriye erişim şarttır.",
    },
    {
      type: "h2",
      text: "10. Toplam sahip olma maliyeti",
    },
    {
      type: "p",
      text: "Liste fiyatı toplam maliyetin yalnızca bir parçasıdır. Karşılaştırmayı aynı senaryo üzerinden yapın ve şu kalemleri ayrı ayrı yazın: sabit platform ücreti, ciroya bağlı paylar ve bu payın hangi ciroya uygulandığı (yalnızca abonelik cirosu mu, tüm mağaza cirosu mu), ödeme komisyonları, entegrasyon için gereken geliştirme işi, ek modüller ve iç ekibin harcayacağı zaman. Özellikle ciro bazlı modellerde tek seferlik siparişlerin hesaba dahil olup olmadığı toplam tutarı ciddi biçimde değiştirebilir. Bu kalemleri örnek hesaplarla [abonelikli satış maliyeti](/blog/abonelikli-satis-maliyeti) yazısında inceledik.",
    },
    {
      type: "h2",
      text: "Örnek puanlama tablosu",
    },
    {
      type: "p",
      text: "Kriterleri tek tek konuşmak yerine ağırlıklı bir tabloyla karşılaştırmak, kararın kişisel tercihe kaymasını önler. Aşağıdaki ağırlıklar yalnızca örnektir; mevcut bir mağazaya abonelik ekleyen ve kendi sanal POS anlaşması olan bir marka varsayımıyla belirlenmiştir. Her seçeneğe 1–5 arası puan verip ağırlıkla çarpın.",
    },
    {
      type: "table",
      caption: "Örnek ağırlıklar ve iki varsayımsal seçeneğin puanlaması",
      headers: ["Kriter", "Ağırlık (örnek)", "Seçenek A puanı", "Seçenek B puanı"],
      rows: [
        ["Platform entegrasyonu", "%15", "5 → 0,75", "3 → 0,45"],
        ["Ödeme sağlayıcısı bağımsızlığı", "%15", "4 → 0,60", "2 → 0,30"],
        ["Kart verisi ve güvenlik", "%10", "5 → 0,50", "5 → 0,50"],
        ["Plan esnekliği", "%10", "3 → 0,30", "5 → 0,50"],
        ["Başarısız ödeme yönetimi", "%10", "4 → 0,40", "3 → 0,30"],
        ["Operasyon paneli", "%10", "4 → 0,40", "3 → 0,30"],
        ["Müşteri portalı", "%10", "4 → 0,40", "4 → 0,40"],
        ["Bildirimler", "%5", "4 → 0,20", "3 → 0,15"],
        ["Ölçek ve veri erişimi", "%5", "3 → 0,15", "4 → 0,20"],
        ["Toplam maliyet", "%10", "3 → 0,30", "4 → 0,40"],
        ["Toplam", "%100", "4,00", "3,50"],
      ],
    },
    {
      type: "p",
      text: "Bu örnekte B seçeneği plan esnekliği ve maliyette öne çıksa da entegrasyon ve ödeme bağımsızlığındaki zayıflığı toplam puanı düşürüyor. Tablo bir karar makinesi değildir; ancak ekip içinde «neden bu seçeneği seçtik» sorusunun yazılı cevabını üretir.",
    },
    {
      type: "h2",
      text: "Seçim sürecinde sık yapılan hatalar",
    },
    {
      type: "ul",
      items: [
        "Demoyu yalnızca yönetici ekranlarıyla değerlendirmek; müşteri portalını telefonda denememek.",
        "Ödeme kuruluşunun kart saklama hizmetini sözleşme sonrasına bırakmak.",
        "Maliyeti tek bir ay üzerinden hesaplamak; 12 ve 24 aylık abone büyümesini modele katmamak.",
        "Başarısız ödeme senaryosunu test etmeden karar vermek.",
        "Verinin dışa aktarılabilirliğini sormamak; ileride raporlama veya geçiş için ihtiyaç duyulduğunda sürpriz yaşamak.",
      ],
    },
    {
      type: "h2",
      text: "Sonuç",
    },
    {
      type: "p",
      text: "İyi bir abonelik altyapısı, bugünkü ihtiyacı karşılamanın yanında iki yıl sonra sizi kısıtlamayan altyapıdır. Entegrasyon ve ödeme bağımsızlığı geri dönüşü en zor kararlardır; bu yüzden ağırlıkları yüksek tutulmalıdır. RELY Subs; Shopify ve İkas ile hazır entegrasyon sunar, diğer e-ticaret altyapıları için API ile özel entegrasyon imkânı sağlar; kart saklama destekleyen sanal POS'unuzla tahsilat yapar ve kart verisini ödeme kuruluşunuzda bırakır. Bu kriterler üzerinden kendi değerlendirmenizi yapmak için [ürün sayfasını](/urun) ve [fiyatlandırma](/fiyatlandirma) ayrıntılarını inceleyebilir, sorularınız için [ekibimizle görüşebilirsiniz](/iletisim).",
    },
  ] satisfies BlogPostSection[],
  checklist: [
    "Platform, sanal POS, ürün sayısı ve 12 aylık abone hedefini tek sayfada yazın",
    "Abonelik siparişlerinin mağaza paneline nasıl düştüğünü demoda canlı görün",
    "Kendi sanal POS anlaşmanızın kart saklama desteğini teyit edin",
    "Ödeme kuruluşu değişirse kayıtlı kartlara ne olacağını yazılı sorun",
    "Müşteri portalını telefonda baştan sona deneyin",
    "Başarısız ödeme ve kart güncelleme akışını test ortamında çalıştırın",
    "Bildirim şablonlarının düzenlenebilirliğini ve SMS desteğini kontrol edin",
    "Abone ve sipariş verisinin dışa aktarılabildiğini doğrulayın",
    "Maliyeti 12 ve 24 aylık abone büyümesiyle modelleyin",
    "Kriterleri ağırlıklı puanlama tablosuyla ekip içinde karşılaştırın",
  ],
};
