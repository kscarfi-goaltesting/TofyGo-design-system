# Grup: belge-storybook

Kapın: 6056. Karalama klasörün: `/tmp/claude-0/s/845220281294/scratchpad/on-belge-storybook/`.

## `rontgen`

**Kurana not:** `boy: "masaustu"`. Gerçek ekranın içindeki bileşenleri `ds-…` kök sınıflarından ölç. Ada basınca sayfa açılması denemede bir bağlantıdır.

- **ad:** Ekranın röntgeni
- **ekran:** Storybook, ekranlar-soru--belge, 1280x800 ve 390x844, açık
- **sorun:** Ekranda gördüğü parçanın adını bilmeyen kişi onu bulamıyor. Harita 400 kadar yazı çipi; Ekranlar sayfası bileşenleri yalnızca yazı bağlantısı olarak veriyor. Canlı telefonun iki yanında 287'şer piksel boş duruyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/belge/yon-ekran-soru-1.png
- **oneri:** Eflatun sahnenin sol üst köşesine, 24 px içeri, 48 px yüksek bir Switch gelir: 'Parçaları göster'. Açılınca telefon kıpırdamaz. Görünen en çok yedi bileşenin köşesine 32 px koyu mor numara konur; biçimi bugünkü Parçaları çizimiyle aynıdır. Adlar iki yandaki boşluğa dizilir: 240x56 px beyaz satır, 16 px köşe, 18 px kalın ad. Satırdan numaraya 2 px koyu mor çizgi gider. Ada basınca o bileşenin sayfası açılır; numaraya basınca satırın zemini lavanta olur. Şık seçilip FeedbackBar gelince onun numarası da belirir. 390'da numara 28 px bir işarettir; basılan yer telefonun altındaki 56 px satırdır. Numaralar 280 ms'de birlikte belirir, azaltılmış harekette 150 ms'de.
- **neden:** Tasarımcı, geliştirici ve yönetici aynı ekrana bakıp aynı adı söyler. Harita'nın anlattığı bağ ilk kez gerçek ekranda görünür.
- **bedel:** Bir belge parçası ve on ekran için ad listesi. Kütüphane paketi büyümez. Risk: iç içe bileşenler kalabalık yapar; sınır bu yüzden yedi ad.
- **klon:** Önce: bugünkü Soru ekran sayfası. Sonra: aynı sayfa ve aynı canlı telefon; üstüne numara katmanı, iki yana ad satırları eklenir. İlk karede LessonProgress, QuestionHeader, AudioButton, AnswerGroup ve AnswerOption numaralanır. Cevaptan sonra FeedbackBar eklenir.
- **etki:** yüksek

## `cevaplar`

**Kurana not:** `boy: "masaustu"`. `Once` bugünkü kitap sayfasıdır.

- **ad:** Aynı haber, yedi cevap
- **ekran:** Kitap, /bilesenler/grup-acilir-katman/, Hangisini seçmeli, 1280x800 ve 390x844, açık
- **sorun:** Bölüm 1280'de 2.557, 390'da 6.168 piksellik resimsiz bir tablo. Satırlar aklınızdaki bileşenden başlıyor. Oysa kişi durumu biliyor, bileşenin adını bilmiyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/belge/hangisi-1280.png
- **oneri:** Solda 320x560 px telefon durur, içinde yetişkinin sınıf listesi. Sağda 320 px genişlikte yedi satır gelir, her biri 56 px, 8 px ara. Satırlar durumu söyler. 'Olan işi haber ver' Toast, 'Haber sayfada kalsın' Alert, 'Bütün uygulamayı ilgilendiriyor' Banner açar. 'Bir karar iste' Dialog, 'Bu iş geri alınamaz' AlertDialog açar. 'Uzun liste göster' Sheet, 'Bu butonu açıkla' Popover açar. Satıra basınca gerçek bileşen telefonda kendi hareketiyle açılır. Altında 22 px adı, tek cümle nedeni ve 48 px 'Sayfasını aç' butonu durur. Bugünkü tablo kapalı bir Accordion'a iner: 'Bütün durumlar'. 390'da telefon üstte yapışır, 300x360 px; satırlar altından kayar.
- **neden:** Karar okuyarak değil görerek verilir. Yönetici ile tasarımcı aynı haberin yedi hâlini art arda dener ve aynı adı seçer.
- **bedel:** Yedi örnek Storybook'ta hazır. Bir sahne ekranı ve seçim betiği gerekir. Önce yalnızca bu grup; işe yararsa Form ve Eylem.
- **klon:** Önce: bugünkü tablo. Sonra: aynı başlık altında telefon ve yedi satır, tablo Accordion içinde. Yedi satırın yedisi de çalışır.
- **etki:** orta

