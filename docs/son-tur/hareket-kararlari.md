# Hareket kararları

Matriste hareketi "Yok" yazan 38 bileşenin kararı burada. Ardından dokunuş, açılan katmanlar, listeler ve Tofy'nin hareketleri gelir. Süreler, eğriler ve bütçeler: [0011](../decisions/0011-hareket-ve-tofy.md).

## Kural

Her hareket dört işten birini yapar: dokunuşu onaylar, değişeni gösterir, nereden geldiğini anlatır ya da bir başarıyı kutlar. Hiçbirini yapmayan parça durur.

1. Sayfayla ya da kabıyla gelen parça durur. Sonradan tek başına gelen parça hareketle gelir ve geldiği yoldan gider.
2. Yazının yerine yazı gelince eskisi hemen kalkar. İki cümle hiçbir karede üst üste binmez.
3. Çıkan parça yerini o anda boşaltır, kalanlar yeni yerlerine kayar. Hiçbir satır zıplamaz.
4. Yarıda kesilen hareket başa sarmaz, bulunduğu yerden döner.
5. Süre ve eğri token'dan gelir. Yalnızca `transform` ve `opacity` oynar. `settle` yalnızca konum, dönme ve boyuttadır.
6. Azaltılmış harekette hiçbir şey yol almaz, son durum 150 ms'de belirir.

Bu kuralların ortak kodu web'de `internal/moving.ts` ve `internal/overlay.tsx`, native'de `internal/moving.tsx` ve `internal/overlay.tsx` içindedir. Bileşen kendi hareketini yazmaz, oradan alır.

## 38 bileşen

13'ü durur, 25'i oynar. "Kodda vardı" yazan satırda hareket zaten vardı, matris yanlış söylüyordu.

