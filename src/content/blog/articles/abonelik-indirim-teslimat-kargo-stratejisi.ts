import type { BlogPostSection } from "@/content/blog/types";

export const articleBody = {
  sections: [
    {
      type: "p",
      text: "Abonelik teklifinin üç ayarı birbirine bağlıdır: indirim oranı, teslimat sıklığı ve kargo kuralı. İndirimi artırdığınızda kargo bedelini karşılama payınız azalır; sıklığı kısalttığınızda her ay daha fazla paket gönderirsiniz; ücretsiz kargo vaat ettiğinizde indirime ayıracağınız bütçe küçülür. Bu yazı üç kararı tek bir kârlılık hesabı içinde nasıl vereceğinizi örneklerle anlatıyor. Maliyet kalemlerinin tamamını görmek isterseniz [abonelikli satış maliyeti](/blog/abonelikli-satis-maliyeti) yazısı bu hesabın genişletilmiş halidir; indirimin neden tek başına bir abonelik değeri olmadığını ise [tek seferlik satıştan tekrarlayan gelire geçiş](/blog/tek-seferlik-satistan-tekrarlayan-gelire-gecis) rehberinde tartıştık.",
    },
    {
      type: "h2",
      text: "Önce tüketim sıklığını ölçün",
    },
    {
      type: "p",
      text: "Teslimat sıklığı bir pazarlama tercihi değil, ürünün tükenme süresinden türetilen bir değerdir. Sıklık tüketimden kısa olursa müşterinin elinde ürün birikir; birikmiş stok, iptal ve erteleme taleplerinin en yaygın nedenlerinden biridir. Sıklık tüketimden uzun olursa müşteri arada ürünü başka bir yerden alır ve abonelik anlamını yitirir.",
    },
    {
      type: "p",
      text: "Tükenme süresini iki yoldan hesaplayabilirsiniz. Birincisi kullanım miktarı: 500 g çekirdek kahve, günde 30 g kahve kullanan bir hanede yaklaşık 17 gün, günde 15 g kullanan bir hanede yaklaşık 33 gün yeter. İkincisi sipariş geçmişi: Aynı ürünü birden fazla kez alan müşterilerin iki siparişi arasındaki gün sayısının medyanı, gerçek tüketim ritmini gösterir. İki yöntemin sonucu birbirinden uzaksa sipariş verisine öncelik verin; müşteriler önerilen kullanım miktarına her zaman uymaz.",
    },
    {
      type: "p",
      text: "Birikme etkisini somutlaştıralım: Tükenme süresi 40 gün olan bir ürünü aylık gönderdiğinizde her teslimatta müşterinin elinde yaklaşık 10 günlük ürün fazlası kalır. Üçüncü ayın sonunda bu fazla bir aylık tüketime ulaşır ve müşteri «zaten evde var» diyerek aboneliği iptal etmeyi düşünür. Böyle bir ürün için 6 haftalık bir sıklık seçeneği, aylık teslimattan daha az sipariş üretse de daha uzun süren bir abonelik sağlayabilir.",
    },
    {
      type: "table",
      caption: "Tükenme süresine göre örnek sıklık seçenekleri",
      headers: ["Ortalama tükenme süresi", "Önerilebilecek seçenekler", "Not"],
      rows: [
        ["2–3 hafta", "2 haftada bir, 3 haftada bir", "Kargo maliyeti sık tekrarlar; sepet büyüklüğü kritik."],
        ["4–5 hafta", "4 haftada bir, ayda bir", "Çoğu tüketim ürünü için varsayılan aralık."],
        ["6–8 hafta", "6 haftada bir, 2 ayda bir", "Aylık teslimat stok birikimine yol açabilir."],
        ["8 haftadan uzun", "2 ayda bir, 3 ayda bir", "Hatırlatma bildirimleri ve ön ödemeli plan daha önemli hale gelir."],
      ],
    },
    {
      type: "h2",
      text: "Sıklık seçeneklerini sınırlı tutun",
    },
    {
      type: "p",
      text: "Her ürün için beş altı sıklık seçeneği sunmak esneklik gibi görünse de müşterinin kararını zorlaştırır ve depo planlamasını dağıtır. Genellikle iki, en fazla üç seçenek yeterlidir: tükenme süresine en yakın olan varsayılan seçenek ve bir kısa, bir uzun alternatif. Asıl esnekliği sıklık listesinden değil, müşterinin bir sonraki teslimatı öne alabilmesinden veya erteleyebilmesinden sağlayın. Müşteri portalında tarih değiştirme ve duraklatma seçenekleri olduğunda «yanlış sıklığı seçtim» kaynaklı iptaller azalır; bu konuda [abonelik yönetimi](/ozellikler/abonelik-yonetimi) ve [duraklatma ve iptal](/ozellikler/duraklatma-iptal) özelliklerine bakabilirsiniz.",
    },
    {
      type: "h2",
      text: "Abonelik indirim oranı nasıl belirlenir?",
    },
    {
      type: "p",
      text: "İndirim oranını rakiplerin oranına bakarak değil, sipariş başına kalmasını istediğiniz minimum katkıdan geriye doğru hesaplamak gerekir. Aşağıdaki örnekte tüm rakamlar varsayımdır ve KDV hariç net tutarlarla çalışılmıştır: 500 g kahvenin liste fiyatı 400 TL, ürün maliyeti 140 TL, ödeme komisyonu örnek oran olarak %3, kargo 70 TL, paketleme ve depo işçiliği toplam 20 TL.",
    },
    {
      type: "table",
      caption: "İndirim oranına göre sipariş başı katkı (varsayımsal kahve aboneliği)",
      headers: ["İndirim", "Abonelik fiyatı", "Komisyon (%3)", "Sipariş başı katkı"],
      rows: [
        ["%0", "400 TL", "12,00 TL", "158,00 TL"],
        ["%5", "380 TL", "11,40 TL", "138,60 TL"],
        ["%10", "360 TL", "10,80 TL", "119,20 TL"],
        ["%15", "340 TL", "10,20 TL", "99,80 TL"],
        ["%20", "320 TL", "9,60 TL", "80,40 TL"],
      ],
    },
    {
      type: "p",
      text: "Katkı hesabı: abonelik fiyatı − ürün maliyeti (140) − komisyon − kargo (70) − paketleme ve işçilik (20). Marka sipariş başına en az 100 TL katkı bırakmak istiyorsa %15 indirim sınırdadır; %20 indirim bu hedefin altında kalır. Bu sınırı belirledikten sonra soru «ne kadar indirim verebiliriz» değil, «bu bütçeyi indirim olarak mı, ücretsiz kargo olarak mı, ilk sipariş teşviki olarak mı kullanmalıyız» olur.",
    },
    {
      type: "h3",
      text: "İndirimi neyle karşılaştırmalısınız?",
    },
    {
      type: "p",
      text: "Abonelik indirimini kayıp olarak görmeden önce tek seferlik satışta aynı müşteriyi tekrar sipariş vermeye ikna etmenin maliyetine bakın: hatırlatma kampanyaları, yeniden hedefleme reklamları, tekrar siparişe verilen indirim kodları. Varsayımsal olarak tek seferlik bir müşterinin her tekrar siparişi size ortalama 40 TL pazarlama maliyetine mal oluyorsa, 360 TL'lik abonelik fiyatındaki %10 indirim (40 TL) bu maliyetin yerini alır ve üstüne teslimatı öngörülebilir hale getirir. Kendi tekrar sipariş maliyetinizi bilmiyorsanız önce onu ölçün; indirim tartışmasının referans noktası budur.",
    },
    {
      type: "h3",
      text: "Kalıcı indirim mi, kademeli indirim mi?",
    },
    {
      type: "ul",
      items: [
        "Kalıcı indirim: Her siparişte aynı oran. Anlaşılması en kolay yapıdır; ancak indirim bütçesi aboneliğin tüm ömrü boyunca harcanır.",
        "Sadakate bağlı artan indirim: Örneğin ilk üç sipariş %5, sonrası %10. Erken iptali caydırır, ancak koşulların açık yazılması gerekir.",
        "Ön ödemeli planda daha yüksek indirim: Birkaç dönemin ödemesini peşin alarak nakit akışını öne çektiğiniz için daha yüksek indirim karşılanabilir. Ön ödemeli planların abone değerine etkisini [müşteri yaşam boyu değeri](/blog/ltv-nasil-artirilir) yazısında ele aldık.",
      ],
    },
    {
      type: "h2",
      text: "İlk sipariş indirimi: ne kadar ve hangi koşulla?",
    },
    {
      type: "p",
      text: "İlk sipariş indirimi bir müşteri edinme harcamasıdır ve öyle bütçelenmelidir. Yukarıdaki örnekte ilk siparişe %30 indirim verildiğinde fiyat 280 TL'ye, komisyon 8,40 TL'ye iner ve ilk sipariş katkısı 280 − 140 − 8,40 − 70 − 20 = 41,60 TL olur. Kalıcı %10 indirimli siparişin katkısı 119,20 TL olduğuna göre, bu kampanya her yeni abone için 77,60 TL ek edinme maliyeti demektir.",
    },
    {
      type: "p",
      text: "Derin ilk sipariş indirimlerinin bilinen riski, indirimi alıp ilk yenilemeden önce iptal eden müşterilerdir. Riski yönetmenin birkaç yolu var:",
    },
    {
      type: "ul",
      items: [
        "İndirimi yalnızca ilk siparişe ve yalnızca abonelik siparişine uygulanacak şekilde sınırlayın; tek seferlik siparişlerde kullanılamasın.",
        "İndirimin bir kısmını ikinci siparişe kaydırın: örneğin ilk siparişte %15, ikinci siparişte %15.",
        "Derin indirim yerine ilk teslimata küçük bir hediye ürün ekleyin; maliyeti sabit ve öngörülebilirdir.",
        "Kampanyaları kişi başı kullanım limiti ve tarih aralığıyla sınırlayın.",
        "Kampanya etkisini ilk sipariş sayısıyla değil, ikinci ve üçüncü yenilemeye kalan abone oranıyla ölçün.",
      ],
    },
    {
      type: "p",
      text: "RELY Subs'ta indirim kodları yalnızca ilk siparişe veya yalnızca aboneliğe uygulanacak şekilde, kullanım limitleri ve tarih aralığıyla tanımlanabilir; ayrıntılar [hediye çekleri](/ozellikler/hediye-cekleri) sayfasında. İlk abone kazanımında teklif kurgusunun genel çerçevesi için [abonelik modelinde ilk 1000 müşteri](/blog/abonelik-ilk-1000-musteri) yazısına bakabilirsiniz.",
    },
    {
      type: "h2",
      text: "Ücretsiz kargo baremi nasıl belirlenir?",
    },
    {
      type: "p",
      text: "Türkiye'de e-ticaret müşterisi ücretsiz kargo baremine alışkındır; abonelik teklifinde kargonun nasıl ele alındığı, indirim oranı kadar görünür bir karardır. Dört yaygın yaklaşım var:",
    },
    {
      type: "table",
      caption: "Abonelikte kargo yaklaşımları",
      headers: ["Yaklaşım", "Avantaj", "Risk"],
      rows: [
        [
          "Tüm abonelik siparişlerinde ücretsiz kargo",
          "Basit ve güçlü bir mesaj; tek seferlik siparişten net ayrışır.",
          "Düşük tutarlı ürünlerde kargo, katkının büyük kısmını tüketir.",
        ],
        [
          "Abonelik sepeti için ayrı, daha düşük barem",
          "Müşteriyi sepete ikinci ürün eklemeye teşvik eder.",
          "Barem tek ürün fiyatının hemen üstündeyse müşteri cezalandırılmış hisseder.",
        ],
        [
          "Sabit, indirimli kargo bedeli",
          "Kargo maliyetinin bir kısmı geri kazanılır.",
          "Her siparişte görünen bir ek ücret, iptal gerekçesi olabilir.",
        ],
        [
          "Yalnızca ön ödemeli veya uzun aralıklı planlarda ücretsiz kargo",
          "Gönderi sayısı azaldığı için maliyet kontrol altında kalır.",
          "Aylık plan seçen müşteri için teklif zayıf kalabilir.",
        ],
      ],
    },
    {
      type: "p",
      text: "Baremi belirlerken pratik bir kural: Abonelik baremi, en çok satılan abonelik ürününüzün abonelik fiyatının altında ya da çok üzerinde olmalı. Örneğin tek seferlik siparişlerde barem 500 TL iken abonelikte 350 TL'lik bir barem, 360 TL'lik kahve aboneliğini otomatik olarak ücretsiz kargoya taşır. Barem 400 TL olursa abonelerin büyük kısmı her ay kargo öder ve bu, teklifin en zayıf noktası haline gelir.",
    },
    {
      type: "h3",
      text: "Aynı ekonomiye yakın iki farklı teklif",
    },
    {
      type: "p",
      text: "İndirim ve kargo arasındaki bütçe aktarımını aynı varsayımlarla karşılaştıralım. Komisyon müşterinin ödediği toplam tutar üzerinden hesaplanmıştır.",
    },
    {
      type: "table",
      caption: "İndirim ve kargo bütçesinin farklı dağılımı (varsayımsal)",
      headers: ["Kalem", "Teklif A: %15 indirim + 49 TL kargo", "Teklif B: %5 indirim + ücretsiz kargo"],
      rows: [
        ["Müşterinin ödediği", "340 + 49 = 389 TL", "380 TL"],
        ["Komisyon (%3)", "11,67 TL", "11,40 TL"],
        ["Ürün, kargo, paketleme ve işçilik", "140 + 70 + 20 = 230 TL", "230 TL"],
        ["Sipariş başı katkı", "147,33 TL", "138,60 TL"],
      ],
    },
    {
      type: "p",
      text: "İki teklif arasında katkı farkı yaklaşık 8,73 TL, müşterinin ödediği tutardaki fark 9 TL'dir. Ekonomik olarak birbirine yakın bu iki teklifin müşteri gözündeki etkisi ise farklıdır: B teklifi her ay görünen bir ek ücret içermez. Hangisinin daha iyi çalıştığı ürün ve kitleye göre değişir; bu yüzden karar varsayımla değil, aynı dönemde karşılaştırmalı test ve ikinci yenilemeye kalma oranıyla verilmelidir.",
    },
    {
      type: "h2",
      text: "Kârlılık dengesi: üç ayarı birlikte yönetmek",
    },
    {
      type: "ul",
      items: [
        "Sipariş başı minimum katkıyı belirleyin; indirim, ilk sipariş teşviki ve kargo bu sınırın içinde kalsın.",
        "Teslimat sıklığını tükenme süresinden türetin; sıklığı satışı artırmak için kısaltmayın.",
        "Kısa aralıklı teslimatlarda sepet büyüklüğünü artırın: paketler veya ikinci ürün eklemeyi kolaylaştıran seçenekler kargonun sipariş başı ağırlığını düşürür.",
        "Aynı anda tek bir değişkeni test edin; indirim ve kargoyu birlikte değiştirirseniz hangi değişikliğin sonucu etkilediğini ayırt edemezsiniz.",
        "Başarıyı ilk sipariş sayısıyla değil, sipariş başı katkı × abonenin ortalama sipariş sayısı ile ölçün.",
      ],
    },
    {
      type: "h2",
      text: "Sık yapılan hatalar",
    },
    {
      type: "ul",
      items: [
        "İndirim oranını rakiplerden kopyalamak; kendi kargo ve ürün maliyetinizle hesaplamamak.",
        "Tükenme süresinden kısa bir varsayılan sıklık seçip stok birikimine yol açmak.",
        "Abonelik baremini tek ürün fiyatının hemen üstüne koymak.",
        "İlk sipariş indirimini pazarlama bütçesine yazmamak.",
        "Kampanya sonrası fiyat değişikliğini müşteriye önceden bildirmemek; ilk tam fiyatlı yenileme iptal dalgasına dönüşebilir. Bu dönemi yönetmek için [abonelik iptallerini azaltmanın 10 yolu](/blog/churn-azaltma-10-yol) yazısına bakabilirsiniz.",
      ],
    },
    {
      type: "h2",
      text: "Sonuç",
    },
    {
      type: "p",
      text: "İndirim, teslimat sıklığı ve kargo kararlarını ayrı ayrı vermek, teklifin bir yerinde kârlılığın sessizce erimesine neden olur. Önce tükenme süresini ölçün, sonra sipariş başı minimum katkıyı belirleyin ve indirim ile kargo bütçesini bu sınırın içinde paylaştırın. RELY Subs'ta her ürün için sıklık ve indirim oranı plan bazında tanımlanır; plan kurgusunun ayrıntıları [abonelik planları](/ozellikler/abonelik-planlari) sayfasında. Sektöre özgü örnekler için [kahve](/sektorler/kahve) ve [pet maması](/sektorler/pet-mamasi) abonelik sayfalarına da göz atabilirsiniz.",
    },
  ] satisfies BlogPostSection[],
  checklist: [
    "Her abonelik ürünü için tükenme süresini kullanım miktarı ve sipariş verisiyle hesaplayın",
    "Ürün başına en fazla üç sıklık seçeneği tanımlayın",
    "Sipariş başı minimum katkı hedefini yazılı belirleyin",
    "İndirim oranlarını %5 aralıklarla katkı tablosunda karşılaştırın",
    "Tek seferlik müşterinin tekrar sipariş maliyetini ölçün",
    "İlk sipariş indirimini müşteri edinme bütçesine ekleyin",
    "İndirim kodlarını yalnızca ilk sipariş ve yalnızca abonelik koşuluyla sınırlayın",
    "Abonelik kargo baremini en çok satan abonelik ürününün fiyatına göre konumlandırın",
    "Kampanya başarısını ikinci ve üçüncü yenilemeye kalma oranıyla ölçün",
  ],
};