## `marka`

**Kurana not:** `boy: "masaustu"`. Üç markanın ekran görselleri `kitap/.gitbook/assets/` ve `docs/gorsel/` altında olabilir; yoksa yayındaki yapının `<kök>/marka/{kerte,pirpir}/storybook` önizlemesinden çek. `Once` kitabın ana sayfasıdır.

- **ad:** Tek düğme, üç marka
- **ekran:** Kitap ana sayfası, Önce ürüne bakın, 1280x800 ve 390x844, açık ve koyu
- **sorun:** Sistem aynı kodla üç markaya dönüşüyor. Ana sayfada marka sözü bir kez bile geçmiyor. Bunu yalnızca Storybook'taki Markalar sayfasını bulan görüyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/belge/kana-1280-01.png
- **oneri:** 'Önce ürüne bakın' başlığının sağına, 1232. piksele dayalı 48 px yüksek bir SegmentedControl gelir: TofyGo, Kerte, Pırpır. Basınca üç ekran soldan sağa 80 ms arayla yeni markaya geçer; her geçiş 280 ms. Ekranların yeri ve 379x877 px boyu değişmez. Sayfanın kendi rengi ve kapağı TofyGo kalır. Ekranların altına 16 px tek satır gelir: 'Kod aynı, değişen yalnızca marka klasörü.' Yanında Yeni marka çıkarma bağlantısı durur. Kerte ve Pırpır seçilince 'deneme markası' Badge'i görünür. 390'da seçim başlığın altında 342 px tam en durur. Azaltılmış harekette üç ekran birlikte 150 ms'de değişir.
- **neden:** Sistemin en güçlü kanıtı ilk ekranlarda, tek dokunuşla görünür. Yönetici bunu anlatıya gerek kalmadan anlar.
- **bedel:** İki marka ve üç ekran için altı görsel, koyuyla on iki. Görseller düğmeye basınca iner, ilk yük değişmez.
- **klon:** Önce: bugünkü üç ekran. Sonra: aynı üç ekran, üstünde marka seçimi. Görseller Storybook'un Markalar sayfasındaki ekranlardan alınır.
- **etki:** orta

## `kapak`

**Kurana not:** `boy: "masaustu"`. Kitabın bileşen sayfası bu turda değişti: kapak kısaldı, "Ne zaman kullanılır" ilk bölüm oldu. Öneri yalnız kapağa bileşenin kendisini koymaktır; fark küçükse `karar: "çıksın"` de.

- **ad:** Kapakta bileşenin kendisi
- **ekran:** Kitap, /bilesenler/flash-card/ ve öbür bileşen sayfaları, 1280x800 ve 390x844, açık
- **sorun:** Bileşen sayfalarının kapağı aynı dev pati; yalnızca rengi değişiyor. Kapak 403 piksel sürüyor ve bileşeni göstermiyor. 'Ne zaman kullanılır' 1280'de 1.326. pikselde başlıyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/belge/kapak-flash-card-1280.png
- **oneri:** Kapağın sağ yarısına bileşenin kendisi gelir: x 832 ile 1232, y 104 ile 424 arası, en çok 400x320 px. Pati arkada aynı tonda kalır. Ad ve cümle solda, yerinde durur. 'Grup, Platform, Kitle' üçlüsü tek satıra iner. Kapağın hemen altında 664 px genişlikte beyaz kart durur: solda 'Kullanın', sağda 'Yerine başkası'. Cümleler Storybook'takilerle aynıdır, yazı 18 px. 'Canlı örnek' başlığı bu karttan sonra gelir. 390'da bileşen adın altında 342x220 px olur, kartın iki sütunu alt alta iner. 'Kullanın' başlığı 844 pikselin içinde kalır. Kapaktaki bileşen kendiliğinden oynamaz; dokununca bir kez oynar.
- **neden:** Her sayfa kendi yüzünü alır; menüden gelen doğru yerde olduğunu okumadan anlar. Kullanma kararı ilk ekranda verilir.
- **bedel:** Kapak şablonu tek yerde; 140 sayfa birlikte değişir. Görseller ve cümleler hazır. Risk: Table ve Footer gibi geniş parçalara sığdırma kuralı gerekir.
- **klon:** Önce: FlashCard sayfasının ilk ekranı. Sonra: aynı sayfa, kapakta kart ve altında karar kartı. Yanına Table ile SpeakButton da konur; kuralın tuttuğu görülür.
- **etki:** orta