| Bileşen | Karar | Ne | Neden | Token |
|---|---|---|---|---|
| Heading | Durur | Başlık yerindedir | Okunan başlık kıpırdamaz. Girişini ScreenTransition yapar | yok |
| Text | Durur | Satır yerindedir | Okunan satır yerinden oynamaz | yok |
| Stack | Durur | Düzen kurar | Kendisi görünmez, içindeki parça kendi hareketini taşır | yok |
| Divider | Durur | Çizgi sabittir | İki bölümü ayırır, değişen bir şeyi yoktur | yok |
| Avatar | Hareket, yalnız web | Damga resmi baş harfin yerinde belirir, zemin onunla çekilir | Resim ağdan sonra gelir; harften resme atlamaz. Native'de resim paketin içindedir, beklemez | `motion.fade` |
| AvatarGroup | Durur | Sıra sabittir | Resmin belirmesi Avatar'ındır, sıra ikinci kez oynamaz | yok |
| Badge | Hareket | Yazısı yerinde değişince yeni yazı oturur, etiketin kendisi durur | Sayının değiştiğini gösterir | `motion.check` |
| Indicator | Hareket | Nokta ya da sayı oturur. Okununca son sayısıyla küçülür ve solar | Yeni bir şey olduğunu ve okunduğunu gösterir | `motion.check`, `motion.fade` |
| Grid | Durur | Sütun sayısı kapla değişir | Pencere boyu değişirken uçuşan kart göz yorar | yok |
| AspectRatio | Durur | Yer ayırır | Belirme, içindeki resmindir | yok |
| ScrollArea | Hareket, kodda vardı | Uçtaki devam çizgisi silinir, karşı uçtaki belirir | Kaydırılacak yer kalıp kalmadığını gösterir | `motion.fade` |
| SplitView | Hareket | Dar kapta ayrıntı satırın sonundan, liste başından kayar. Geniş kapta ikisi de durur | Hangi yöne gidildiğini anlatır | `motion.slide`, `motion.fade` |
| VisuallyHidden | Durur | Ekranda görünmez | Görünmeyen şey oynamaz | yok |
| SafeAreaScreen | Durur | Ekranın iskeletidir | Ekran değişimini ScreenTransition yapar; iki geçiş üst üste binmez | yok |
| Surface | Durur | Zemindir | Üstündeki okunurken zemin kıpırdamaz | yok |
| Logo | Durur | Logo oynatılmaz | Marka kuralı. Açılış hareketi AppOpening'in işidir | yok |
| Link | Hareket, kodda vardı | Basınca yazının arkasında bir ton gelir, bırakınca izi silinir | Dokunuşu onaylar. Yazı yerinden oynamaz | `motion.press-in`, `motion.trace` |
| Toolbar | Hareket, kodda vardı | Butonlar basınca iner. Sığmayan buton menüye hareketsiz geçer | Dokunuşu onaylar. Pencere boyu değişirken göz yorulmaz | `motion.press-in`, `motion.press-out` |
| TextField | Hareket | İleti kutunun altından iner, ikonu bir kez oturur, düzelince geri döner. Kenar sonucun rengine geçer | Neyin nerede düzeleceğini gösterir. Odak halkası beklemez, anında gelir | `motion.place`, `motion.fade`, `motion.state`, `motion.close` |
| Textarea | Hareket | İletisi TextField gibidir. Kutu yazıyla birlikte hemen uzar | Değişeni gösterir. Geciken kutu, yazanın imlecini kaybettirir | `motion.place`, `motion.fade`, `motion.state`, `motion.close` |
| SearchField | Hareket | Sil butonu ilk harfle oturur, alan boşalınca solar. İletisi TextField gibidir | Silme yolunun açıldığını gösterir. Yazılan yer kıpırdamaz | `motion.place`, `motion.fade`, `motion.close`, `motion.press-in`, `motion.press-out`, `motion.trace` |
| CheckboxGroup | Hareket, kodda vardı | İşaret kutuya damga gibi oturur. Grubun iletisi TextField gibidir | Seçimi onaylar | `motion.state`, `motion.check`, `motion.place`, `motion.fade` |
| Fieldset | Hareket, yalnız iletisi | Cümle alanların altından iner, düzelince döner. Grup durur | Grup bir çerçevedir; değişen tek şey iletisidir | `motion.place`, `motion.fade`, `motion.close` |
| TagInput | Hareket | Eklenen oturur, çıkan küçülüp solar, kalanlar kayar. Geri alınan aynı yere oturur | Listeye neyin girip çıktığını gösterir | `motion.place`, `motion.fade`, `motion.close`, `motion.slide` |
| PageHeader | Durur | Kaydırınca küçülmez | Geri butonu her sayfada aynı yerdedir | yok |
| Breadcrumbs | Hareket, kodda vardı | Link gibi: yazının arkasında ton gelir ve silinir | Dokunuşu onaylar | `motion.press-in`, `motion.trace` |
| Pagination | Hareket | Seçili zemin eski numaradan yenisine kayar, numara zemin varınca renk değiştirir | Kaç sayfa ileri ya da geri gidildiğini gösterir | `motion.slide`, `motion.state`, `delay.answer`, `motion.press-in`, `motion.press-out` |
| SkipLink | Hareket | Odakla ekranın üstünden iner, odak gidince çıkar | Klavyeyle gezen kişi nereden geldiğini görür | `motion.open`, `motion.fade` |
| ActionBar | Hareket | Seçim olunca alttan gelir, seçim kalmayınca iner. Sayfayla gelen çubuk durur | Yapılacak işin yeni çıktığını gösterir | `motion.open`, `motion.fade`, `motion.close` |
| Alert | Hareket, yalnız `live` | Üstten iner, ikonu bir kez oturur. Web'de altındakiler yer açar ve kapatır | Sonradan gelen haberi gösterir. Sayfayla gelen uyarı durur | `motion.open`, `motion.fade`, `motion.place`, `delay.answer`, `motion.close`, `motion.slide` |
| Table | Hareket | Sıralama değişince satırlar yer değiştirir. Yeni satır belirir, yer tutucu satırların üstünden solar | Hangi satırın nereye gittiği izlenir | `motion.slide`, `motion.fade`, `motion.close` |
| Skeleton | Hareket | Bekleme bir saniyeyi geçince yavaşça solup geri gelir. İçerik yerinde görünür, yer tutucu üstünden solar | Ekranın donmadığını gösterir. Parlama ve gradyan yoktur | `motion.loading`, `skeleton.breath`, `motion.close` |
| EmptyState | Hareket | Çizim, yazı ve buton alttan tek parça gelir | Listenin boşaldığını gösterir. Tek büyük hareket olsun diye parçalar ayrı gelmez | `motion.open`, `motion.fade` |
| DescriptionList | Durur | Kayıt yerindedir | Okunan bilgidir, saymaz ve kaymaz | yok |
| QuestionHeader | Hareket | Yeni soru alttan yükselir. Dinle butonu yerinde kalır | Sorunun değiştiğini gösterir. Ekranla gelen soru ayrıca oynamaz | `motion.open`, `motion.fade` |
| AnswerGroup | Hareket, kodda vardı | Yeni sorunun şıkları birlikte belirir, teker teker gelmez | Sırayla gelen şık ilk geleni öne çıkarır. Cevap anı AnswerOption'ındır | `motion.fade`, `delay.answer`, `motion.check` |
| OfflineState | Hareket | EmptyState gibi gelir, Tofy pozunda durur. Bağlantı dönünce içerik onun yerinde belirir | Hâlin değiştiğini iki yönde de gösterir | `motion.open`, `motion.fade` |
| ReportCard | Hareket, kodda vardı | Çubuk ya da izler ilk görünüşte bir kez dolar. Yüklenen özet yerinde belirir, sayı baştan yazılıdır | Haftanın payını gösterir. Sayan rakam okunmaz | `motion.progress`, `delay.bar`, `motion.fade` |

