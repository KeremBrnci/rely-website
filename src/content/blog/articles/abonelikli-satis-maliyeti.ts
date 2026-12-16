import type { BlogPostSection } from "@/content/blog/types";

export const articleBody = {
  sections: [
    {
      type: "p",
      text: "«Abonelikli satış bize kaça mal olur?» sorusunun tek bir cevabı yoktur; cevap ürününüzün fiyatına, kargo anlaşmanıza, abone sayınıza ve teklifinize göre değişir. Yine de maliyetin hangi kalemlerden oluştuğu ve bu kalemlerin ölçekle nasıl davrandığı nettir. Bu yazıda abonelikli satışın maliyet kalemlerini tek tek ele alıyor, ardından üç farklı ölçekteki varsayımsal bir marka için sipariş başı ve aylık hesap yapıyoruz. Yazıdaki tüm rakamlar örnek varsayımlardır; herhangi bir sağlayıcının fiyatını veya piyasa ortalamasını temsil etmez. Kendi rakamlarınızı yerleştirerek aynı hesabı tekrar edebilirsiniz.",
    },
    {
      type: "h2",
      text: "Abonelikli satışın maliyet kalemleri",
    },
    {
      type: "p",
      text: "Maliyetleri iki gruba ayırmak hesabı kolaylaştırır: her siparişte tekrar eden değişken maliyetler ve abone sayısından bağımsız ya da kademeli artan sabit maliyetler.",
    },
    {
      type: "table",
      caption: "Maliyet kalemleri ve davranışları",
      headers: ["Kalem", "Türü", "Neye bağlı?"],
      rows: [
        ["Ürün maliyeti", "Değişken", "Üretim veya tedarik maliyeti"],
        ["Abonelik indirimi", "Değişken", "Liste fiyatına uygulanan oran"],
        ["Ödeme komisyonu", "Değişken", "Tahsil edilen tutar ve sözleşme oranınız"],
        ["Kargo", "Değişken", "Desi, bölge, kargo anlaşmanız"],
        ["Paketleme ve depo işçiliği", "Değişken", "Sipariş başı malzeme ve iş süresi"],
        ["Abonelik yazılımı", "Sabit ve/veya değişken", "Sağlayıcının fiyat modeli"],
        ["Entegrasyon", "Tek seferlik veya amortize", "Hazır entegrasyon ya da özel geliştirme"],
        ["Operasyon ve destek", "Kademeli sabit", "Abone sayısı ve otomasyon düzeyi"],
        ["Müşteri edinme", "Yeni abone başına", "Reklam, kampanya, ilk sipariş teşviki"],
      ],
    },
    {
      type: "h3",
      text: "Abonelik yazılımı",
    },
    {
      type: "p",
      text: "Abonelik yazılımlarında yaygın fiyat modelleri sabit aylık ücret, ciroya bağlı pay, sipariş başı ücret ya da bunların birleşimidir. Modeller karşılaştırılırken liste fiyatından önemli olan şu sorudur: Ciroya bağlı pay hangi ciroya uygulanıyor? Yalnızca abonelik cirosuna uygulanan bir pay ile mağazanın tüm cirosuna uygulanan bir pay, aynı oranla bile çok farklı tutarlar üretir. RELY Subs'ın ücretlendirmesi yalnızca RELY üzerinden oluşan abonelik cirosuna uygulanır, mağazanızdaki tek seferlik siparişler hesaba girmez; güncel ücret yapısı [fiyatlandırma sayfasında](/fiyatlandirma) yer alıyor.",
    },
    {
      type: "h3",
      text: "Entegrasyon",
    },
    {
      type: "p",
      text: "Mağaza platformunuz için hazır bir entegrasyon varsa bu kalem çoğunlukla ekibinizin kurulum ve test için ayırdığı birkaç günlük zamandan ibarettir. Hazır entegrasyon yoksa ya da aboneliği kendi yazılımınızla kurmayı seçerseniz maliyet büyür ve tek seferlik olmaktan çıkar; çünkü geliştirilen yapının bakımı da sürer. Bir örnek: Varsayımsal olarak 300.000 TL'lik özel geliştirme 24 aya yayıldığında aylık 12.500 TL'lik bir maliyet anlamına gelir; buna bakım ve hata giderme süresi dahil değildir.",
    },
    {
      type: "h3",
      text: "Ödeme komisyonları",
    },
    {
      type: "p",
      text: "Abonelik tahsilatları, ödeme kuruluşunuzla yaptığınız sözleşmedeki oranlar üzerinden komisyona tabidir. Oranlar firmaya, işlem hacmine ve kart tipine göre değiştiği için aşağıdaki hesaplarda %3 örnek oran kullanıyoruz; kendi sözleşme oranınızı yerine koyun. Kendi sanal POS anlaşmanızla çalışabilmek, bu kalemi ayrıca pazarlık edebilmenizi sağlar. Başarısız tahsilatlar da dolaylı bir ödeme maliyetidir; bu kayıp [başarısız ödemeler yazısında](/blog/basarisiz-odemeler-gelir-kaybi) ayrıca ele alındı.",
    },
    {
      type: "h3",
      text: "Lojistik ve paketleme",
    },
    {
      type: "p",
      text: "Fiziksel ürün aboneliğinde genellikle en büyük değişken kalem kargodur. Abonelikte sipariş hacmi önceden görülebildiği için kargo firmasıyla hacim bazlı görüşme yapma imkânı doğar; buna karşın ücretsiz kargo vaadi tüm maliyeti markaya yükler. Paketleme malzemesi ve depoda sipariş başına harcanan işçilik de her teslimatta tekrar eder. Kargo kararlarının kârlılığa etkisini [indirim, teslimat sıklığı ve kargo stratejisi](/blog/abonelik-indirim-teslimat-kargo-stratejisi) yazısında senaryolarla inceledik.",
    },
    {
      type: "h3",
      text: "Operasyon ve destek",
    },
    {
      type: "p",
      text: "Abonelik başladığında yeni işler doğar: değişiklik talepleri, reddedilen kartlar, teslimat soruları, iptal talepleri. Bu işlerin ne kadarının otomatik yürüdüğü (müşteri portalı, otomatik yeniden deneme, bildirimler) operasyon maliyetini belirler. Manuel bir yapıda bu maliyet abone sayısıyla doğrusal artar; manuel iş yükünün nasıl büyüdüğünü [tekrarlayan ödeme ile abonelik platformu farkları](/blog/tekrarlayan-odeme-ve-abonelik-platformu) yazısında örnek hesapla gösterdik.",
    },
    {
      type: "h3",
      text: "İndirim ve müşteri edinme",
    },
    {
      type: "p",
      text: "Abonelik indirimi muhasebede çoğu zaman ayrı bir gider satırı olarak görünmez; ancak her siparişte liste fiyatından vazgeçtiğiniz tutardır ve en büyük maliyet kalemlerinden biri olabilir. Müşteri edinme maliyeti ise abonelikte tek seferlik satışa göre farklı okunur: Bir abone kazanmak için harcanan tutar, abonenin kaç ay kalacağına göre geri kazanılır. Bu nedenle edinme maliyetini her zaman sipariş başı katkıyla birlikte değerlendirmek gerekir.",
    },
    {
      type: "h2",
      text: "Sipariş başı hesap: örnek bir abonelik ürünü",
    },
    {
      type: "p",
      text: "Varsayımsal bir takviye markası düşünelim. Hesabı basit tutmak için tüm tutarları KDV hariç net değerler olarak alıyoruz ve aboneler ayda bir teslimat alıyor.",
    },
    {
      type: "table",
      caption: "Sipariş başı katkı hesabı (tüm değerler varsayımdır, KDV hariç)",
      headers: ["Kalem", "Varsayım", "Tutar (TL)"],
      rows: [
        ["Liste fiyatı", "Ürünün tek seferlik satış fiyatı", "500,00"],
        ["Abonelik indirimi", "%10", "−50,00"],
        ["Abonelik satış fiyatı", "", "450,00"],
        ["Ürün maliyeti", "Liste fiyatının %30'u", "−150,00"],
        ["Ödeme komisyonu", "Örnek oran %3 (450 TL üzerinden)", "−13,50"],
        ["Kargo", "Varsayımsal anlaşma tutarı", "−80,00"],
        ["Paketleme malzemesi", "", "−12,00"],
        ["Depo işçiliği", "", "−10,00"],
        ["Sipariş başı katkı", "Yazılım, operasyon ve edinme öncesi", "184,50"],
      ],
    },
    {
      type: "p",
      text: "Bu ürün için her abonelik siparişi, sabit giderler ve müşteri edinme maliyeti öncesinde 184,50 TL katkı bırakıyor. Şimdi aynı ürünü üç farklı ölçekte düşünelim.",
    },
    {
      type: "h2",
      text: "Üç ölçekte aylık maliyet senaryosu",
    },
    {
      type: "p",
      text: "Aşağıdaki senaryolarda yazılım ve operasyon tutarları tamamen varsayımsaldır; herhangi bir sağlayıcının fiyatı değildir. Amaç, sabit maliyetlerin abone sayısı arttıkça sipariş başına nasıl dağıldığını göstermektir.",
    },
    {
      type: "table",
      caption: "Aylık senaryo karşılaştırması (varsayımsal)",
      headers: ["Kalem", "Küçük marka", "Orta ölçek", "Büyük marka"],
      rows: [
        ["Aktif abone (= aylık sipariş)", "150", "1.000", "5.000"],
        ["Toplam sipariş katkısı (× 184,50 TL)", "27.675 TL", "184.500 TL", "922.500 TL"],
        ["Yazılım (varsayım)", "−8.000 TL", "−20.000 TL", "−60.000 TL"],
        ["Operasyon ve destek ek maliyeti (varsayım)", "−5.000 TL", "−25.000 TL", "−90.000 TL"],
        ["Aylık katkı", "14.675 TL", "139.500 TL", "772.500 TL"],
        ["Sipariş başı net katkı", "≈ 97,83 TL", "139,50 TL", "154,50 TL"],
      ],
    },
    {
      type: "p",
      text: "Küçük ölçekte sabit maliyetler sipariş başı katkının neredeyse yarısını tüketiyor; büyük ölçekte bu pay belirgin biçimde düşüyor. Bu tablo iki pratik sonuç verir: Pilot döneminde sipariş başı net katkı düşük görünebilir ve bu tek başına modelin çalışmadığı anlamına gelmez. Öte yandan sabit maliyeti yüksek bir yapı, küçük bir markanın pilotunu baştan zarara sokabilir; bu yüzden fiyat modelinin ölçeğinize uyması önemlidir.",
    },
    {
      type: "h2",
      text: "Müşteri edinme maliyeti kaç ayda geri döner?",
    },
    {
      type: "p",
      text: "Yeni bir abone kazanmanın maliyetinin varsayımsal olarak 350 TL olduğunu düşünelim. Bu tutarın kaç siparişte geri kazanılacağı, sipariş başı net katkıya bölünerek bulunur:",
    },
    {
      type: "ul",
      items: [
        "Küçük marka: 350 ÷ 97,83 ≈ 3,6 sipariş. Abone dördüncü teslimatı almadan iptal ederse edinme maliyeti geri dönmez.",
        "Orta ölçek: 350 ÷ 139,50 ≈ 2,5 sipariş.",
        "Büyük marka: 350 ÷ 154,50 ≈ 2,3 sipariş.",
      ],
    },
    {
      type: "p",
      text: "Bu hesap, abonelikte asıl maliyet riskinin erken iptal olduğunu gösterir. İlk üç dört ayda iptal eden abone, kazanılması için harcanan tutarı geri getirmez. Abone ömrünü uzatmanın yolları için [müşteri yaşam boyu değeri (LTV)](/blog/ltv-nasil-artirilir) ve [abonelik iptallerini azaltma](/blog/churn-azaltma-10-yol) yazılarına bakabilirsiniz.",
    },
    {
      type: "h3",
      text: "İlk sipariş indirimi bir edinme maliyetidir",
    },
    {
      type: "p",
      text: "Aynı örnekte ilk siparişe %10 yerine %25 indirim uygulandığını varsayalım. İlk siparişin fiyatı 375 TL'ye iner, komisyon 11,25 TL olur ve ilk sipariş katkısı 375 − 150 − 11,25 − 80 − 12 − 10 = 111,75 TL'ye düşer. Fark 184,50 − 111,75 = 72,75 TL'dir. Bu tutar pazarlama bütçesinde görünmese de her yeni abonenin edinme maliyetine eklenmelidir: 350 TL'lik edinme maliyeti fiilen 422,75 TL'ye çıkar.",
    },
    {
      type: "h2",
      text: "Duyarlılık: hangi kalem katkıyı en çok değiştirir?",
    },
    {
      type: "p",
      text: "Aynı sipariş başı hesapta yalnızca bir kalemi değiştirerek katkının nasıl etkilendiğine bakmak, nereye odaklanmanız gerektiğini gösterir.",
    },
    {
      type: "table",
      caption: "Tek kalem değişikliğinin sipariş başı katkıya etkisi (başlangıç: 184,50 TL)",
      headers: ["Değişiklik", "Yeni katkı", "Fark"],
      rows: [
        ["Abonelik indirimi %10 → %15", "160,25 TL", "−24,25 TL"],
        ["Kargo 80 TL → 100 TL", "164,50 TL", "−20,00 TL"],
        ["Ödeme komisyonu %3 → %3,5", "182,25 TL", "−2,25 TL"],
        ["Paketleme 12 TL → 8 TL", "188,50 TL", "+4,00 TL"],
        ["İki aylık ürünü tek pakette gönderme", "230,50 TL (aylık eşdeğer)", "+46,00 TL"],
      ],
    },
    {
      type: "p",
      text: "Bu örnekte indirim oranı ve kargo, ödeme komisyonundaki küçük farklardan çok daha belirleyici. Son satırın hesabı şöyle: İki aylık ürün 900 TL'ye tek pakette gönderiliyor ve ağırlaşan paket için kargonun 80 TL'den 90 TL'ye çıktığı varsayılıyor. İki aylık katkı 900 − 300 (ürün) − 27 (komisyon) − 90 (kargo) − 12 (paketleme) − 10 (işçilik) = 461 TL, aylık eşdeğeri 230,50 TL'dir. Bu kazanç gerçektir ancak bedeli vardır: Müşteri daha yüksek tutarı tek seferde öder ve ürünü daha uzun süre stokta tutar. Bu nedenle uzun aralıklı teslimatı zorunlu değil, seçenek olarak sunmak daha güvenlidir.",
    },
    {
      type: "h2",
      text: "Tek seferlik satışla karşılaştırırken dikkat edilmesi gerekenler",
    },
    {
      type: "p",
      text: "Abonelik maliyetini tek seferlik satışla karşılaştırırken yalnızca indirimi hesaba katıp «abonelik marjımızı düşürüyor» sonucuna varmak yaygın bir hatadır. Tek seferlik satışta tekrar eden her sipariş için yeniden reklam, e-posta kampanyası veya indirim kodu harcanır; abonelikte bu tekrar satın alma maliyeti büyük ölçüde ortadan kalkar. Doğru karşılaştırma, aynı müşterinin 12 ay boyunca iki modelde bıraktığı toplam katkıdır. Bu bakış açısını [reklam yerine mevcut müşteri değeri](/blog/reklam-yerine-mevcut-musteri-degeri) yazısında ayrıntılı tartıştık.",
    },
    {
      type: "h2",
      text: "Kendi hesabınızı yaparken",
    },
    {
      type: "ul",
      items: [
        "Tüm tutarları aynı vergi varsayımıyla (KDV dahil ya da hariç) hesaplayın.",
        "Kargo için ortalama değil, en çok gönderim yaptığınız desi ve bölgeye göre tutarı kullanın.",
        "Yazılım maliyetini 150, 1.000 ve 5.000 abone gibi en az üç ölçekte hesaplayın; fiyat modelinin büyüdükçe nasıl davrandığını görün.",
        "İlk sipariş indirimini edinme maliyetine ekleyin.",
        "Edinme maliyetinin kaç siparişte geri döndüğünü hesaplayın ve bunu ilk aylardaki iptal oranınızla karşılaştırın.",
        "Hesabı aylık [MRR raporunuzla](/blog/mrr-tekrarlayan-gelir-hesaplama) aynı abone tanımı üzerinden yapın.",
      ],
    },
    {
      type: "h2",
      text: "Sonuç",
    },
    {
      type: "p",
      text: "Abonelikli satışın maliyeti, yazılım faturasından çok daha geniştir: indirim, kargo, operasyon ve edinme maliyeti birlikte değerlendirilmelidir. Örnek hesapların gösterdiği iki şey var: Sabit maliyetlerin ağırlığı ölçekle azalır ve edinme maliyetinin geri dönmesi abonenin ilk birkaç ayı geçmesine bağlıdır. Altyapı seçerken maliyetin yanında bakmanız gereken diğer kriterler için [abonelik altyapısı seçim rehberine](/blog/abonelik-altyapisi-secme-rehberi), RELY Subs'ın ücret yapısı için [fiyatlandırma sayfasına](/fiyatlandirma) göz atabilirsiniz.",
    },
  ] satisfies BlogPostSection[],
  checklist: [
    "Maliyet kalemlerini değişken ve sabit olarak iki gruba ayırın",
    "Kendi ürününüz için sipariş başı katkı tablosunu KDV varsayımını sabitleyerek çıkarın",
    "Ödeme komisyonu için sözleşmenizdeki gerçek oranı kullanın",
    "Yazılım maliyetini en az üç abone ölçeğinde hesaplayın",
    "Ciroya bağlı payların hangi ciroya uygulandığını sağlayıcıya sorun",
    "İlk sipariş indirimini müşteri edinme maliyetine ekleyin",
    "Edinme maliyetinin kaç siparişte geri döndüğünü hesaplayın",
    "İndirim oranı ve kargo için duyarlılık tablosu hazırlayın",
    "Tek seferlik ve abonelik modelini 12 aylık müşteri katkısıyla karşılaştırın",
  ],
};
