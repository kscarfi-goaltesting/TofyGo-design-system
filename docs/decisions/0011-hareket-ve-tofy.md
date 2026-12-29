# 0011. Hareket ve Tofy'nin yeri

**Durum:** Onaylandı. Kullanıcı kararları bana bıraktı (23 Aralık 2026)

**24 Aralık 2026:** Tofy'ye dokununca el sallıyor (`interactive`). Ödülü ve sayacı yok, soru ekranında kapalı. Oynatıcı ölçümü ve kararı: [0013](0013-tofy-oynatici.md).

## Sorun

Marka kitabı hareket konusunda net, ama dört yerde kurallar birbirine sığmıyor:

1. **Cevap anının süresi.** Kitap sırayı veriyor: "Dokununca 100 ms içinde renk, sonra işaret, en son Tofy" (`tofygo-marka-tr.md:1099`). Tofy oynarken arayüz durur (`:1117`). Ama Tofy'nin doğru cevap hareketi tek başına 900 ms sürüyor, bütçe de 900.
2. **Sarı alan.** Street Light için kural "Ekranda en fazla bir alan" (`:361`). "Henüz değil" anında hem şık hem çubuk sarı olabiliyor.
3. **Tofy'nin yeri.** Kitap onu "Cevap verilmeden önce soru ve şıkların yanında" istemiyor (`:960`). Buna karşılık `:915` cevap verilirken yüzünün üç ifade arasında değiştiğini söylüyor.
4. **Bağlantı kopması.** Kitap onu burada "suçlu gibi" göstermeyi yasaklıyor (`:961`). Tasarım notlarındaki hazır prompt haritalı ya da bavullu tek Tofy'ye izin veriyor (`tofygo-tasarim-sistemi-tr.md:323`).

## Karar

**Sıra: renk, işaret ve çubuk, en son Tofy.** Tofy, arayüz durunca oynar.

| An | Renk | Arayüzün son hareketi | Tofy | Toplam |
|---|---|---|---|---|
| Doğru | 100 ms | Çubuk, 280 ms | 900 ms | yaklaşık 1,3 sn |
| Henüz değil | 100 ms | Okun bir turu, 420 ms (`tofygo-tasarim-sistemi-tr.md:174`) | 1500 ms | yaklaşık 2,0 sn |

**Görev dosyasındaki 900 ve 1500 ms, Tofy'nin hareketinin süresi sayılır.** Bu yüzden toplam ondan uzundur. Çocuk beklemez: buton çubukla gelir ve ilk andan başlayarak dokunulur.

İki seçenek daha vardı: Tofy'nin hareketini kısaltmak ya da çubukla üst üste bindirmek. İlki markanın çizimini bozar, ikincisi aynı anda iki büyük hareket demektir.

**Cevap dokunuşla, fareyle, Boşluk ya da Enter ile verilir.** Ayrı bir "kontrol et" butonu yoktur.

- Ok tuşu yalnızca odağı taşır; şıkkı işaretlemez, cevap sayılmaz. Tarayıcının kendi radyo düğmesinde ok tuşu seçer. Öyle bırakılsa klavye kullanan çocuk şıkları gezerken cevap vermiş olurdu (WCAG 3.2.2). Chromium'da denendi, yedi denemenin yedisi doğru: `docs/olcumler/sik-klavyesi.mjs`.
- `selected`, seçilen ama sonucu henüz gelmeyen şıktır.
- "Henüz değil"den sonra öbür şıklar açık kalır, çocuk yeniden dener.

**Dokunuş hareketi son durumuna getirir.** Ekranı değiştiren dokunuş değil, butondur. Marka "sıradaki ekran gelir" diyor (`tofygo-marka-tr.md:1115`), görev dosyası "sonraki duruma geçer". Biz ikincisini uyguladık: çocuk geri bildirimi okumadan geçmez.

**Çubuk beyaz kalır.** Markanın canlı örneğinde çubuk da açık sarı ya da açık yeşil. Biz rengi yalnızca seçilen şıkta ve çubuğun ikonunda bırakıyoruz; göz tek yere gider. "Tek alan" kuralı dolu Street Light `#FFD966` için geçerlidir, açık tonu `#FFECB3` için değil. Alan, dolu zemindir; kenar, ikon ve odak halkası sayılmaz.

**Tofy cevaptan sonra gelir.** Soru ekranında yalnızca geri bildirim çubuğunda ve ipucunda görünür.

**Dinleme, konuşma ve gösterme hareketleri yalnızca soru ve şık görünmeyen yerde oynar:** sorudan önceki dinleme, yönerge, hikâye. Marka `dinle` için "ses çalarken", `konus` için "Tofy cümleyi söylerken" diyor (`tofygo-hareket-ses-tr.md:51-52`). Bu karar akışa yeni ekran eklemez; öyle bir yer yoksa o görevde Tofy cevaptan sonra gelir.