## Dokunuş: iki platform aynı el

Dokunuş sırasında çalışan animasyonlar tek tek okundu (`getAnimations()`); native önizlemede ölçüldü. Süre, eğri ve yol iki platformda aynıdır.

| Dokunuş | Token | Web'de ölçülen | Native'de ölçülen | Azaltılmış hareket |
|---|---|---|---|---|
| Basma | `motion.press-in` | 0 → 2 px, ton 0,5 → 1; 60 ms `press` | 0 → 2 px, ton 0,5 → 1; 60 ms `press` | Yol yok, basılı renk anında gelir |
| Bırakma | `motion.press-out` | 2 → 0 px; 180 ms `settle` | 2 → 0 px; 180 ms `settle` | Yol yok |
| Bırakmanın izi | `motion.trace` | Ton 1 → 0; 180 ms `flow` | Ton 1 → 0; 180 ms `flow` | İz yok |
| Anahtarın topuzu | `motion.toggle` | 0 → 20 px; 240 ms `settle` | 0 → 20 px; 240 ms `settle` | Yeni yerinde durur |
| Anahtarın zemini | `motion.state` | 0 → 1; 100 ms `lift` | 0 → 1; 100 ms `lift` | Aynı 100 ms |
| Kutunun ve radyonun dolgusu | `motion.state` | 0 → 1; 100 ms `lift` | 0 → 1; 100 ms `lift` | Aynı 100 ms |
| Onay işaretinin oturması | `motion.check` | −8° ve 0,6 → düz ve 1; 180 ms `settle` | −8° ve 0,6 → düz ve 1; 180 ms `settle` | Yol yok |
| Onay işaretinin belirmesi | `motion.fade` | 0 → 1; 150 ms `lift` | 0 → 1; 150 ms `lift` | Aynı 150 ms |
| Radyonun noktası | `motion.check` | −8° ve 0,6 → düz ve 1; 180 ms `settle` | 0,6 → 1; 180 ms `settle`. Yuvarlak noktada eğim görünmez | Yol yok, 150 ms'de belirir |
| Seçim zemini | `motion.slide` | Eski seçimden yenisine; 280 ms `flow` | Eski seçimden yenisine; 280 ms `flow` | Yeni yerinde 150 ms'de belirir |

İki fark platformun kendisindedir ve kalır. React Native basılı görünüşü en az 130 ms tutar: kısa dokunuş da görülür. Önizlemenin eklediği 50 ms bekleme cihazda yoktur.

## Açılan katmanlar

Panel, bağlı olduğu parçaya bakan kenarından büyür ve oraya küçülür. Alt panel ekranın altından gelir. Geliş 280 ms `flow`, alt panelde 360 ms; gidiş 180 ms `lift`.

Aşağıdaki sayılar gerçek Chromium'da, açılışın ortasında Escape'e basılarak alındı. Kare kaçmasın diye hareket on kat yavaşlatıldı, süreler gerçek hızdır. "Büyüdüğü nokta" ekran pikselidir. "Dönüş", panelin görünürlüğüdür: hiçbirinde 1'e atlama ya da ani kayboluş yok.

| Katman | Nereden çıkar | Büyüdüğü nokta: web, native | Escape sonrası dönüş: web | Escape sonrası dönüş: native |
|---|---|---|---|---|
| Dialog | Onu açan butonun ortası | 89, 39 ve 88, 40 | 0,49 → 0,19 → 0,04 → yok, 90 ms | 0,52 → 0,28 → 0,06 → yok, 72 ms |
| Sheet | Ekranın altı | Ölçek yok, yol dikey | 0,46 → 0,14 → 0,06 → yok, 80 ms | 0,52 → 0,18 → 0,01 → yok, 72 ms |
| DropdownMenu | Butonun hizalandığı köşesi | 16, 72 ve 16, 72 | 0,48 → 0,19 → 0,04 → yok, 80 ms | 0,54 → 0,28 → 0,06 → yok, 72 ms |
| ContextMenu | Web'de sağ tıklanan nokta, native'de satırın menü butonu | 262, 66 ve 676, 90 | 0,48 → 0,12 → 0,01 → yok, 77 ms | 0,50 → 0,11 → 0,01 → yok, 78 ms |
| Popover | Butonun ortası | 118, 72 ve 119, 72 | 0,51 → 0,21 → 0,03 → yok, 80 ms | 0,52 → 0,17 → 0,01 → yok, 72 ms |
| Tooltip | Butonun ortası | Buton ortası, iki platformda | 0,50 → 0,15 → 0,02 → yok, 80 ms | 0,54 → 0,21 → 0,03 → yok, 77 ms |
| Select | Alanın yazı başlayan ucu | 16, 103 ve 16, 103 | 0,48 → 0,15 → yok, 80 ms | 0,52 → 0,28 → 0,06 → yok, 73 ms |
| Combobox | Web'de alanın ucu, native'de ekranın altı | 16, 103; native'de yol dikey | 0,51 → 0,21 → 0,03 → yok, 80 ms | 0,47 → 0,19 → 0,04 → yok, 73 ms |
| DatePicker | Alanın yazı başlayan ucu | 16, 103 ve 16, 103 | 0,44 → 0,15 → 0,02 → yok, 80 ms | 0,50 → 0,19 → 0,04 → yok, 72 ms |
| TimePicker | Alanın yazı başlayan ucu | 16, 103 ve 16, 103 | 0,52 → 0,21 → 0,02 → yok, 80 ms | 0,54 → 0,12 → 0,01 → yok, 72 ms |