*Ek, 28 Aralık 2026:* **Tofy çocuk konuşurken dinler: yüzü cevabı göstermez.** Kayıt başlayınca mikrofonun yanında `listen` hareketini yapar, söz duyulunca 100 ms'de söner. Konuşma görevinde şık yoktur ve cevap çocuğun sesindedir; dinleyen yüz doğruyu da yanlışı da söylemez. Bu yüzden yukarıdaki yasağın gerekçesi burada geçmez. Üç şart var: mikrofon ve yazı yerinden oynamaz, Tofy hiçbir yazının üstüne gelmez, 96 pikselden küçük kalacaksa hiç gelmez. Çubuktaki Tofy ancak o söndükten sonra gelir. Yetişkin ekranında yoktur.

**Yüklemede Tofy yok, yalnızca dört parmak dolar.** Marka orada yürüyen Tofy'yi de gösteriyor (`tofygo-hareket-ses-tr.md:61`). Ama o hareketin dosyası 123 KB; bekleme göstergesi kendi dosyasını bekletmemeli.

*Ek, 24 Aralık 2026:* Çocuğun tam ekran beklemesinde (`LoadingState` `lg`) Tofy valiziyle **durur**. Hareket dosyası değil, tek pozdur; kıpırdayan yalnızca dört parmaktır. Küçük boylarda ve yetişkin ekranında Tofy yoktur.

**Bağlantı kopunca Tofy görünmez.** Bu temkinli olan seçenek: çocuk sorunu ona bağlamasın. Boş ekranda durabilir; kitap buna izin veriyor (`tofygo-marka-tr.md:960`).

*Ek, 24 Aralık 2026:* Çocuğun tam ekran `OfflineState`'inde Tofy elinde haritayla **durur**. Kitabın yasağı onu suçlu göstermekti (`:961`); tasarım notlarının hazır ekranı da haritalı Tofy'yi kullanıyor. Üç şart var: kıpırdamaz, üzgün değildir, cümle kimseyi suçlamaz. Kartta ve yetişkin ekranında ikon durur.

**Raporda Tofy yok.** Kitap istemiyor (`tofygo-marka-tr.md:963`), tasarım notları yalnızca "evde dene" kartında izin veriyor (`tofygo-tasarim-sistemi-tr.md:62`). Kitap geçerli sayıldı. Örnek ebeveyn raporundaki kartı kelime çizimleri taşır.

**Azaltılmış harekette arayüz son durumuna geçer, Tofy en anlamlı karesine.** Görev dosyası "son kare" diyor. Ama tek seferlik hareketler aynı duruşta bitiyor; son kare "doğru" ile "henüz değil"i aynı gösterirdi. Kitap da "Hareketin en anlamlı karesi" istiyor. İkisi de 150 ms'lik `opacity` ile belirir.

**Nefes durdurulabilir.** Metin okunan ekranda Tofy bir turdan (4 sn) sonra durur. `CharacterStage` ayrıca `paused` alır (WCAG 2.2.2).

*Ek, 28 Aralık 2026, uzun yol:* 64 pikselden uzağa giden harf ve kart yolda **görünür**. Kalkar, ötekilerin üstünden kayar (280 ms, `motion.slide`), varınca basıp oturur (120 ms, `motion.land`). Eskiden öbür parçaların altından geçiyordu ve göz onu yolda yitiriyordu. Harfin sesi ve titreşimi basınca değil **varınca** gelir (`delay.land`): iki uzak nokta tek harekette birleşir. Azaltılmış harekette yol yoktur, harf yerinde 150 ms'de belirir ve sesi beklemez. Kodu "Uzun yol" tarifindedir.

## Teknik

- `CharacterStage` web'de de Lottie kullanır. Oynatıcı `lottie-web`'in hafif sürümüdür ve paketle gelir; çalışırken dış adresten bir şey indirilmez. Markanın iskelet koduyla karşılaştırması ve sonucu [0013](0013-tofy-oynatici.md) kaydındadır.
- **Dört parmak ve damga Lottie değil, SVG'dir.** Dört parmağın rengi token'dan gelir. Damga marka dosyasındaki çizimdir, rengi değişmez. Native'de ikisini de Reanimated oynatır.
- Basılı ton ve dolu parmak, ayrı bir katmanın `opacity` değeriyle gelir. Böylece yalnızca `transform` ve `opacity` canlanır.
- Tofy dosyalarında yol biçimi canlanır. Bu dosyalar yukarıdaki kuralın yazılı istisnasıdır.
- **İkinci istisna kabın boyudur.** Alanın altına ileti, listeye dosya, kutuya etiket gelince ardından gelenler uygulamanındır; onlara `transform` verilemez. Boy birden değişince alttaki buton tek karede 29 px zıplıyor, parmağın altından kaçıyordu. Artık kabın boyu `motion.slide` ile kayar, en büyük adım 4,9 px'tir (390 px, web ve native). Yalnızca içerik değişince ve bir kez oynar; dururken boy serbesttir, azaltılmış harekette oynamaz. Web'de `internal/moving.ts` (`opens`), native'de `internal/moving.tsx` (`Opening`) yapar.
- **Üçüncü istisna boyadır.** Rengi yerinde dönen parça (alanın kenarı, düzelen hata satırı, sayfa numarası) `color` ailesini `motion.state` ile değiştirir. Yer değiştirmez; her birinin nedeni stil dosyasında yazar.
- **Sıra değişince satırlar kaymaz.** Birbirinin üstünden geçen satırlar okunmaz. Yeri değişen satır yeni yerinde belirir, yeri aynı kalan durur.
- Parmağın dolması 340 ms sürer: `lift` 120, `press` 80, `settle` 140 (`tofygo-tasarim-sistemi-tr.md:271`). 140 ms, `settle` için yazılan 180 ms alt sınırının tek istisnasıdır.