- Kapanırken yeniden açılan pencere de bulunduğu yerden döner. Kapanışın 83. ms'sinde görünürlük 0,27 iken açıldı ve oradan 1'e çıktı.
- Dar pencerede Dialog, Select, DatePicker ve TimePicker alt panel olur. ParentGate ile AlertDialog, Dialog'un aynısıdır.
- Kapanınca odak, katmanı açan parçaya döner; web'de ve native'in önizlemesinde görüldü.
- Tooltip 180 ms ile gelir: fare durunca 500 ms beklemiştir, bir de açılışı beklenmez.
- Native'de uzun basış menüyü satırın butonundan açar: parmak basılan noktayı örter, menü ise hep aynı yerdedir.

## Listeler

| Liste | Ekleme | Çıkarma | Sıralama | Geri alma |
|---|---|---|---|---|
| TagInput | Yerine oturur, sonrakiler yer açar | Yerini hemen boşaltır, küçülüp solar, kalanlar kayar | Yoktur: sıra yazılma sırasıdır | Aynı yere yeniden oturur |
| FileUpload satırları | Alttan yerine oturur | Yerini hemen boşaltır, aşağı solar, kalanlar kayar | Yoktur: sıra eklenme sırasıdır | Yeniden seçilen dosya yeni satır gibi gelir |
| Toast kuyruğu | Üstten iner, 280 ms | Yukarı çıkar, 180 ms. Sıradaki ancak o gidince iner | Yoktur: haberler geliş sırasındadır | Haberin butonu işi geri alır ve haberi kapatır |
| ProcessFrames | Yoktur: kare sayısı sorunun içindedir | Yoktur | İki kare yer değiştirir ve oturur. İkinci hareket ilkini beklemez | Tutulan kare bırakılınca eski yerine döner |
| Table | Satır yerinde belirir, öbürleri yer açar | Yerini hemen boşaltır, solar | Satırlar kayar. Arka arkaya sıralamada bulunduğu yerden döner | Geri gelen satır yeni satır gibi belirir |

Görev dosyasındaki "ReorderList" matriste ProcessFrames adıyla durur.

## Tofy ve amblem

| Hareket | Süre | Nerede ve ne zaman | Durum |
|---|---|---|---|
| `hello` (`merhaba`) | 2,2 sn | Karşılama ekranı. `CharacterStage` `interactive` ise dokununca | Doğru yerde. Ses karşılaması (SoundWelcome) da kullanacak |
| `peek-in` (`giris`) | 2 sn | Yalnızca uygulama `EmptyState character="peek-in"` yazarsa | Kendi yeri yok, öneri aşağıda |
| `breathe` (`nefes`) | 4 sn, döner | `CharacterStage` iki hareket arasında. JourneyMap'te dururken, Celebration'da damga beklerken | Doğru yerde |
| `listen` (`dinle`) | 2,4 sn, döner | Hiçbir bileşen oynatmaz | Kullanılmıyor. Yeri Konuşma ekranı ve SoundWelcome |
| `speak` (`konus`) | 2,4 sn, döner | Yalnızca SpeechBubble hikâyelerinde | Kullanılmıyor. Yeri Konuşma ekranı |
| `point` (`goster`) | 1,9 sn | CoachMark, balon yerine oturunca | Doğru yerde |
| `correct` (`dogru`) | 0,9 sn | FeedbackBar, doğru cevapta. Celebration'ın son karesi | Doğru yerde |
| `not-yet` (`henuz-degil`) | 1,5 sn | FeedbackBar, "Not yet" anında | Doğru yerde |
| `think` (`dusun`) | 3,2 sn, döner | HintButton, ipucu açılırken | Doğru yerde |
| `found` (`sasir`) | 1,5 sn | HiddenObject, nesne bulununca | Doğru yerde |
| `rest` (`mola`) | 4 sn, döner | DayDone, günün görevi bitince | Doğru yerde |
| `walk` (`yuru`) | 0,96 sn, döner | JourneyMap, sıradaki durağa giderken | Doğru yerde |
| `stamp` (`damga`) | 1,9 sn | Celebration, tek sayılı görevlerde | Doğru yerde |
| `high-five` (`cak`) | 1,9 sn | Celebration, çift sayılı görevlerde | Doğru yerde |
| `jump` (`zipla`) | 2,2 sn | Celebration, şehir bitince. Karşılama ekranında ilk damgada | İkincisi yanlış: kural yalnızca şehir bitince der. Yerine `stamp` önerilir |
| `pass-by` (`gecis`) | 2,4 sn | ScreenTransition, dar ekranda yeni şehre geçerken. CityWindow, şehre girerken | Doğru yerde |
| `emblem-fill` | 1,4 sn | Hiçbir bileşen yüklemez | Bileşendeki karşılığı SkillProgress: yalnızca biten parça dolar |
| `emblem-loading` | 2,4 sn, döner | Hiçbir bileşen yüklemez | Bileşendeki karşılığı Spinner ve LoadingState |
| `stamp-press` | 0,9 sn | Hiçbir bileşen yüklemez | Bileşendeki karşılığı Stamp |

Üç amblem dosyası tanıtım, video ve dış sayfa içindir. Bileşenler aynı hareketi token'larla çizer: rengi markadan gelir, dokununca kesilir, ayrı dosya beklenmez.

**`peek-in` için öneri.** Çocuğun boş kelime defteri ve boş pasaportu: ekranın tek büyük çizimi Tofy'dir, okunacak soru yoktur. Tofy bir kez bakar ve durur. İkinci yer, hikâye kartının kenarıdır; kart ekrana ilk gelişinde bir kez oynar. Soru ve şık görünen ekranda cevap verilmeden önce kullanılmaz.

## İstisnalar ve sınırlar

**Üç renk geçişi.** Kural yalnızca `transform` ve `opacity` der. Üç yerde renk geçer, çünkü üst üste iki katman aynı sonucu vermez:

- Alanın kenarı (`motion.state`): ince kenar ikinci bir katmanla kalınlaşır.
- Avatar'ın zemini (`motion.fade`): yuvarlağın kenarında iki ton birden görünür.
- Pagination'ın numarası (`motion.state`): yazı iki kez okunmasın diye ikinci kopya konmaz.

Tema, karşıtlık ya da kitle değişince bu geçişler iki kare durur (`internal/steady-colors.ts`), sayfa renk renk değişmez.

**Native'de çıkış.** Parçayı bileşen kendisi çıkarıyorsa çıkış oynar: etiket, dosya, satır, ileti, sil butonu, çubuk, haber. Uygulamanın ağaçtan aldığı tek bileşen (Alert, Skeleton, EmptyState, OfflineState) hemen gider. Onu bekletmek, kapanan bütün ekranı bekletirdi. İçeriğin gelişini orada ScreenTransition yapar.

**Azaltılmış harekette gecikmeler sıfır olmaz.** Süreler 0 olur, `delay.*` kalır. Pagination'da numara 100 ms, raporda çubuklar 60 ms arayla gecikir. Karar token sahibinindir.

**Denenmeyen.** Native hareketler önizlemede ve testte görüldü, gerçek cihazda görülmedi. Kare hızı ölçülmedi.

## Kanıt

Her hareketin başladığı, bittiği, azaltılmışta oynamadığı ve yarıda kesilince doğru yere döndüğü şu testlerdedir:

- Web, gerçek Chromium: `packages/react/test/motion.test.tsx`, `packages/react/test/overlay-motion.test.tsx`, `packages/react/src/internal/moving.test.tsx`
- Native: `packages/react-native/src/internal/moving.test.tsx`, `packages/react-native/src/internal/overlay.test.tsx`
- Değişen değeri yakalayan ortak hook: `packages/core/test/hooks/fresh.test.tsx`

Gözle görmek için bileşenin belge sayfasındaki "Hareket" bölümünde "Yeniden oynat" butonuna bas.