## Süre bütçesini aşan anlar

| An | Bütçe | Dosyanın süresi | Karar |
|---|---|---|---|
| Ekran geçişi | 280 ms | `gecis` 2,4 sn | Gündelik geçiş 280 ms yana kayar, Tofy yok. `gecis` yalnızca dar ekranda ve yeni şehre geçerken |
| Gizli nesne bulundu | 900 ms | `sasir` 1,5 sn | Yalnızca `HiddenObject` içinde |
| Şehir bitti | 2800 ms | `damga` 1,9 ve `zipla` 2,2 sn | Arka arkaya 4,1 sn sürerdi. Damgayı arayüz basar, ardından `zipla` gelir: bütçeye sığar |
| Yeni şehre giriş | yok | 3 sn | 480 px ve üstünde parmağın içine girilir, kitabın süresi kalır. Dar ekranda pencere yoktur (`tofygo-marka-tr.md:500`), yerine `gecis` oynar. İkisi birlikte oynamaz |
| Uygulamanın kapağı açılıyor | 280 ms | Dosyası yok, 660 ms | `ScreenTransition kind="cover"`. Pasaport karakterin elinden 120 ms'de kalkar, 480 ms'de büyür ve açılır. Kısalınca kapağın açıldığı seçilmiyor. Yalnızca ilk ekranda, bir kez |
| Gün bitiyor | 280 ms | Dosyası yok, 426 ms | `ScreenTransition kind="night"`. Gece günün izinden büyür. Veda 276 ms'de belirmeye başlar, çocuk boş geceye bakmaz. Günde bir kez |

Hepsi dokununca kesilir.

## 16 hareketin yeri

Dosya adı markanınkidir, değişmez. Prop değeri İngilizcedir; eşleme `core` içinde bir kez yazılır.

| Dosya | Prop değeri | Nerede |
|---|---|---|
| `merhaba` | `hello` | Karşılama |
| `giris` | `peek-in` | Kart, hikâye ve boş ekran kenarı |
| `nefes` | `breathe` | `CharacterStage`, iki hareket arasında en az 400 ms |
| `dinle` | `listen` | `SpeakButton`, çocuk konuşurken. Ses çalarken de; soru ve şık görünmeyen yerde |
| `konus` | `speak` | Aynı yerlerde; kayıtlı İngilizce cümleyle başlar ve biter |
| `goster` | `point` | Aynı yerlerde; sıradaki adımı ya da ilk kez görülen butonu gösterir |
| `dogru` | `correct` | `FeedbackBar` |
| `henuz-degil` | `not-yet` | `FeedbackBar` |
| `dusun` | `think` | `HintButton`, ipucu açılırken |
| `sasir` | `found` | `HiddenObject` |
| `damga` | `stamp` | `Celebration`, görev bitince `cak` ile dönüşümlü |
| `cak` | `high-five` | `Celebration`, görev bitince `damga` ile dönüşümlü |
| `zipla` | `jump` | `Celebration`, yalnızca şehir bitince |
| `yuru` | `walk` | `JourneyMap` |
| `gecis` | `pass-by` | `ScreenTransition`, dar ekranda yeni şehre geçerken |
| `mola` | `rest` | `DayDone` |

Uzun sessizlikte Tofy gelmez, çünkü cevap henüz verilmemiştir. "Take your time." yalnızca yazı ve sesle gelir.

## Denetim

- `CharacterStage` sahneyi kendisi kilitler. İkinci bir Tofy açılırsa geliştirme modunda uyarı verir ve ilki durur.
- Her soru durumunda dolu sarı zemin sayısı ekran görüntüsünde ölçülür; kenar, ikon ve odak halkası sayılmaz.
- Yarıda kesme testi: hareketin her karesinde dokununca son durum gelir.
- Azaltılmış harekette yalnızca 150 ms'lik `opacity` oynar.
