# Bulgular

Son turun kusur defteri. Her satır önce ölçüldü, sonra düzeltildi. Aynı hata birden çok yerdeyse tek satırda durur ve ortak parçada çözülür.

- **Nerede:** bileşen, sayfa ya da dosya.
- **Nasıl görülür:** kusuru yeniden görmenin en kısa yolu.
- **Durum:** `açık`, `düzeltildi` (yanında yakalayan denetim), `bugün yok` (bu tur başlamadan kapanmış).

## Görev dosyasındaki bilinen kusurlar

| No | Nerede | Ne oluyor | Nasıl görülür | Durum |
|---|---|---|---|---|
| 1 | `CLAUDE.md`, `docs/BRIEF.md`, matris, kararlar | Faz ve durma noktası kuralı taşıyor, bileşen matrisinde `phase` alanı var | `git grep -nE "DUR [0-9]\|Faz [0-9]\|phase"` | düzeltildi: `CLAUDE.md`, `docs/BRIEF.md`, matris, kararlar, araştırma notları ve kabul listesi. Görev dosyalarının kendisi ve bu satır dışında kalmadı |
| 2 | `pnpm verify`, `taze` | Üretilen dosyalar eskiydi | `node scripts/verify.ts --only taze` | bugün yok, 25 Aralık'ta geçti |
| 3 | `pnpm verify`, `tip` | `apps/kitap` kaynağı depoda yoktu | `node scripts/verify.ts --only tip` | bugün yok, kaynak `apps/kitap/src` içinde |
| 4 | `.github/workflows` | Siteyi yayınlayan iş akışı yoktu | Actions, "Denetim ve yayın" | bugün yok, `denetim.yml` her push'ta yayınlıyor |
| 5 | Görsel karşılaştırma | Referans görüntüleri yoktu | `gorsel-referans` dalı | bugün yok; referans yeni görünümle yenilendi, 1.320 görüntü |
| 6 | `docs/kabul-listesi.md` | Sonuç sütunu boştu | Dosyanın kendisi | bugün yok; son turun denemeleriyle yeniden dolduruldu |
| 7 | Cevap ekranı, web, 375 × 667 px, %200 yazı | Seçilen şıkkın "Not yet" etiketi ekranın üstünden kesiliyor | `ekranlar-cevap--default`, alt sıradan bir şık seç | düzeltildi. Yakalayan: `SafeAreaScreen` testi "basılan şık çubuk gelince bütünüyle görünür kalır" |
| 8 | Cevap ekranı, native, 375 × 667 px | Alt sıradaki şıkkın kelimesi geri bildirim çubuğunun altında kalıyor, sayfa kaymıyor | Native önizlemede aynı ekran | düzeltildi, aynı test iki platformda. Cihazda henüz bakılmadı |
| 9 | Yan yana şıklar | Durum yazısı çıkınca kelimeler kayıyordu | Dört şık, 375 ve 390 px, %100 ve %200 yazı | bugün yok, kayma 0 px ölçüldü |
| 10 | Soru, cevap ve pasaport ekranı, 1280 px | İçerik üstte dar bir sütunda, ekranın yarısı boş | `ekranlar-soru--default`, 1280 × 800 px | düzeltildi: masaüstünde soru solda, şıklar sağda; tablette ikisi de ortada. Dört kart ikişer ya da tek sıra durur ve büyür, pasaportun damgaları tablette 240 px. Bileşen testleri iki platformda; şıkların yerinden oynamadığı yedi ekran boyunda ölçüldü |
| 11 | "Ses ve titreşim" sayfası | Kopyalanan kodda dosya yolu çıkıyor | Sayfadaki kod örneği | düzeltildi, sayfa baştan yazıldı; kopyalanan kod uygulamaya yazılacak satırlardır |
| 12 | Aynı sayfa | İlk ses grubunun başlığı görünmüyor | "Tahta" grubu | düzeltildi, her grup kendi başlığıyla durur; ilk sırada stüdyo vardır (`acceptance.ts --only studyo`) |

## Turun başında bulunanlar

| No | Nerede | Ne oluyor | Nasıl görülür | Durum |
|---|---|---|---|---|
| 13 | `packages/` | Bileşen kodu markanın adını, çizimini ve renk adlarını taşıyor | `git grep -il tofy packages/ \| wc -l` | düzeltildi. Yakalayan: `packages/brand/test/neutral.test.ts` ve `leak.test.ts` |
| 14 | Titreşim | `onHaptic` çağrılıyor, titreşimi çalan kod yok | Uygulama tarafında bağdaştırıcı ara | düzeltildi: `packages/player` sesi ve titreşimi birlikte çalar. Titreşimin hissi gerçek telefonda denenmedi |
| 15 | Konuşma | `mic-on` ile kayıt aynı anda başlıyor, `mic-off` duyulmuyor | `SpeakButton` zaman çizgisi | düzeltildi, sıra `media.test.tsx` ve `test/moments/speech.test.tsx` içinde. Gerçek mikrofonla denenmedi |
| 16 | Şehir kutlaması | `city-done` ile `tofy-jump` 20 ms arayla üst üste çalıyor | `Celebration` zaman çizgisi | düzeltildi, sonuç çalarken karakter susar: `test/moments/celebration.test.tsx` |
| 17 | Görev kutlaması | Damganın kâğıda bastığı anda titreşim yok | `Celebration` zaman çizgisi | düzeltildi, `task-done` damganın indiği karede vurur: `test/moments/celebration.test.tsx` |
| 18 | Şehir kutlaması, web, 390 px | Damga, başlık kısa olunca küçülüyordu: kutu yazının genişliğini alıyordu | `celebration--city`, iki platform yan yana | düzeltildi, iki platformda aynı boy |
| 19 | Alanların sonuç satırı, iki platform | Mesaj iki satıra inince ikon satırların ortasında duruyordu | 200 px geniş alan, uzun mesaj | düzeltildi. Yakalayan: `danger.test.tsx`, iki pakette |
| 20 | Native kutular (Alert, Card, Toast, ActionBar, ReportCard) | Kırılım dış genişliğe bakıyordu, web iç genişliğe bakar: aynı kutuda iki ayrı düzen | Alert, 12 genişlikte yan yana | düzeltildi. Yakalayan: `at-least.test.tsx` |
| 21 | Native Checkbox | Çocuk ekranında `danger` verilince uyarmıyordu | `danger.test.tsx` | düzeltildi, kural bütün alanlarla ortak parçada |
| 22 | Native Toast | Uygulama süre verse de hata haberi kapanmıyordu | `Toast.test.tsx` | düzeltildi, web ile aynı kural |
| 23 | HiddenObject | Son nesne bulununca sıradaki soru gelmiyordu | `machine.test.ts` | düzeltildi |
| 24 | Word fit | Harf genişlikleri tek fontun sabitiydi, başka fontta kelime taşıyordu | Üç markayla `word-fit` testleri | düzeltildi, genişlikler markanın fontundan ölçülür |
| 25 | Bileşen belge sayfaları | Marka seçimi eklenince 120 belge sayfası derlemeden sessizce düştü. Yayına çıkmadı | `storybook/index.json` içinde `button--belge` ara | düzeltildi. Yakalayan: `scripts/build-site.ts`, belgesi olmayan bileşende durur |
| 26 | `scripts/audit.ts` | Denetçi öğeleri ortaya kaydırırken kapalı satırları açıyor, sonra "dört kırmızı buton var" diyordu | `swipe-actions--overview`, native | düzeltildi, renge kaydırmadan önce bakılır |
| 27 | Izgaranın gözündeki şıklar, native | Şıklar yazıları kadar daralıyordu, sütunun yarısı boş kalıyordu | Soru ekranı, 1280 × 800 px, React Native | düzeltildi, `AnswerGroup.test.tsx` |
| 28 | Tema değişimi, web | Alan kenarı, sayfa numarası ve avatar yeni temaya solarak geçiyordu, kısa süre iki tema birlikte görünüyordu | `node scripts/every.ts pagination dialog --only tema` | düzeltildi, bütün renkler aynı karede değişir: `AppProvider.test.tsx` |
| 29 | `useAudio` | Daha hiç çalmamış ses yavaş istenince olağan hızda çalıyordu | `replay('slow')` ilk çağrıda | düzeltildi, `media.test.tsx` |
| 30 | Konuşma ekranı, native, 390 px | Çubuk gelince mikrofonun altındaki "I heard you." yarım kesiliyordu | `ekranlar-konusma--default`, üçüncü deneme | düzeltildi, `SpeakButton.test.tsx` |
| 31 | `SpellRow` | Süre gösterilmese de bileşen her saniye baştan çiziliyordu | `node scripts/every.ts spell-row --only bos` | düzeltildi, `scripts/every.ts` |
| 32 | `Timestamp` ve `Timeline` örnekleri | `Date.now()` sunucuda ve tarayıcıda ayrı değer veriyordu | Örneği sunucuda çizip tarayıcıda canlandır | düzeltildi, `scripts/install-test.ts` |
| 33 | Marka adı denetimi | `PickerTexts` içindeki harfleri Kerte adı sanıyordu | `neutral.test.ts`, Kerte depodayken | düzeltildi, `neutral.test.ts` |
| 34 | Karakterin durduğu her yer | Başka oranda bir maskot yazının üstüne biniyor ya da ondan uzak kalıyordu | Pırpır ile `feedback-bar--overview` | düzeltildi, pay çizimden ölçülür: `character.test.ts` |
| 35 | `CityWindow` | Maskotun geçiş hareketi döngüyse pencere hiç açılmıyordu | Pırpır ile `city-window--overview` | düzeltildi, bitmesi beklenen hareket döngüyse derleme durur: `character.test.ts` |
| 36 | Hap biçimli `SegmentedControl` | Dar yerde yuvarlak ucun payı kelimeyi ortadan böldürüyordu | Pırpır, 320 px | düzeltildi, dar yerde pay kalkar: `whole.test.tsx` |
| 37 | Kart ve durum zeminleri | Kerte'de "doğru" kutusu ile sakin zemin aynı renge düşüyordu | Kerte ile `alert--overview`, koyu tema | düzeltildi, karışan zeminde derleme durur: `surfaces.test.ts` |
| 38 | Seçili çip, satır ve kart, iki platform | Yeniden basınca ton değişmiyordu, dokunuş cevapsız kalıyordu | `chip--overview`, seçili çipe bas | düzeltildi: `surface.selected-pressed`. Derleme basılı tonun seçildiğini her modda ölçer |
| 39 | `CoachMark`, native | Kaydırılan sayfada balon altındaki parçaların arkasında kalıyordu | `coach-mark--overview`, React Native | düzeltildi, balon katmanı uygulamanın kökünde durur |
| 40 | `MatchPair`, `MemoryTile` | İkinci kart sesin ikinci tıkından 44 ms sonra basıyordu | `test/moments/answers.test.tsx` | düzeltildi, iki kart arası 40 ms |
| 41 | Liste biçimindeki şık, web | İşaret sesin ikinci notasını beklemeden beliriyordu | `test/moments/answers.test.tsx` | düzeltildi |
| 42 | `SpellRow` | "Henüz değil" işaret belirmeden 100 ms önce duyuluyordu | `test/moments/answers.test.tsx` | düzeltildi |
| 43 | Konuşma | Söz hemen tanınınca "doğru" sesi "kayıt bitti"nin üstüne gelip susuyordu | `test/moments/speech.test.tsx` | düzeltildi, sonuç o sesin bitmesini bekler |
| 44 | Azaltılmış hareket, 14 bileşen | Süreler sıfırlanıyor, beklemeler kalıyordu: son kare 150 ms'yi aşıyordu | Azaltılmış harekette `alert--overview` | düzeltildi, bütün beklemeler de sıfırlanır |
| 45 | `AlertDialog` | Uygulama pencereyi kapatıp yeniden açınca eski hata cümlesi görünüyordu | Başarısız silmeden sonra yeniden aç | düzeltildi, `form.test.tsx` |
| 46 | Bütün kontroller, Safari | Uzun basınca butonun yazısı seçiliyordu: derleme `-webkit-user-select` satırını siliyordu | `packages/react/dist/styles.css` | düzeltildi, dosyada satır yeniden var. Gerçek Safari'de denenmedi |
| 47 | Seçili satır ve kart, iki platform | Basınca seçim kenarı kayboluyor ya da inceliyordu | `list-item--overview`, seçili satıra bas | düzeltildi, basılı ton kenarın içinde kalır: `ListItem.test.tsx`, `Card.test.tsx` |
| 48 | Pencere içindeki pasif kontrol, koyu tema | Butonun zemini pencerenin zeminine karışıyordu | `dialog--overview`, koyu tema | düzeltildi, `surfaces.test.ts` |
| 49 | Mikrofon bağdaştırıcısı, telefon | "Kayıt bitti" mikrofon kapanmadan söyleniyordu; sonraki ses kaydın içinde kalabilirdi | `apps/mobile/test/speech.test.ts` | düzeltildi. Gerçek mikrofonda denenmedi |
| 50 | `Switch`, `Checkbox`, `RadioGroup` | Sesleri açan anahtarın kendi sesi duyulmuyordu | `sound-settings--overview` | düzeltildi, ses değişiklikten sonra ve dosya inince istenir: `Switch.test.tsx`, `touch.test.tsx` |
| 51 | Kendi sesi olan yeni marka | Ses görüntüden 28-80 ms ayrı vuruyordu: vuruş yerleri yalnızca TofyGo'nun sesine uyuyordu | Pırpır ile `test/moments` | düzeltildi. Başlığın anı markanın eğrisinden hesaplanır; sesi uymayan markada derleme durur ve hangi milisaniyede nota beklediğini söyler |
| 52 | `pnpm marka:renk` | Yalnızca ana renk değişince sayfa zemini markanın kâğıt zeminine karışabiliyordu | `new.test.ts`, `#ffcc00` | düzeltildi, yeni renkler yerinde kalan renklere uyar |
| 53 | Select, Combobox, menü | Uzun tek kelime satırın dışına taşıyordu | `multi-select--overview`, 320 px | düzeltildi |
| 54 | Checkbox, web | Odak halkası yalnızca kutuyu ve etiketi sarıyor, altındaki cümlenin üstünden geçiyordu | `description` verip Tab ile gel | düzeltildi, `Checkbox.test.tsx` halkanın kutusunu ölçer |
| 55 | Kelime çizimi, web ve native | Dar kartta resim yalnızca enine küçülüyor, yuvarlak leke elips oluyordu | `memory-tile--overview`, 60 px sütun | düzeltildi, resmin kutusu her ende karedir |
| 56 | Önizlemeler | Araç çubuğundaki ses ayarı çerçeveli örneğe geçmiyor, native önizlemede hiç oynatıcı yoktu | "Ses açık" seçip telefon çerçevesinde butona bas | düzeltildi, iki Storybook aynı oynatıcıyı kullanır (`apps/docs/src/preview-player.tsx`) |
| 57 | Temel sayfalar | İlk bölümün adı görünmüyor, giriş cümlesi renkli kapağın kenarına yarı binmiş bir kutuda duruyordu | `temel-ses--belge`, 1280 px | düzeltildi, ad ve cümle kâğıdın içindedir |
| 58 | Kitap, giriş sayfası | Tofy'nin payı artık üretilmeyen üç değişkene bağlıydı, çizim öteki ikisiyle aynı hizada durmazdı | `npx stylelint apps/kitap/src/site.css` | düzeltildi, pay hareketin kendi kaydından gelir |
| 59 | Pırpır markası, amblem | Fırıldak ikon boyunda okunmuyordu: kanat araları dar, orta nokta kopuktu | `marka/pirpir/storybook`, Logo ve SkillProgress 24 px | düzeltildi, amblem kalın kanatlarla yeniden çizildi (`brands/pirpir/tools/build.ts`) |
| 60 | Badge, Calendar, TagInput | %200 yazıda ya da 320 px'te bir kelime ortasından bölünüyordu; Kerte'nin geniş yazısı bunu görünür kıldı | `audit.ts` `word` kuralı, Kerte Storybook'u | düzeltildi: rozet satıra iner, takvimde ay adı dar yerde boşluğunu verir, örnek metin kısaldı |
| 61 | Panel altı (MultiSelect, FilterBar) | "Clear all" ile "Done" dokunma alanları arasında 4 px vardı | `audit.ts` `gap` kuralı, 360 px | düzeltildi, ara 8 px (`internal/panel-foot.css`) |
| 62 | Alt alta üç marka | Bir markanın sesi hareketin vurduğu kareden 25 ms'den çok uzaksa kimse söylemiyordu | Pırpır, `object-found` | düzeltildi, derleme durur ve hangi sesin kaç ms kaçtığını yazar (`packages/brand/build/strike.ts`) |
| 63 | Logo | Harfler tek yoldu: açılışta harf harf oynatmak için logo elle yeniden çizilmek zorundaydı | `AppOpening` | düzeltildi, harfler markanın dosyasından derlemede ayrılır; eğrilerin değişmediğini `glyphs.test.ts` üç markada denetler |
| 64 | WordCard, FlashCard, web | Uzun çizim kutuyu büyütüyor, arkasındaki yuvarlak leke oval oluyordu | `word-card--overview`, "ice cream" | düzeltildi, kutu kare kalır (`internal/word-face.css`); testi uzun, geniş ve kare çizimle üç boyda ölçer |
| 65 | Table, native, 320 px | Satırda yalnızca değer daralıyor, "museum" ortasından bölünüyordu | Pırpır Storybook'u, Öğretmen paneli | düzeltildi, sütun adı da daralır |
| 66 | SoundWelcome, 375 × 667 px | Yuvarlak yazılı markada ikinci cevap ekranın 7 px altında kalıyordu | Pırpır, web testi | düzeltildi, çizim ekranın en çok yüzde 30'u kadar yüksek (`sound-welcome.tallest`) |
| 67 | Checkbox, yuvarlak köşeli marka | Köşe boyun yarısını geçince onay kutusu daireye dönüyor, radyodan ayrılmıyordu | Pırpır, Öğretmen paneli | düzeltildi, köşe kutunun yüzde 34'ünü geçmez (`choice.box-roundest`); testi iki platformda üç boyu ölçer |
| 68 | README | Kısa örnekler olmayan bir paketin adını yazıyordu, kopyalayan kişide çalışmazdı | `README.md`, "Kısa örnekler" | düzeltildi, `scripts/readme.ts` olmayan paket adında durur; ilk örnek boş projede açılıp basılır (`scripts/install-test.ts`) |
| 69 | Kitap, elle yazılan kod | Kancalar sayfası artık olmayan `useEffects`i anlatıyor, dört kancayı anmıyordu. Elle yazılan 76 kod parçası hiçbir yerde derlenmiyordu | `kitap/baslangic/kancalar.md` | düzeltildi, `apps/kitap/test/kod.test.ts` kitaptaki her parçayı iki kütüphanenin tipleriyle denetler |
| 70 | Native Storybook'un kabuğu | `/native/` Storybook'un pembe hâliyle, İngilizce ve boş araç çubuğuyla açılıyordu. Öbür markaların Storybook'u da TofyGo gibi giyiniyordu | `/native/`, 1280 px | düzeltildi, iki Storybook aynı kabuğu giyer; adı, rengi ve fontu derlendiği markadan okunur (`apps/docs/.storybook/dress.ts`). `build-site.ts` giyinmemiş kabukta durur |
| 71 | Storybook araç çubuğu, 1280 px | On ayarın sözleri uzundu, ses düğmesi ekranın dışında kalıyordu | web Storybook, Button hikâyesi | düzeltildi, sözler kısaldı |
| 72 | Kutlama, son doğru cevabın ardından | Kutlamanın sesi sonucun sesini kesiyor ya da hiç duyulmuyordu. Ekran kapanınca ses sürüyordu | Son cevaptan 300 ms sonra "Next" | düzeltildi, kutlama sonucun bitmesini bekler, ekranla birlikte susar: `test/moments/celebration.test.tsx` |
| 73 | Telefon sessizdeyken | Efekt ve müzik yine çalabiliyordu, susturmak uygulamaya kalıyordu | `packages/player/src/native/mode.ts` | düzeltildi, sessiz mod varsayılandır; öğretilen kelime duyulur. Gerçek telefonda denenmedi |
| 74 | Konuşma | Müzik kayıt başlarken çalıyordu. Uygulamanın çaldığı kelime bitmeden mikrofon açılabiliyordu | `test/moments/speech.test.tsx` | düzeltildi, müzik "sıra sende" ile susar, mikrofon kelimenin bitmesini bekler |
| 75 | Azaltılmış hareket, sesli anlar | Görüntü ilk karede tamamken ses 760 ms sonra geliyordu | Azaltılmış harekette şehir kutlaması | düzeltildi, an ilk vuruşundan başlar |
| 76 | `SoundWelcome` | Sesi açan ilk dokunuşun kendi sesi duyulmuyordu. Hiç sesi olmayan markada da soru soruluyordu | `sound-welcome--overview`, Kerte | düzeltildi, dosya inince çalar; sesi olmayan markada soru çizilmez |
| 77 | Pırpır, anahtarın sesi | Nota, topuzun karşıya vardığı kareden 46 ms uzaktaydı | Pırpır ile `touch.test.tsx` | düzeltildi, derleme anahtarın vuruşunu da denetler (`strike.ts`) |
| 78 | Tam ekran durumlar, yatay telefon | Ana buton ekranın dışında kalıyordu: kutlama, gün sonu, bağlantı, uzun yükleme | 844 × 390 ve 667 × 375 px | düzeltildi, çizim ile yazı yan yana durur: iki `internal/state-screen.test.tsx` |
| 79 | `JourneyMap` | Tofy yolun kıvrımlarında geri geri yürüyordu | `journey-map--going-back`, `long-road` | düzeltildi, yönü attığı adımdan gelir |
| 80 | `Stamp`, `Avatar` | Markanın çizmediği şehirde damga boş kalıyordu | `stamp--undrawn` | düzeltildi, damgada yerin adı yazar; beş uzunlukta adın çerçeveye sığdığı ölçülür |
| 81 | `Toast` | Haber, çağıran ekranın değil kökteki sağlayıcının kitlesiyle görünüyordu: çocuk ekranındaki kırmızı haber uyarmıyordu | Yetişkin kökte çocuk ekranı | düzeltildi, `Toast.test.tsx` iki platformda |
| 82 | Silen örnekler | SwipeActions, ContextMenu ve Toast örnekleri geri almadan ve sormadan siliyordu | `swipe-actions--overview` | düzeltildi, örnek ya geri alma sunar ya onay sorar |
| 83 | `IconButton`, kırmızı | Yazısız kırmızı ikon neyin silineceğini söylemiyordu | `icon-button--overview` | kaldırıldı, silen iş yazılı butondur; `danger-button` kuralı yakalar |
| 84 | Kendi pozunu ekleyen marka | Derleme duruyordu. Dört zorunlu poz da TofyGo’nun çizimlerinin adını taşıyordu (bavul, harita) | `packages/brand/test/character.test.ts` | düzeltildi, adlar yeri söyler: `welcome`, `loading`, `empty`, `offline` |
| 85 | Çizimi olmayan marka | On üç web, dört native testi yalnızca çizimi olan markada geçiyordu; kılavuzla kurulan yalın marka hiç denenmiyordu | `node scripts/verify.ts --only bos-marka` | düzeltildi, bütün bileşen testleri boş klasörden kurulan markayla da koşar |
| 86 | Karakter çizimleri, iki platform | Poz ile hareket arasında karakter birkaç kare kayboluyor ya da iki kez görünüyordu | `peek-in`, `pass-by`, `jump` kare kare | düzeltildi, her an tek çizim vardır: `CharacterStage.test.tsx` |
| 87 | Yerine yenisi gelen sayı ve söz | `InkCounter`, `SpeakButton`, `VisitedDays` ve `Button` değişirken birkaç kare boş kalıyor ya da iki söz üst üste okunuyordu | Kare kare çekim | düzeltildi, eskisi yenisi gelirken söner |
| 88 | Native odak halkası | `Toolbar`, `SwipeActions` ve `Breadcrumbs` halkanın kenarını kesiyordu | Klavyeyle gez | düzeltildi, halka satırın içinde çizilir |
| 89 | Kayan pencere içeriği | Uzun içerikte başlık ve butonların nerede bittiği görünmüyordu; kapatma butonu uzun başlığa değiyordu | `dialog--long-content`, 390 px | düzeltildi, içerik kayarken iki kenarda çizgi belirir |
| 90 | Bağlantı gidip gelince | Çizim inerken bağlantı kesilirse karakterin yeri bağlantı gelince de boş kalıyordu | Ağı kapatıp `offline-state--default` | düzeltildi, bağlantı gelince çizim yeniden iner |
| 91 | `PassportPage`, telefon ve tablet | Damga satırlarının arası açılıyor, alt blok menünün altında kalıyordu | 820 × 1180 ve 360 × 800 px | düzeltildi, `PassportPage.test.tsx` |
| 92 | Pırpır, başlıklar | Başlık fontunda Ş, ş, Ğ, ğ ve İ yoktu; tarayıcı bu harfleri yedek fontla ince çiziyordu | Türkçe başlık, "Şehirler" | düzeltildi, font değişti. Türkçe harfi eksik fontla marka derlenmez: `packages/brand/build/check.ts` |
| 93 | Deneme markaları, telefon resimleri | Resmin üst ve alt kenarında saydam bir çizgi kalıyordu | `packages/art/test/native.test.ts` | düzeltildi, çizim kenara kadar dolar |
| 94 | `DayDone`, maskotu olmayan marka | Gün sonunda karakterin yerinde dört yalın kare duruyordu | `day-done--default`, Kerte | düzeltildi, yerinde ay durur |
| 95 | İlk yükleme | Yalnızca belgenin kullandığı ad çevirici her uygulamanın ilk yüküne giriyordu | `packages/art/test/loading.test.ts` | düzeltildi, belgeye taşındı: çizim listesi 9.067 bayttan 8.765 bayta indi |
| 96 | Formlar, yapışkan alt çubuk | Klavyeyle gezerken alanın odak halkası çubuğun 20 px altına giriyordu | 390 × 664 px, Tab ve Shift + Tab | düzeltildi, `internal/pinned.test.tsx` |
| 97 | Kapalı alan | Koyu temada boş alanın yer tutucusu dolu alanın yazısından parlaktı. Kapalı artırma butonunun zemini yalnızca iki yerde beliriyordu | `text-field--overview`, `number-input--overview` | düzeltildi, `internal/field-action.test.tsx` |
| 98 | Tablodaki onay kutusu | Odak halkası yandaki ilk harfin üstünden geçiyordu | `table--overview`, klavyeyle | düzeltildi, halka yalnızca kutuyu sarar: `internal/choice.test.tsx` |
| 99 | `CityWindow`, koyu tema | Dar pencerede akşam parmağı zeminle aynı renkteydi, dört parmaktan üçü görünüyordu | `city-window--narrow`, koyu | düzeltildi, günün dört saati kendi renk grubundan gelir: `day.*` |
| 100 | Çizimli kartlar, koyu tema | Çizimin arkasındaki leke karttan ayrılmıyordu | `answer-option--overview`, koyu | düzeltildi, `surface.picture` |
| 101 | `SafeAreaScreen`, native | Son öğe, alt çubuktan taşan karakterin başının altında kalıyordu | Soru ekranı, ipucu açıkken | düzeltildi, sondaki pay büyüdü |
| 102 | Seçenek listeleri | Dar bir alandan açılan liste alan kadar daralıyor, adlar üç satıra iniyordu | `filter-bar--overview`, 390 px | düzeltildi, liste en az 240 px: `option-list.min-width` |
| 103 | `Celebration` | Karakter damgadan sevince geçerken boy değiştiriyordu, damganın izi son karede siliniyordu | Kare kare çekim | düzeltildi, `packages/motion/test/stand.test.ts` |
| 104 | Koyu ve canlı zeminler | Hata cümlesi ve durum işaretleri mor ve turuncu zeminde okunmuyordu | `surface--with-form` | düzeltildi, yazının rengine geçerler; on zeminde kontrast ölçülür |
| 105 | Sakin zemin | İkincil buton zeminle aynı tondaydı, kayboluyordu | `surface--with-form` | düzeltildi, `fill.secondary.on-calm` |
| 106 | Sayfa izi, koyu tema | Dev iz kartla aynı renkteydi, kart onun üstünde kenarsız görünüyordu | Ayarlar ekranı, koyu | düzeltildi, mürekkebin en koyu basamağı eklendi |
| 107 | Yan yana kartlar, native | Kart yazısı kadar daralıyordu, web'deki eşi iki kat genişti | Sekiz kart 844 px'te | düzeltildi, `internal/basis.test.tsx` |
| 108 | %200 yazı denetimi, native | Denetim kök yazı boyunu değiştiriyordu, native önizleme pikselle çiziyordu: hiçbir şey büyümeden "geçti" diyordu | İlk gerçek ölçüm: 821 örneğin 28'inde sorun | düzeltildi, önizleme telefonun yazı boyunu ve satır bilgisini verir. Uzun kelime artık yanına sığmayınca alta iner: `internal/word-width.test.tsx` |
| 109 | `SoundSettings`, `SoundWelcome` | Ses kapalıyken "Dene" ilk basışta duyulmuyordu: dosya inerken ses kapanıyordu | Yavaş ağda ilk basış | düzeltildi, `packages/player/test/node/settings.test.ts` |
| 110 | `RangeSlider`, native | Üst üste duran iki topuz sola çekilemiyordu | İkisi de 100'deyken sola çek | düzeltildi, `RangeSlider.test.tsx` |
| 111 | `Slider`, `RangeSlider`, web | Fareyle basınca klavyenin odak halkası beliriyordu. Aralık şeridinin yuvarlak ucuna dolu renk sızıyordu | `range-slider--overview` | düzeltildi, `RangeSlider.test.tsx` |
| 112 | `ThemeSwitch`, native | 320 px'te üç seçenek yarım piksel için iki satıra bölünüyordu | `theme-switch--default`, 320 px | düzeltildi, `SegmentedControl.test.tsx` |
| 113 | `LanguageSwitch`, native | Arapça dil adı satırın öbür ucunda duruyordu | `language-switch--overview` | düzeltildi, bütün adlar aynı hizada başlar |
| 114 | Kayan alanlar, native önizleme | Klavye odağında tarayıcının siyah halkası çıkıyordu | `scroll-area--rows`, Tab | düzeltildi, ortak halka: `internal/focus-ring.tsx` |
| 115 | `JourneyMap`, yüksek karşıtlık | Gidilen yol ile kalan yol aynı görünüyordu | Zorunlu renk kipi | düzeltildi, iki ayrı sistem rengi |
| 116 | `SegmentedControl`, native | Sayfa açılırken ya da telefon dönerken kap bir an dar durursa ölçülen yazı hep dar kalıyordu, "Mon" ve "Easy" ortadan bölünüyordu | `segmented-control--overview`, 360 px, yazı %200 | düzeltildi, yazılar görünmeyen ve eni sınırsız bir cetvelde ölçülür: `internal/room.tsx`, `useRuler` |
| 117 | Küçülen başlık ve cümleler, native | Dar yerde küçülen yazı, kap genişleyince eski boyuna dönmüyordu | 390 pikselden 840 piksele geniş | düzeltildi, `Heading.test.tsx` |
| 118 | Uyarı, ipucu ve liste satırı, native | İki satırlık cümlenin ikonu cümlenin ortasına iniyordu | `alert--in-card`, 390 px | düzeltildi, ikon ilk satırda durur: `internal/line-box.tsx` |
| 119 | `AudioPlayer` | %200 yazıda "10" sayısı atlama butonunun kenarına değiyordu | `audio-player--overview`, yazı %200 | düzeltildi, buton yazıyla büyür: `player.jump.padding` |
| 120 | Şehir sahneleri | İstanbul ve Londra çizimlerinin en alt satırı ile en sağ sütunu başka renkteydi, kenarda ince bir çizgi görünüyordu | `city-window--overview`, 2 kat yakın | düzeltildi, kaynak çizim kırpılır: `brands/tofygo/tools/art/kit.ts` |
| 121 | `Checkbox`, native | Odak halkası yalnızca satırı sarıyor, altındaki hata cümlesinin üstünden geçiyordu | Yetişkinde hatalı kutu, klavyeyle | düzeltildi, halka cümleyi de sarar |
| 122 | Salt okunur alanlar, native | Ekran okuyucu alanın değiştirilemediğini söylemiyordu | `readOnly` verilen dokuz alan | düzeltildi, `common.readOnly` metni ipucuna eklenir |
| 123 | `Carousel` | Ucu görünen komşu kart, odaktaki kartın halkasını örtüyordu | `carousel--overview`, klavyeyle | düzeltildi, iki platformda `Carousel.test.tsx` |
| 124 | `ProgressBar` | Adı gizli çubuğun üstünde görünmeyen onay işareti için 48 piksellik boşluk kalıyordu | `hideLabel` verilen çubuk | düzeltildi, iki platformda `ProgressBar.test.tsx` |
| 125 | Keskin köşeli marka | Kerte'de köşeler sıfırken etiketler ve ilerleme çubukları yuvarlak kalıyordu | `badge--overview`, `progress-bar--overview`, Kerte | düzeltildi, `radius.tag` ve `radius.bar` markanındır |
| 126 | Bileşen token'ları | 301 ölçü elle yazılmıştı, 24 token hiçbir yerde okunmuyordu | `packages/tokens/test/used.test.ts` | düzeltildi, ölçüler ham ölçeğe bağlanır. Elle yazılan ölçü derlemeyi durdurur, okunmayan token testi düşürür |
| 127 | Vuruş anları | Sesin hangi milisaniyede vurduğu iki yerde elle yazılmıştı: hareket değişse ses yerinde kalırdı | `packages/brand/build/strike.ts` | düzeltildi, süreler token'dan okunur: `packages/tokens/build/duration.ts` |
| 128 | `Slider`, `RangeSlider`, koyu tema | Dolu kısımdaki basamak çentiği seçilmiyordu: kontrast 2,29:1, yüksek karşıtlıkta 1,41:1 | `slider--steps`, koyu | düzeltildi, üç markada en az 5,29:1: `Slider.test.tsx` |
| 129 | `Calendar`, `DatePicker` | Dar kapta büyük boyun günü yumurta gibi uzuyordu. %200 yazıda sayı ve gün adı çerçeveyi, tarih de alanı aşıyordu | `calendar--overview`, 320 px; yazı %200 | düzeltildi, gün kare kalır, alan yazıyla uzar: `Calendar.test.tsx`, `DatePicker.test.tsx` |
| 130 | `SegmentedControl`, Pırpır | 390 pikselde en büyük boy bir küçüğünden kısaydı, yazıları sıkışıktı | `segmented-control--overview`, 390 px, Pırpır | düzeltildi, sıkışan dizi kabın enini doldurur: `SegmentedControl.test.tsx` |
| 131 | `WordCard`, web | "Dinle"ye basınca kart da 2 piksel iniyor, seçilmiş gibi duruyordu | `word-card--overview`, Dinle butonuna bas | düzeltildi, yalnızca buton iner: `WordCard.test.tsx` |
| 132 | `FeedbackBar`, `SpellRow`, azaltılmış hareket | "Henüz değil" sesi işaretten 101 ms sonra geliyordu | `motion: reduce`, yanlış cevap | düzeltildi, ses işaretle aynı anda başlar: iki platformda `FeedbackBar.test.tsx`, `SpellRow.test.tsx` |
| 133 | `Alert`, `Banner`, `Toast`, `HintButton`, native | Pencere bir an daralınca buton yazısı yarı boyda kalıyordu. Telefon yan dönünce alta inmiş balon yerine çıkmıyordu | `toast--overview`, yazı %200; telefonu döndürmek | düzeltildi, `Heading.test.tsx` ve `internal/word-width.test.tsx` |
| 134 | `Slider`, `RangeSlider` | Safari'de ok tuşundan sonra topuz fareyle tutulunca odak halkası sönmüyordu | `range-slider--overview`, WebKit; ok tuşu, sonra fare | düzeltildi, `RangeSlider.test.tsx` WebKit'te |
| 135 | `LoadingState`, iki platform | Yatay telefonda açıklama iki satıra inince buton ekranın 12 px altında kalıyordu | `loading-state--long`, 667×375, Pırpır markası | düzeltildi, `internal/state-screen.test.tsx` |
| 136 | `@ds/brand` | Tek bir `Button` kullanan uygulama markanın kelime logosunu da indiriyordu: 6,8 KB, sınır 6 | `pnpm size` | düzeltildi, 5,4 KB |
| 137 | Kitabın görselleri | Toplam 28,6 MB'a çıkmıştı, sınır 28 | `node apps/kitap/src/gorseller.ts` | düzeltildi, 27,3 MB; gözle fark yok |
| 138 | `HintButton`, `ListItem`, `Alert`, `Toast`, native | Ekran daralırken yazı da büyüyünce kelime ortadan bölünmüş kalıyordu | `hint-button--large`, 390 px'ten 360 px'e, yazı %200; on geçişin ikisi | düzeltildi, `internal/word-width.test.tsx`; on geçişin onu temiz |
| 139 | `Timeline` native, `FilterBar` web | 47 harflik tek kelime 320 px'te satırdan taşıyordu | `node scripts/acceptance.ts --only uzun` | düzeltildi, aynı deneme 588 örnekte temiz |
| 140 | Kitap | %200 yazıda bileşen adı listeyi 409 px'e genişletiyordu, ekran 390 px | `/bilesenler/form/`, 390 px, yazı %200 | düzeltildi, `apps/kitap/src/denetim.ts` |
| 141 | `VisitedDays`, iki platform | Yazı %200 olunca telefonda "Mon" ve "Wed" kesiliyordu. Gün için ayrılan 28 px üç markada da dardı: en geniş ad 32 ile 33 px | `visited-days--default`, 360 px, yazı %200, Kerte ve Pırpır | düzeltildi, ad ölçülür; iki platformda `VisitedDays.test.tsx` |
| 142 | `ButtonGroup`, `RadioGroup`, `CheckboxGroup`, native | Ekran değişirken alınan dar ölçü geniş ekranda da geçerli sayılıyordu; üç buton 1280 px'te 27 px taştı | `button-group--narrow`, 390 px'ten 1280 px'e, yazı %200 | düzeltildi, `internal/natural-widths.test.tsx` |
| 143 | `CopyButton` örneği | Belgedeki "Copied" örneği kendi butonuna her saniye yeniden basıyordu: söz sönüp beliriyor, ekran okuyucuya her saniye okunuyordu | `copy-button--done` | düzeltildi, örnek bir kez basar |
| 144 | `DateRangePicker`, yazı %200 | İlk gün "09/14/20…" diye kesiliyordu: yazı 192 px ister, alan 184 px'ti | `ekranlar-sinif-formu--default`, 390 px, yazı %200 | düzeltildi, web'de `DateRangePicker.test.tsx` |
| 145 | `DateRangePicker`, dar telefon | Aralık takvimi beş sütuna düşüyordu, hafta günleri alt alta gelmiyordu | `ekranlar-sinif-formu--default`, 360 px | düzeltildi, yedi sütun; web'de `DateRangePicker.test.tsx` |
| 146 | `DateRangePicker`, 356 ile 388 px arası | İkinci uç "MM/DD/Y…" diye kesiliyordu | `ekranlar-sinif-formu--default`, 375 px | düzeltildi, web'de `DateRangePicker.test.tsx` |
| 147 | `ErrorSummary`, `Form`, iki platform | Hata düzelince satırı kalkıyor, yazılan alan tek karede 61 px sıçrıyordu. Son hatada 135 px daha kayıyordu | `form--default`, 390 px; hatayı yazarak düzeltmek | düzeltildi, düzelen satır yerinde tik alır; iki platformda `ErrorSummary.test.tsx`, `Form.test.tsx` |
| 148 | `Form`, iki platform | Hata listesi tek karede geliyordu: native'de alan 194 px, buton 252 px sıçrıyordu | `form--default`, 390 px, "Save the class" | düzeltildi, yeri 280 ms'de kayarak açılır; `internal/moving.test.tsx` |
| 149 | Form alanları, `FieldMessage`, `Checkbox`, iki platform | İleti gelince alttaki buton tek karede 29 px iniyordu. Butonun kenarına basan parmak ikinci dokunuşta boşa düşüyordu | `text-field--checking`, `fieldset--checking`, 390 px | düzeltildi, en büyük adım 4,9 px; iki platformda `internal/moving.test.tsx` |
| 150 | `AlertDialog`, `Dialog`, `Sheet`, klavye | Silme bitince kendisini açan buton kalkmışsa odak sayfanın başına düşüyordu; "The map is deleted." okunmuyordu | `ekranlar-ayarlar--default`, 1280 px, yalnız klavye | düzeltildi, `AlertDialog.test.tsx` |
| 151 | Öğretmen paneli ekranı | Sınıfta çocuk yokken buton "Give a task to 0 children" diyor ve çalışıyordu | `ekranlar-ogretmen-paneli--new-class` | düzeltildi, boş sınıf çocukları nasıl ekleyeceğinizi söyler |
| 152 | Ebeveyn raporu ekranı | Görevsiz haftada başlığı dolu, içi boş bir kart ve dört ayrı sıfır duruyordu | `ekranlar-ebeveyn-raporu--quiet-week` | düzeltildi, sessiz haftanın kendi cümlesi var |
| 153 | Öğretmen paneli ekranı, "To print" | Satıra basınca hiçbir şey olmuyordu | `ekranlar-ogretmen-paneli--default`, 1280 px | düzeltildi |
| 154 | `Toast` | Haber altı saniye boyunca başlığın üstünde duruyor | `ekranlar-ogretmen-paneli--default`, 390 px | bilinçli: altta ana buton ve menü durur. Haber kapatılabilir ve kendiliğinden gider |
| 155 | `Table`, seçme kutusu | Üzerine gelince zemin adın ilk harfine biniyor ve onu solduruyordu | `ekranlar-ogretmen-paneli--default`, 1280 px | düzeltildi, `Table.test.tsx` |
| 156 | Ayarlar ekranı | Tablette satırların sağ kenarı ile seçicinin kenarı arasında 44 px vardı. Tablette ve bilgisayarda da "Same as phone" yazıyordu | `ekranlar-ayarlar--default`, 820 px | düzeltildi |
| 157 | Ebeveyn raporu ekranı | "14 görev" yazıyor, altında üç satır vardı; hepsini gösteren buton yoktu | `ekranlar-ebeveyn-raporu--default` | düzeltildi |
| 158 | `Table`, web | Satırlar gelince "Level" 33 px, "Status" 64 px sağa kayıyordu | `table--loading`, 1280 px | düzeltildi, sütunun payı baştan belli; `Table.test.tsx` |
| 159 | `Image`, web | Yuvarlak köşeli resmin yer tutucusu sivri köşeli, büyük bir kareydi | `ekranlar-ebeveyn-raporu--default`, yavaş bağlantı | düzeltildi, `Image.test.tsx` |
| 160 | Konuşma ekranı, iki platform | Başarı çubuğu gelince sayfa web'de 111 px, native'de 205 px kayıyordu. Kapatma butonu ekrandan çıkıyordu | `ekranlar-konusma--default`, 390×844 | düzeltildi, üç boyda kayma 0; `FeedbackBar.test.tsx`, native `SpeakButton.test.tsx` |
| 161 | Yolculuk sayfası, iki platform | Harita en tepeden açılıyordu, Tofy menünün altında kalıyordu | `ekranlar-pasaport--default`, 390×844, "Journey" | düzeltildi, `scrollToCurrent`; iki platformda `JourneyMap.test.tsx` |
| 162 | Karşılama ekranı | "Open passport" pasaportu açmıyor, en başa dönüyordu | `ekranlar-karsilama--default` | düzeltildi, gerçek pasaport açılır |
| 163 | Soru, cevap ve konuşma ekranları, web | Sayfa 1 px taşıyor, sağda boş bir çubuk çıkıyordu | `ekranlar-soru--default`, 1280×800 | düzeltildi, `FeedbackBar.test.tsx` |
| 164 | `CharacterStage`, web | Damga anında Tofy'nin gövdesi tek karede yüzde 10 küçülüyordu | `ekranlar-karsilama--default`, damga | düzeltildi, `CharacterStage.test.tsx` |
| 165 | Tablet kenarı, iki platform | 820 px'te kenar boşluğu 24 px, ders ekranında 70 px'ti. Tam ekranın ana butonu her boyda 56 px'ti | `ekranlar-karsilama--default`, 820 px | düzeltildi, kenar 32, buton 64 px; `SafeAreaScreen.test.tsx` |
| 166 | Native önizleme | Başlığın son kelimesi tek başına alt satırda kalıyordu | `ekranlar-cevap--correct`, 390 px | düzeltildi, satırlar dengelenir |
| 167 | `Toast`, `Banner`, `Chip`, `FileUpload` örnekleri | Kapatma, kaldırma ve geri alma butonları hiçbir şey yapmıyordu | `toast--default`, `banner--closable`, `chip--removable`, `file-upload--with-files` | düzeltildi, iki platformda tıklanarak denendi |
| 168 | Gün sonu ve pasaport ekranları | Ekran tek karede değişiyordu, öbür ekranlar kayıyordu | `ekranlar-gun-sonu--default`, `ekranlar-pasaport--default` | düzeltildi, `ScreenTransition`; şehre gidişte Tofy yürür |
| 169 | Pasaport ekranı | "You are in Tokyo." diyen ekranın butonu da "Open Tokyo" idi; ilk basış boşa gitmiş gibi görünüyordu | `ekranlar-pasaport--default` | düzeltildi, pasaporttaki buton "Go to Tokyo" der |
| 170 | `Table`, iki platform | Sıralarken kartlar yolun ortasında tek yığına biniyor, 134 ms okunmuyordu | `table--default`, 390 px | düzeltildi, yeri değişen satır yeni yerinde belirir; iki platformda `internal/moving.test.tsx` |
| 171 | `TagInput`, iki platform | Etiketler birbirinin üstünden geçiyor, alan tek karede 56 px sıçrıyordu | `tag-input--filled`, 390 px | düzeltildi, iki platformda `internal/moving.test.tsx` |
| 172 | `VisitedDays`, `PassportPage`, native | Kap bir an çok dar ölçülünce eksi boylu çizim konsola hata yazıyordu | GitHub, `axe-native` | düzeltildi, iki bileşenin native testi |
| 173 | Firefox testleri | Pencerenin boyu eninden sonra geliyor, test eski boyda başlıyordu | GitHub, Firefox | düzeltildi, `overlay-motion.test.tsx` ikisini de bekler |
| 174 | `CityWindow`, native | Satırda daralmıyor, yanındaki yazıyı sıfıra indiriyordu | `ekranlar-pasaport--default`, 1024 px, native | düzeltildi, `internal/basis.test.tsx` |
| 175 | Pasaport ekranının şehir sayfası, web | Yazı bir harflik sütuna iniyor, "Open Tokyo" ekranın 167 px altında kalıyordu | `ekranlar-pasaport--default`, 844×390 | düzeltildi, sekiz boyda iki platformda buton ekrandadır |
| 176 | `ScreenTransition`, iki platform | Yeni soru, öncekinin kaydığı yerde açılıyordu; sorunun başı görünmüyordu | `ekranlar-soru--default`, 390×360 | düzeltildi, iki platformda `ScreenTransition.test.tsx` |
| 177 | `ScreenTransition`, native | Araya yeni bir kap koyuyordu: içindeki ekran web'den başka genişlikte kırılıyordu | `ekranlar-pasaport--default`, 844 px | düzeltildi, `ScreenTransition.test.tsx` |
| 178 | `JourneyMap`, web | Bulunulan durağı ortaya getirirken çerçevenin durduğu belge sayfasını da kaydırıyordu | `journey-map--belge` | düzeltildi, `internal/pinned.test.tsx` |
| 179 | Soru ekranı, tablet | Dikey tablette şehir pencereleri son şıkkın altına giriyordu: 600 ile 839 px arasında 21-64 px | `ekranlar-soru--default`, 768×1024 | düzeltildi, dik ekranda pencereler alt yarıda kalır; `Surface.test.tsx`, iki platform |
| 180 | `TagInput`, native | Bir etiket silinince kalanlar bir an kayboluyordu | `tag-input--filled`, ×  | düzeltildi, tek satırda kalanlar kayar; `moving.test.tsx` |
| 181 | Alanlar ve `ErrorSummary`, web | Hata özeti açılırken aşağı kayan alan, özetin yazısının üstünden geçiyordu | `form--default`, "Save the class" | düzeltildi, `internal/moving.ts`; her kareye bakan test |
| 182 | `CityWindow`, iki platform | Hareketin bittiği anda dokunulursa içeri iki kez giriliyordu: uygulama ekranı iki kez açardı | `city-window--default` | düzeltildi, `CityWindow.test.tsx`; Firefox testinde görüldü |
| 183 | `DatePicker`, `TimePicker`, `DateRangePicker` | Firefox’un kendi hata balonu değer düzelince de açık kalıyor, alttaki butonu örtüyordu | Yanlış saat, "Save", doğru saati yapıştır, "Save" | düzeltildi, `internal/typed-picker.tsx`; Firefox testleri geçiyor |
| 184 | `DateRangePicker`, Pırpır | %200 yazıda boş kutu dolusundan 10 px uzundu: örnek yazının satırı fontun kendi satırından geliyordu | `BRAND=pirpir`, `date-range-picker--overview` | düzeltildi, `DateRangePicker.test.tsx`, üç marka |
| 185 | Stil dosyası | 20 yeni bileşenle birlikte bütçesini 9 bayt aşıyordu | `pnpm size` | düzeltildi: iç adlar kısaltılır, sonuç geri açılıp aslıyla karşılaştırılır; 59,7 KB, sınır 60,3 KB ([0018](../decisions/0018-boyut-butcesi.md)) |
| 186 | `CharacterStage`, web | Yürürken ve cevap anında karakterin görüntüsü sesin 18-50 ms önüne geçiyordu: ses ayrı bir saatten sayılıyordu | Stüdyoda `character-walk` | düzeltildi, ses vuruşun çizildiği karede başlar; çizimi bilerek ağırlaştıran test, stüdyoda 42 anın en büyük farkı 22 ms |
| 187 | `CoachMark`, web | Gösterilen buton yapışkan başlığın altına girince balon açık kalıyor, başlığın üstünde duruyordu | `coach-mark--belge`, sayfayı kaydır | düzeltildi, `internal/pinned.ts` başlığın payını hesaba katar; `CoachMark.test.tsx` |
| 188 | `QuestionHeader`, `MemoryTile`, `LetterTile` | "Question 3 of 10" cümlesini uygulama elle yazıyordu; Türkçe arayüzde de İngilizce okunuyordu, hazır metin ise hiç kullanılmıyordu | Soru ekranı, `locale="tr"` | düzeltildi, `position={{ value: 3, total: 10 }}`; cümleyi bileşen ekranın dilinde kurar, iki platformda test |
| 189 | `Banner`, `Alert`, `Toast`, iki platform | 200 px dolayında buton yazının hizasına sıkışıyor, kelimesi ortadan bölünüyordu | `banner--belge`, 600 px | düzeltildi, daralan girintidir; 180-620 px arasını tarayan test |
| 190 | `SpellRow`, iki platform | Dar telefonda kelimenin yuvaları 3+3, tepsideki harfler 5+1 diziliyordu; son harf alt satırda tek kalıyordu | `spell-row--overview`, 375 px | düzeltildi, tepsi de ortasından bölünür; iki platformda test |
| 191 | Kitap, bileşen sayfaları | "Ne zaman kullanılır" telefonda 1.094, bilgisayarda 1.101 piksel aşağıda başlıyordu | Kitapta `button`, `table` | düzeltildi, kapak kısaldı ve bu bölüm öne alındı; kitap denetimi ilk ekranı ölçer |
| 192 | Kitap ve Storybook | İki belge birbirine bağlanmıyordu: kitaptan token gezginine, haritaya ya da ikon aramaya yol yoktu | Kitapta Renk, Storybook'ta Button | düzeltildi, eşi olan her sayfa öbürüne bağlanır; kitap testi |
| 193 | Kitap araması | "modal", "snackbar", `#8350da` ve token adı sonuç vermiyor, çıkış yolu da önerilmiyordu | Arama kutusu | düzeltildi, eş ad, renk kodu ve 320 token bulunur, boş sonuçta en yakın adlar önerilir; `ara.test.ts` |
| 194 | Kitap, Başlarken | Yalnız geliştiriciye yol vardı; tasarımcı, yazar ve yönetici nereden başlayacağını bulamıyordu | `/baslangic/` | düzeltildi, dört rol için üçer adım; kitap testi |
| 195 | Kitap, Token listesi | Süzgeç yoktu, sayfa telefonda 49.593 piksel uzundu; renk karesi kodundan ayrılıp öbür satıra düşüyordu | `/temeller/token-listesi/`, 390 px | düzeltildi, süzgeç ve kapalı başlayan aileler; kitap testi ve denetimi |
| 196 | Kod kutuları, kitap ve Storybook | Uzun satır kutunun kenarında haber vermeden kesiliyordu | İlk ekran, Dil ve Performans sayfaları | düzeltildi, satır kendi girintisinden alta iner, kopyalanan kod değişmez; `audit-docs.ts` `cutCode`, kitap denetimi |
| 197 | Kitap, Örnek ekranlar | Ekran kartının resmi 98 piksel genişti, içindeki yazı okunmuyordu | `/ekranlar/`, 1280 px | düzeltildi, denetim 240 pikselden dar resmi geri çevirir |
| 198 | Kitap, telefon ekranları | Telefon için çizilen ekran 664 piksel genişlikte gösteriliyordu; üçüncü şık şehir pencerelerine biniyordu | `/ekranlar/soru/` | düzeltildi, kitapta telefon genişliğinde durur; ekranın kendisi de 600-820 px arasında gözle bakıldı |
| 199 | Harita ve token gezgini | Seçim bir dokunuş geriden geliyordu: kart önceki parçayı gösteriyordu | `temel-harita`, `temel-tokenlar`, Storybook penceresinde | düzeltildi, `acceptance.ts` `harita` |
| 200 | Bölüm bağlantısı | `#kod` ile açılan sayfada canlı örneğin kutusu 14.748 piksele uzuyordu | `button--belge#kod` | düzeltildi, `audit-docs.ts` `linked` |
| 201 | Canlı örnek | NavigationBar, CoachMark ve Tofy örnekleri sayfanın yapışkan çubuğunun üstüne çıkıyordu | `navigation-bar--belge`, sayfayı kaydır | düzeltildi, `audit-docs.ts` `underBar` |
| 202 | Bağları bölümü | 22 sayfada ekran vardı ama bileşen o karede görünmüyordu, 86 sayfada ekran hiç yoktu | `filter-bar--belge` | düzeltildi: 140 bileşenin hepsi en az bir gerçek ekranla bağlı; o karede görünmüyorsa ne zaman geleceği yazılır; `acceptance.ts` `sayfalar` |
| 203 | Gerçek ekran altyazısı | TextField ekranın en üstünde dururken altyazı "ilk karede görünmez" diyordu | `text-field--belge` | düzeltildi, aynı deneme |
| 204 | Token izi | Çerçeve butonun ilk ve son harfinin üstünden geçiyordu | `button--belge`, Token izi | düzeltildi, `acceptance.ts` `iz` |
| 205 | Ses stüdyosu | Ölçülmüş an her seçimde yeniden ölçülüyor, ses dört saniye sonra geliyordu | `temel-ses--belge`, Şehir bitti | düzeltildi, ölçü bellekte durur; `acceptance.ts` `studyo` |
| 206 | Ses stüdyosu | Yürüyüş döngüsünü ileriden başlamış sayıyor, var olmayan bir gecikme gösteriyordu | `#studyo=character-walk`, birkaç kez yenile | düzeltildi, aynı deneme altı açılışa bakar |
| 207 | Storybook, görünen adlar | Tablolar `--ds-` ve `.ds-` önekiyle yazıyordu; paketteki önek `tg` olduğu için adı kopyalayanın stili bağlanmıyordu | Yazı sayfası, AlertDialog | düzeltildi, `audit-docs.ts` `wording` |
| 208 | Boşluk ve Başlangıç sayfaları | Telefonda "Search" ve "Kopyala" butonları kelimenin ortasından bölünüyordu | `temel-bosluk`, `baslangic`, 390 px | düzeltildi, `audit-docs.ts` `splitWords` |
| 209 | Dil sayfası | Çocuk ekranında hazır sözlerin de çevrildiğini söylemiyordu | `temel-dil--belge`, Kod | düzeltildi, cümle koddan doğrulandı |
| 210 | Ekran okuyucu denetimi | Türkçe satırlar örneğin hiç söylemediği sözleri bekliyordu; denetleyen kişi olmayan bir hata yazardı | `temel-ekran-okuyucu--belge`, TR | düzeltildi, `audit-docs.ts` `misheard` |
| 211 | İkon bul | Dokunulan ikonun ayrıntısı telefonda 12.090 piksel yukarıda açılıyordu | `temel-ikonlar--belge`, son ikonlar | düzeltildi, karonun altında açılır; `audit-docs.ts` `detail` |
| 212 | Storybook listeleri | Logo, rol ve poz listelerinde madde noktası ve soldan 40 piksel boşluk kalmıştı | `temel-cizimler--belge` | düzeltildi, `audit-docs.ts` `bullets`, `leaking` |
| 213 | Prop altyazıları | Ters tırnaklar ham duruyordu | `toast--belge` | düzeltildi, `audit-docs.ts` `wording` |
| 214 | Tokenlar sayfası | Cümle "aşağıdan yukarı" diyordu, çizim soldan sağa akıyordu | `temel-tokenlar--belge` | düzeltildi, cümle yönü değil sırayı söyler |
| 215 | Hareketli ikonlar, kitap ve Storybook | "Dokuz hareket var" yazıyordu, kaynakta on bir vardı; oynayan tek ikon yoktu | `temel-ikonlar--belge` | düzeltildi, sayı ve karolar ikon paketinden üretilir; kitap testi |
| 216 | AppOpening ve FilterBar belgesi | Olmayan bir bileşene, `ErrorState`'e gönderiyordu | Hata hâli satırı | düzeltildi, belgede kod biçiminde geçen her ad paketle karşılaştırılır |
| 217 | Örnek ekranlar ve yazım kılavuzu | Kartların arası marka kuralından (32 px) dardı: Ayarlar, Ebeveyn raporu ve Sınıf formunda 24, Öğretmen panelinde 16 px. Kılavuz da "kartlar arası 16" diyordu | Ayarlar, 390 px | düzeltildi, ekran denetimi kartları dar dizen kabı söyler (`tightCards`); belge testi |
| 218 | SoundSettings, native | Geniş kapta son satırın ikonu sütunun ortasında değil, solunda duruyordu | Ayarlar, 820 px | düzeltildi, bileşen testi |
| 219 | VisitedDays, web | İçeriğine göre daralan kapta yedi gün adlar kadar sıkışıyordu: gün sonu ekranında 225 px, telefonda 406 px | Gün sonu, 1280 px | düzeltildi, bileşen testi |
| 220 | DateRangePicker, web | İçeriğine göre daralan kapta kutu 101 px'e iniyordu, telefonda 239 px | Bütün bileşenlerin eni böyle bir kapta iki platformda ölçülerek | düzeltildi, bileşen testi |
| 221 | SafeAreaScreen, native | Gezinme ya da eylem çubuğu olan ekranda son butonun altında 48 px boşluk kalıyordu, web'de 24 px. Fazlası, cevap çubuğundan taşan Tofy'nin başı içindi | Pasaport ekranı, 390 px, yan yana | düzeltildi: o yeri artık yalnızca cevap çubuğu istiyor, bileşen testi |
| 222 | Ses oynatıcısı ve ses bağdaştırıcısı, telefon | Ekrandan kalkan ses kanalını bırakmıyordu. Android bir uygulamaya 40 kanal verir: çocuk ara vermeden kırktan çok kelime dinlerse yenisi çalmıyordu | Android emülatöründe 54 ses dosyası sırayla açılarak: 41. ve 42. açılmadı | düzeltildi: `remove()` yerine `release()`; sahte telefonlar gerçeğe uyduruldu, 9 test |
| 223 | SplitView | Telefonda uzun listeyi kaydırıp bir çocuğa basınca ayrıntı ekranın üstünde, görünmeyen yerde açılıyordu | Sınıf sayfası, 375×667: geri butonu ekranın 119 px üstünde | düzeltildi: açılan ayrıntının başı görünür yere gelir, iki platformda bileşen testi |
| 224 | SwipeActions, native önizleme | Satırın yüksekliği sıfıra iniyor, satırlar üst üste biniyordu | Sınıf sayfasının kaydırma hikâyesi, 390 px | düzeltildi, `axe-native` |
| 225 | TagInput, web | Etiketler satırı doldurunca yazma yeri 8 px kalıyordu. Yazmak için dokunan öğretmen son etiketi siliyordu | 390 px, üç etiket, yazma yerine dokununca | düzeltildi: iki dokunma alanı ayrıldı, bileşen testi |
| 226 | Listeli alt pencereler, web | Kapat butonunun dokunma alanı ilk satıra 2 px biniyordu | Menü ve seçim listesi, 320 ile 599 px arası | düzeltildi: ilk satır 12 px aşağıda başlar, `axe-web` |
| 227 | Bileşenlerin kendi ölçüleri, web | Dıştaki bileşenin ölçüsü içindekine sızıyordu. Geniş ekranın kartındaki bekleme satırı 466 px taşıyordu | SafeAreaScreen, içinde Card, içinde Skeleton, 1280 px | düzeltildi: her bileşen ölçüsünü kendi kökünde kurar; `every.ts` `kap` bunu bütün bileşenlerde arar |
| 228 | Yan yana dizi, web ve native | Alan bir butonun yanına konunca daralıyordu: Textarea 40, Slider 78, Select 132 px. Bekleme satırı sıfıra iniyor, butonun yazısı bölünüyordu | Bütün bileşenler bir butonla yan yana, 320 ve 640 px, iki platform | düzeltildi: geniş parçalar kalan yeri alır, butonun yazısı en son bölünür; `Stack` testleri |
| 229 | ActionBar ve FeedbackBar | Geniş ekranda sonuç çubuğu gelince ortadaki içerik 12 px zıplıyordu. Giden çubuk sayfayı bir an 1 px genişletiyordu | Oyunlar ekranı, 1280×800, oyunun sonu | düzeltildi: iki çubuk da `keepSpace` alır, bileşen testi |
| 230 | MemoryTile ve `useMemoryGame` | Sonuç son kart dönmeden geliyor, kartın sesi sonucun sesini kesiyordu | Oyunlar ekranı, son çift | düzeltildi: oyun son kart dönünce biter, kanca testi |
| 231 | FlashCard | Kart en az 400 px yüksekti. Alçak ekranda kelime alttaki çubuğun altında kalıyordu | Oyunlar ekranı, 844×390 ve 375×667 | düzeltildi: kart ekranın yarısına iner, iki platformda bileşen testi |
| 232 | AudioPlayer ve VideoPlayer, web | Başlığın düzeyi değiştirilemiyordu, sayfada başlık sırası atlıyordu | Oyunlar ekranının başlıkları | düzeltildi: `level` prop’u, bileşen testi |
| 233 | ProcessFrames | Yanlış sıra denetlenince ses duyulmuyordu. SpellRow aynı anda yumuşak bir ses çalıyordu | Oyunlar ekranı, sıralama oyunu | düzeltildi: iki platformda aynı ses, kanca testi |
| 234 | VideoPlayer | Örnek film yoktu, belgede video hiç oynamıyordu. Telefonda uygulamanın içindeki film tip hatası veriyordu | `video-player--belge`, oynat butonu | düzeltildi: 12 saniyelik örnek film iki önizlemede ve telefon uygulamasında; `source` uygulamadaki dosyayı da alır, bileşen testi |
| 235 | Banner, native | Şerit saatin arkasından başlıyor, sayfa kayarken yerinde kalıyordu. Belgesi tersini söylüyordu | Sınıf sayfası, telefon | düzeltildi: SafeAreaScreen’in `banner` yeri, iki platformda bileşen testi |
| 236 | Kelime çizimleri, web | Çizim inince arkasındaki lila daire de sönüp yeniden beliriyordu | Soru ekranının ilk açılışı, kare kare | düzeltildi: yalnızca çizim belirir, bileşen testi |
| 237 | Konuşma ekranı, telefon | Sayfa gereksiz yere kayıyordu: web’de 3, native’de 27 px | 390×844 ve 375×667, sayfanın boyu | düzeltildi: aralar daraldı, kapalı cevap çubuğu yer istemez; dört telefon boyunda ölçüldü |
| 238 | Tek platformun bileşenleri | Yalnızca telefonda ya da yalnızca web’de olan bileşenlerin sayfası gerçek ekranını gösteremiyordu | `pull-to-refresh--belge`, Bağları | düzeltildi: ekranların o platforma özel hikâyeleri bağ haritasında ve kitapta |
| 239 | Kitabın ekran sayfaları | Bazı ekran hâllerinin başlığı İngilizceydi: "New class", "Quiet week" | `kitap/ekranlar/` | düzeltildi: Türkçe adı olmayan hâl kitabın üretimini durdurur |
| 240 | Surface, web | Dolu yüzeyin düzeni içindeki yüzeye de geçiyordu. Ekranın altındaki Footer sayfaya yayılmıyor, 466 px’te kalıyordu | Footer, `SafeAreaScreen` altında, 1280 px | düzeltildi, bileşen testi |
| 241 | Renkli zemindeki kart, koyu tema | Kart zeminle aynı renkteydi: kenarı seçilmiyor, dev izi dikdörtgen biçimde kesiyordu | `calm`, `record`, `notice`, `success` ya da `play` zemininde Card, koyu | düzeltildi: kart bir ton açık, iz bir ton koyu; kontrast tablosu ve `Surface` testi |
| 242 | Form | Kaydederken hep "Saving…" okunuyordu, kod gönderirken de | Bekleyen formu gönder, canlı bölgeyi oku | düzeltildi: `savingMessage`, iki platformda bileşen testi |
| 243 | PinInput web, KeyboardAwareForm native | Uzun formda odaklanan kod alanı ekranın alt kenarına yapışıyor, altındaki ileti görünmüyordu | 375×667, alanın yarısı ekranın altındayken dokun | düzeltildi, iki bileşenin testi |
| 244 | Stepper | İki platform aynı ende ayrı davranıyordu: 592 px’te web üç adı, native tek adı yazıyordu | Aile hesabı, 1280 px | düzeltildi: ikisi de kendi eninden karar verir, bileşen testi |
| 245 | Stepper, web | Gelinmeyen adımın çizgisinin başında kıl kadar dolu renk görünüyordu | Aile hesabı, ilk adım, 1280 px | düzeltildi: dolgu bir piksel fazla çekilir |
| 246 | DatePicker, TimePicker | Telefonda 280 px’te kalıyor, aynı karttaki öbür alanların sağ kenarını tutmuyordu | Kartın içinde TextField ve DatePicker, 390 px | düzeltildi: dar kapta alanlar kadar geniştir, bileşen testi |
| 247 | Form ve kapalı bölüm | Kapalı bölümdeki hatalı alan web’de formu sessizce durduruyor, native’de hiç sayılmıyordu | Collapsible içinde hatalı DatePicker, bölümü kapat, gönder | düzeltildi: bölüm açılır ve odak alana gider, iki platformda `Form` testi |
| 248 | İç içe kapalı bölüm, web | Sayfada arama içteki bölümü bulunca dıştaki kapanıyordu | Collapsible içinde Collapsible, tarayıcının araması | düzeltildi, `Collapsible` testi |
| 249 | ParentGate, alçak ekran | Yanlış cevaptan sonra yeni soru ekranın dışında kalıyordu | 844×390, 7 yaz, Check | düzeltildi, iki platformda bileşen testi |
| 250 | Takvim, alçak ekran | Açılan takvimde seçili gün görünmüyordu | `date-picker--default`, 844×390 | düzeltildi: takvim seçili güne kayarak açılır, `DatePicker` testi |
| 251 | PinInput, native | Tek alanı kod olan formda Enter önizlemeyi baştan yüklüyordu | Native önizleme, Form içinde yalnız PinInput | düzeltildi: Enter formu gönderir, bileşen testi |
| 252 | ScreenTransition, native | Giden ekran geçişte yeniden kuruluyor, yazılanlar bir an siliniyordu | Aile hesabı, e-postadan koda geçiş | düzeltildi, bileşen testi |
| 253 | Pencere, native | Pencerenin içindeki alana dokunulunca arkadaki ekran kayıyordu | Dialog içinde Form | düzeltildi: pencere kendi kaydırmasını kurar, bileşen testi |
| 254 | Skeleton, MemoryTile | Yan yana dizinin ortak kuralı değişince bekleyen avatar bir noktaya indi, kartın kenarı kesildi | Önceki ve sonraki görüntülerin karşılaştırması | düzeltildi, iki bileşenin testi |
| 255 | Chip, PassportPage, web | Basılan parça kendi rengini dıştan bekliyor, ortak kural onu siliyordu. Silinebilen Chip basılınca ton göstermiyordu | `chip--overview`, basılı tut | düzeltildi; `audit.ts` `lost` bunu bütün hikâyelerde arar |
| 256 | CopyButton, native | Kopyalayamayan yazısız butonun yanındaki kod harf harf bölünüyordu | `copy-button--icon-only`, dar satır | düzeltildi: önce cümle daralır, bileşen testi |
| 257 | LessonProgress, native | %200 yazıda, yan yana dizide satırdan taşıyordu | `lesson-progress--beside`, 390 px | düzeltildi, `audit.ts` `overflow` |
| 258 | ScreenTransition | Aşağı kaydırılmış sayfadan geçerken giden ekran başına sıçrıyordu. Gelen ekran uzunsa giden ekranın butonu aşağı kayıyordu | Gün sonu, 390×844, %200 yazı | düzeltildi: giden ekran görüldüğü yerden gider, iki platformda bileşen testi |
| 259 | ScreenTransition ve NavigationBar | 600 ile 840 px arasında alttaki menü sayfayla birlikte kayıyordu | Pasaport, 820×1180, "Go to Tokyo" | düzeltildi: menü yerinde durur, iki platformda bileşen testi |
| 260 | Yeni şehre yürüyüş | Tofy ekranın değil sayfanın boyuna göre ortalanıyordu. Yürüyüş bitince lila zemin tek karede kalkıyordu | Pasaport, 360×640, %200 yazı | düzeltildi: karakter görünen ekranın ortasında, zemin 150 ms’de açılır; iki platformda bileşen testi |
| 261 | Yeni şehre yürüyüş | Yeni ekranın Tofy’si de yürüyüş bitmeden sahneye çıkıyor, konsol iki karakter diye uyarıyordu | Pasaport, "Go to Tokyo", konsol | düzeltildi: yeni ekranın karakteri yürüyüşü bekler, bileşen testi |
| 262 | Açılır pencereler, iki platform | Kapanan pencerenin başlığı gözün önünde değişiyordu: "2 children" bir anda "6 children" oluyordu | Öğretmen paneli, görev ver, gönder | düzeltildi: pencere son göründüğü hâliyle gider, `Dialog` testi |
| 263 | Table, dar kap | Sıralanan tek sütun varken tek seçenekli bir liste açılıyordu | Öğretmen paneli, 390 px | düzeltildi: başlığın kendi butonu durur, iki platformda bileşen testi |
| 264 | SafeAreaScreen ve belge sayfaları, web | Sayfanın `main` bölgesi yoktu, ekran okuyucu menüyü atlayıp içeriğe gidemiyordu | Örnek ekranlar, bölge listesi | düzeltildi: `audit.ts` ekranlarda, `audit-docs.ts` belge sayfalarında arar |
| 265 | Oyunlar ekranı | Oyun hangi nedenle açılmazsa açılmasın "No internet right now." yazıyordu | Oyunlar, açılmayan oyun | düzeltildi: bağlantı varken neden olarak oyunun açılmadığını söyler |
| 266 | OfflineState, EmptyState, SafeAreaScreen belgeleri | Gelemeyen içeriğin yerine ne konacağını üç sayfa üç ayrı biçimde anlatıyordu | "Hata hâli" ve "Boylar" satırları | düzeltildi: çocukta `OfflineState`, yetişkinin kayıtlarında `Alert`; `full` ekranın yerine geçer |
| 267 | Toast, masaüstü | Haber birkaç saniye sayfa başlığının üstünde durur | Öğretmen paneli, 1280×800, görev gönder | bilerek bırakıldı: sağ üste almayı denedik, haber ana butonu ve odağın döndüğü yeri örttü |
| 268 | Tek bakışta bölümü | Hâller bileşenden dar çiziliyordu: tabloya 704 yerine 379 px kalıyor, bekleyen satırlar görünmüyordu | `table--belge`, `calendar--belge`, `number-pad--belge` | düzeltildi, `audit-docs.ts` `drawings` |
| 269 | Tek bakışta bölümü | Pencere odak halkasını kesiyordu. CityWindow’da halka basılmayan bir parmaktaydı | `city-window--belge` | düzeltildi, aynı denetim |
| 270 | Parçaları bölümü | Dar yerde numaralar çizimin dışında kalıyor, geniş yerde iki aylık takvim tek ayla çiziliyordu | `date-range-picker--belge`, 390 ve 1600 px | düzeltildi: sığmayan çizim yana kayar ve bunu yazar, aynı denetim |
| 271 | Ölçüler bölümü | Ekranın dışındaki parça da ölçülüyor, çizgi boşlukta bitiyordu | `carousel--belge`, `stepper--belge` | düzeltildi: yalnızca görünen parça ölçülür, aynı denetim |
| 272 | Doğru ve yanlış resimleri | Telefonda FilterBar ve Table’ın yanlış resmi, cümlenin söylediği yanlışı göstermiyordu | `filter-bar--belge`, `table--belge`, 390 px | düzeltildi, resimler yeniden kuruldu |
| 273 | Belge sayfaları, koyu tema | Kod parçalarının, zaman çizgilerinin ve cihaz sahnelerinin zemini sayfayla aynı renkteydi | `button--belge`, koyu | düzeltildi: belgenin çökük zemini koyuda bir ton açıktır |
| 274 | Indicator belgesi | Yazılı butonun uzak köşesindeki noktanın neden yanlış olduğunu söylemiyordu | `indicator--belge` | düzeltildi, yeni doğru ve yanlış çifti |
| 275 | Kitabın resimleri | 37 "Doğru, yanlış" resmi ve 4 kapak boş çekilmişti: çerçevede yalnızca düz renk vardı | `bilesenler/number-input/`, "Yap, yapma" | düzeltildi: çekim boş kareyi yazmaz, yeniden dener; `kitap.test.ts` boş resimde düşer |
| 276 | Kitap, büyük yazı | 40 sayfada tablo yana taşıyordu | 820 ve 1280 px, %200 yazı, `temeller/renk/` | düzeltildi: düzen yazı boyuna bakar; `denetim.ts` büyük yazıyı üç genişlikte dener |
| 277 | Kitabın üst çubuğu | Büyük yazıda "Design System" yazısı arama alanının altında kalıyordu | Kapak, 820 px, %200 yazı | düzeltildi: ad ile arama ancak ikisine de yer varken yazılır |
| 278 | Kitaptan Storybook’a geçiş | Tarayıcı konsola hata yazıyordu: yumuşak geçişin karşılığı orada yok | Button sayfası, "Storybook’ta" | düzeltildi: geçiş yalnızca kitabın içinde; `denetim.ts` konsolu dinler |
| 279 | Açılır pencereler, web | Geliştirme kipinde pencereyi açan satır silinince odak sayfanın başına düşüyordu | StrictMode, Dialog’dan satırı sil | düzeltildi, `Dialog` testi iki kipte de koşar |
| 280 | SafeAreaScreen, web | Ekranın sayfa başlığı ikinci bir üst bölge sayılıyordu | 23 hikâye, axe `landmark-banner-is-top-level` | düzeltildi, bileşen testi ve `audit.ts` |
| 281 | Parçaları çizimi | Büyük yazıda numara dairesinden taşıyordu | `button--belge`, %200 yazı | düzeltildi: çizimdeki numara dairesinde kalır, listedeki yazıyla büyür |
| 282 | Token listesi | Sayfa her adın CSS değişkeni olduğunu söylüyordu; 41 süre ve eşik yalnızca kodda okunur | `temeller/token-listesi/`, Bekleme | düzeltildi: satırında yazar |
| 283 | Native kanıt iş akışı | Yavaş makinede test yardımcısı açılmayınca dokunma denemesi hiç koşmadan düşüyordu; görüntüler 150 MB sınırına dayanmıştı | 28 Aralık zamanlı koşusu | düzeltildi: yalnızca o durumda bir kez daha denenir, görüntüler küçüldü |
| 284 | DatePicker, DateRangePicker, web | Safari ve Firefox’ta alçak ekranda takvim seçili günü göstermeden açılıyordu | 844×300, 28 Aralık seçili | düzeltildi: panel yeniden ölçülürken kaydırılan yer kalır, bütün açılır panellerde; test üç tarayıcıda koşar |
| 285 | Kitabın resimleri | LoadingState’in dört kapağı kesikti; toplam 28 MB sınırını 0,12 MB aşmıştı | `bilesenler/loading-state/` | düzeltildi: çekim içeriği bekler, palet inceldi; toplam 27,6 MB |
| 286 | Parçaları listesi, telefon | %200 yazıda sınıf adı satırdan yarım piksel taşıyordu | `copy-button--belge`, 390 px, %200 yazı | düzeltildi, `audit-docs.ts` |
| 287 | Markalar sayfası | Kapağın yazısı ilk karta 13 piksel kalana kadar uzuyordu | `temel-markalar--belge`, 1280 px | düzeltildi: yazı kısaldı, alçak kapakta kart daha az biner |
| 288 | SearchField testi | Firefox’ta kapanan cümlenin gitmesi beklenmeden bakılıyordu | "Öbür tarayıcılar" koşusu | düzeltildi, bileşende kusur yoktu |
| 289 | ScreenTransition, web ve telefon | Giden sayfa solarken altından uygulamanın zemini parlıyordu: krem gün sonundan geceye geçerken beyaz bir şerit | Gün sonu, 390 px, "Finish the day" | düzeltildi: giden sayfa solmaz, yalnızca kayar; testi iki platformda |
| 290 | CityWindow, geniş ekran | Şehre girerken büyüyen ad pencerenin alt kenarında kesiliyordu | Pasaport, 820×1180, Tokyo’nun patisi | düzeltildi: ad silinir; testi iki platformda |
| 291 | OfflineState, Oyunlar ekranı | Açılmayan oyunda "internet yok" ikonu duruyordu | `ekranlar-oyunlar--default`, açılmayan oyun | düzeltildi: `icon` prop’u, örneği ve testi iki platformda |
| 292 | Pasaport ekranı, telefon ve tablet | Sayfanın adı ile bölümün adı aynı boydaydı | 390 ve 820 px | düzeltildi: sayfanın adı bir basamak büyük |
| 293 | Öğretmen paneli, rapor, masaüstü | Kısa "Good news" kartı yanındaki uzun raporun boyuna gerilip boş kalıyordu | 1280 px, "Report" | düzeltildi: kart kendi boyunda durur |
| 294 | Storybook araması | Bileşenin Türkçe adını yazan hiçbir şey bulamıyordu | "takvim" yaz | düzeltildi: kitapla aynı sözlüğü kullanır, `apps/kitap/test/belge.test.ts` |
| 295 | Token izi | Bileşenin iç parçaları stil sınıfının adıyla yazıyordu | Bir bileşen sayfası, "Token izi" | düzeltildi: her parçanın Türkçe adı var; eksik adı test yakalar |
| 296 | Kitap, telefon | "Bu sayfada" butonu okunan kodun ve tablonun üstünü örtüyordu | "30 dakikada soru ekranı", 390 px | düzeltildi: aşağı okurken çekilir, yukarı kaydırınca geri gelir |
| 297 | Kitap, %200 yazı | Adım numarası patinin tabanından taşıyordu | "30 dakikada soru ekranı", 1280 px | düzeltildi: pati yazıyla birlikte büyür |
| 298 | Storybook belgesi, telefon | Kapaktaki "Kitapta aç" bağlantısı 21 px yüksekti | Bir bileşen sayfası, 390 px | düzeltildi: görünmeyen payıyla 48 px |
| 299 | Markalar sayfası | "Beş komutla" diyordu, kılavuzu yedi adım sayıyordu | `temel-markalar--belge` | düzeltildi, iki sayıyı bir test karşılaştırır |
| 300 | Ekran denemesi | Yüklü makinede pencere kayarken ölçüp odağı örtülü sayıyordu | GitHub koşusu, aile hesabı kapısı | düzeltildi: ölçüm hareketin bitmesini bekler; bileşende kusur yoktu |
| 301 | `DESIGN.md`, karakter kuralı | "Bağlantı yok ekranında durmaz" diyordu; bileşen çocuğa haritalı Tofy’yi gösteriyordu | Dosyanın kendisi | düzeltildi: kural 0011 kararıyla aynı şeyi söyler |
| 302 | Pasaport ekranı, tablet | Aynı şehre patiyle üç saniyede, butonla hemen giriliyor | 820×1180, Tokyo | bilerek bırakıldı: buton hızlı yoldur, dalışı görmek isteyen patiye basar |
| 303 | Alt menü, %200 yazı | "Passport" yastığın iki kenarına değiyor | Pasaport, 390 px | bilerek bırakıldı: pay verilirse kelime ikiye bölünür |
| 304 | Karşılama ve gün sonu, masaüstü | Ekran büyüyünce Tofy ve pati küçülüyor | 1280×800 | öneriler sayfasında, 8 numara |
| 305 | AppOpening | Logo durduktan sonra ekran tek karede açılıyor | `app-opening--ended`, 390 px | öneriler sayfasında, 22 numara |
| 306 | Yeni şehre yürüyüş, telefon | Boş zeminde iki buçuk saniye yalnızca Tofy yürüyor | Pasaport, 390 px, "Go to Tokyo" | öneriler sayfasında, 11 numara |
| 307 | Alçak ekranda açılan takvim | Seçili günün odak halkasının altı panelin kenarında kesiliyor | 667×375, `date-picker--default` | düzeldi: halka da sayılır, açılan panel varacağı boyda ölçülür |
| 308 | Form | `required` verilen sayı, tarih, saat, etiket ve liste alanı boşken de form gönderiliyor | web, 15 alan adlı ve adsız sorularak | düzeldi: her hazır alan formda kendi adıyla bulunur |
| 309 | Form | Adı olmayan tarih alanına olmayan gün yazılıp hemen "Save" denince form "Saved." diyor, tarih kayboluyor | Sınıf formu, 390×844 | düzeldi, iki platformda |
| 310 | Soru ekranı, masaüstü | İpucu açılınca üç şık da 64 px'ten 86 px'e uzuyor ve 33 px yukarı kayıyor | 1280×800, iki yanlıştan sonra "Show a hint" | düzeldi: şıklar kendi boyunda, yerinde durur |
| 311 | Tofy, iki hareketin arası | Nefesten sonra gelen hareket ara sıra hiç oynamıyor, onu bekleyen ekran da açılmıyor | Zamanlayıcı saatten 1 ms erken çalınca; testlerin koştuğu ortamda on zamanlayıcıdan biri | düzeldi, ortak kancada |
| 312 | Uygulamanın kökü, Android | Saat ve pil açık zeminde beyaz kalıyor, okunmuyor. Kitaptaki kök kodunu kopyalayan herkeste çıkardı | Açık temada `tofygo://sound` | düzeltildi: rengi kök verir; `AppProvider` ve `SafeAreaScreen` testleri |
| 313 | README, telefon kurulumu | Adımlar harfi harfine izlenince uygulama paketlenemiyor: Tofy'nin `.lottie` dosyaları için gereken `metro.config.js` yazmıyor | Boş Expo projesi, paketler sürüm sayfasından | düzeldi: adım README'de; kurulum denemesi artık README'yi izler |
| 314 | Performans sayfası | "Hiçbir uygulama kütüphanenin tamamını indirmez" cümlesi telefonda yanlış, telefon uygulamasına eklenen boy hiç ölçülmemiş | Boş Expo projesi: önce boş, sonra tek butonla paketlendi | düzeldi: iki platform ayrı yazıldı; boy her gönderimde ölçülür |
| 315 | Yayımlanan web paketi, 2.0.0 | Sınıflar `tg-` olmuş, ortak kural `[class^='ds-']` kalmış: `box-sizing` ve odak halkası hiç işlemiyor. 137 örneğin 47'sinde boy değişmiş, 390 px'te 7'si taşıyor | Boş Vite projesinin ekran görüntüsü, sonra öğe öğe karşılaştırma | düzeldi: önekin kendisi de çevriliyor; pakette `ds-` kalırsa paketleme durur |
| 316 | Yayımlanan web paketi, 2.0.0 | `container: ds/inline-size` lint kuralı sanılıp `tofygo/inline-size` olmuş, `@container ds` eski adı arıyor: üç bileşen geniş düzene geçmiyor | Paketteki stil dosyası okundu | düzeldi: kabın adı `ds-box`; öneksiz ad lint'ten geçmez; kurulan paket her gönderimde kaynakla karşılaştırılır |
| 317 | README, React | İlk örnek ekran bileşeni kullanmıyor: buton pencerenin köşesine yapışıyor, şablonun hazır `index.css` dosyası rengi ve ortalamayı bozuyor | Boş Vite projesinin ekran görüntüsü | düzeldi: örnek `SafeAreaScreen` içinde, silinecek dosya yazıyor |
| 318 | Dialog ve öbür açılır katmanlar, React | Arka arkaya iki Enter: pencere kalkmakta gecikirse ikinci basış da içerideki butona ulaşıyor, iş iki kez yapılıyor | GitHub'da deneme markasıyla koşan test bir kez düştü; gecikme taklit edilince her seferinde düşüyor | düzeldi: kapanan pencerede Enter ve boşluk butona gitmez; gecikmeyi taklit eden deneme yazıldı |
| 319 | Dialog, Sheet, Popover, Tooltip ve listeler, React | Dokunmatik cihazda açılır açılmaz kapanan pencere kalkmıyor: görünmeden sayfada duruyor, odak da içinde kalıyor. React Aria kapanışın sonunu geçişten anlıyor, geçiş iptal olunca hiç öğrenemiyor | Yeni deneme yük altında bir kez düştü; pencereyi açılışın her anında kapatınca ilk iki karede her seferinde takıldı | düzeldi: ortak katman iptal olan geçişi görür ve kapanışı kendisi bitirir. On bir deneme eski kodla düşüyor, yenisiyle geçiyor |
| 320 | Sonuç çubuğu, React; Dialog, Sheet, menü, haber, şerit, sonuç çubuğu ve ekran geçişi, React Native | Ekrandan giden parçadaki buton klavyeyle ya da ekran okuyucuyla ikinci kez basılabiliyor. Sonuç çubuğunda iki Enter bir soruyu atlatıyor, haberde sıradaki haberi de götürüyor | Sürüm notuna "React Native etkilenmedi" yazdıktan sonra bunu denedim: yedi deneme düştü. Aynı tabloyu web'de koşunca sonuç çubuğu da düştü | düzeldi: basan her öğenin ortak parçası giden parçanın içindeyse basmaz. Tablo iki platformda da denemede durur (`leaving.test.tsx`) |

## Seçilen önerilerden sonra

Öneriler ana sisteme girince üç bağımsız göz ekranlara, önerilerin sözüne ve belgeye baktı.

| No | Nerede | Ne oluyor | Nasıl görülür | Durum |
|---|---|---|---|---|
| 321 | Karşılama, "Open it" anı, web | Pasaportun kapağı açılmıyor: düz büyüyor, tek karede yeni sayfaya kesiliyor | Ekranı filme al, ortadaki kareye bak | düzeldi: derinlik kitabın kendi özelliğinde. Yakalayan: `acceptance.ts --only kapak`, canlı kareleri okur |
| 322 | Cevap ekranı, telefon, iki platform | Sahne kartı şıkları aşağı itmiş: çubuk alt sırayı örtüyor | 390 × 664 ve 844 × 390 px, alt sıradan bir şık seç | düzeldi: telefonda sahne dinle butonunun yanında bir şeride iner, dört kart kalan yeri paylaşır, çubuğun yeri baştan ayrılır. Basınca ekran 390×844, 390×664, 360×640 ve 844×390'da kaymaz. Yakalayan: `soru` ve `cevap` akışlarının “basınca ekran kaymaz, dört şık da görünür” adımı |
| 323 | Storybook, araç çubuğundan seçilen marka | Kerte ve Pırpır ekranları 240 piksele eziliyor, altı bembeyaz | Marka seçip bir örnek ekran aç | düzeldi: çerçeve pencerenin boyunda. Yakalayan: `acceptance.ts --only kabuk` |
| 324 | Oyunlar, başlıktaki Tofy | Başlık işi aşağı itiyor, 1280 × 800 px'te raf ekranın altında kalıyor | Oyunlar ekranını üç genişlikte aç | düzeldi: Tofy ayaklarını ilk kart sırasına basar, satırı uzatmaz. Raf üç genişlikte de ilk ekranda. Yakalayan: `oyunlar` akışı |
| 325 | HiddenObject | Tofy yokken ona ayrılan yer boş duruyor, kelimeler aşağı kayıyor | Hidden Objects, 820, 1280 ve 844 × 390 px | düzeldi: Tofy nesne bulununca resmin boş köşesine basar, boş satır kalktı. Yakalayan: `HiddenObject` testleri, iki platform |
| 326 | Soru ekranı ve Spell Sprint, yatay telefon | İpucu açılınca dinle butonu, oyunda harfler ekranın dışında | 844 × 390 px | düzeldi: yatay telefonda ipucu sorunun altında açılır, dinle butonu ve kalan şık görünür. Spell Sprint'te resim oyunun adının altına geçti, harfler ilk ekranda. Yakalayan: `soru` akışının ipucu adımı ve `oyunlar` akışının “harfler ilk ekrandadır” adımı |
| 327 | Karşılama ve Pasaport, damga basıldıktan sonra | Sıçrayan Tofy şehrin adını ve cümlenin sonunu örtüyor | 390 ve 1280 px, damgayı bas | düzeldi: Tofy'nin yeri sıçrayışının tepesine kadar ayrılır. Yakalayan: `StampPress` testi, iki platform |
| 328 | Aile hesabı, ilk ekran | Pati kalkınca kurumuş: başlık, üç satır, buton ve boş renk | Üç genişlikte ilk ekran | düzeldi: başlık, üç adım ve buton ortada tek blok. Yakalayan: `aile-hesabi` akışının denge adımı |
| 329 | Oyunlar, yükleniyor ve çevrimdışı | Boş sayfanın ortasında küçücük bir işaret, Tofy yok | 820 ve 1280 px, iki hâl | düzeldi: üç hâl de tam ekran, bağlantı kopunca Tofy gelir. Yakalayan: `oyunlar` akışı |
| 330 | Pasaport, Bugün sayfası | Aynı ekranda iki pati: pencere ve beceri izi | 820 ve 1280 px | düzeldi: şehir penceresinin yanında becerinin ikonu durur, ekranda tek pati var |
| 331 | Karşılama, telefon | Tofy en çok görülen boyda büyümemiş, başlıkla kafası arası boş | 390 × 844 px | düzeldi: 377 pikselden 469 piksele. Boy artık pencereden ölçülür, resmin boş kenarından değil |
| 332 | Gün sonu, dikey tablet | Oran ters: günün işareti küçük, Tofy ekranın yarısı | 820 × 1180 px | düzeldi: iz ortada 342 piksel, Tofy günlerin yanında 240 piksel |
| 333 | Bugün sayfası, "Writing is next." kartı, telefon | Tofy kartın içinde havada duruyor | 390 × 844 px | düzeldi: kart kalktı, Tofy kalan yeri doldurup butonun kenarına basar: 145 pikselden 237 piksele |
| 334 | Öğretmen paneli, yeni sınıf | Çıkmaz sokak: kodla katılırlar diyor, kod da buton da yok | Çocuğu olmayan sınıf | düzeldi: listenin yerinde kare kod, sınıfın kodu ve kopyalama butonu |
| 335 | Pırpır, Pasaport, harita ve kutlama | Karakterin çizimi üç yerde sığmıyor | 390 ve 1280 px | düzeldi: ölçüler markanın kendi çiziminden okunur, Fırıl'ın kolu ve başı kesilmiyor |
| 336 | Kerte ve Pırpır, Oyunlar | Gizli nesne sahnesi ile video kapağında TofyGo'nun İstanbul'u duruyor | İki markada Oyunlar ekranı | düzeldi: örnekler markanın kendi sahnesini ve o sahnede duran nesneleri kullanır |
| 337 | Pasaport, damga basma | Bekleyen damga üstteki tarihe yapışık | 390 ve 820 px | düzeldi: bekleyen damga ilk boş yerin altından başlar. Yakalayan: `StampPress` testi |
| 338 | Karşılama, kapağın dev izi | Telefonda ve tablette pati olarak okunmuyor | 390 ve 820 px | düzeldi: dev iz yalnızca geniş ekranın kapağında. Yakalayan: `amblem` denetimi |
| 339 | Oyunlar, video rafı | Üçüncü karttan ince bir şerit görünüyor, hata gibi duruyor | 820 px | düzeldi: hepsi sığmıyorsa sıradaki kartın yarısı görünür. Yakalayan: `Carousel` testleri, iki platform |
| 340 | Karşılama, "Press your stamp" | Sayfa boş: tek damga sol üstte, öbür yerler basınca beliriyor | 820 ve 1280 px | düzeldi: öbür üç şehrin yeri baştan silik kesik çizgiyle durur, basınca sayfa kıpırdamaz |
| 341 | İki Storybook'un kabuğu | Menü ve araç çubuğu yerine "Something went wrong" | `/storybook/` ve `/native/` adresini kapıdan aç | düzeldi: kabuğun butonu kendi JSX ayarını taşıyor. Yakalayan: `acceptance.ts --only kabuk` |
| 342 | Öğretmen paneli, "Words in context" | Çocukların kelimeleri yazmıyor, yalnızca hikâyeleri var | Report sayfasında kelime satırına bas | düzeldi: kelimeler hikâyenin yanında, telefonda adın altında |
| 343 | Öğretmen paneli, Report, 1280 × 800 px | Sayfa 33 px kayıyor, tek ekran sözü tutmuyor | Beş ad açıkken sayfanın boyu | düzeldi: üç aralık kısaldı. Yakalayan: `ogretmen-paneli` akışı 1280 × 800 pikselde taşmayı ölçer |
| 344 | VisitedDays, ekran okuyucu | Gidilen güne "pati izi" deniyor, ekranda tikli damga var | Erişilebilirlik ağacı | düzeldi: "visited", Türkçesi "geldin" |
| 345 | Sürüm notu | "Hiçbir ad kalkmadı" diyor, 27 bileşen token'ı kalkmış | v2.0.1 ile bugünkü token listesini karşılaştır | düzeldi: söz bileşen, prop ve işlev adlarına daraldı, kalkan token'lar tabloda |
| 346 | PagePreview, React Native | `size` prop'unun native testi yok | Test dosyası | düzeldi: iki platformda aynı test |
| 347 | Storybook'un kabuğu | 341. satırla aynı kusur, kitaptaki bütün Atölye bağlantılarını da kapatıyor | Kitaptan bir Atölye bağlantısı | düzeldi, 341. satırla birlikte |
| 348 | Kitap, Tofy sayfası | Doğru ve yanlış resimlerinin yerinde Storybook'un hata yazısı | `/temeller/tofy/` | düzeldi: betik adresi iki sitenin ortak kuralından okur, hata sayfasında durur |
| 349 | Kitabın resimleri | Turdan önceki patili hâli gösteriyorlar | Ana sayfa, ekranlar, bileşen duvarı | düzeldi: 2.450 resmin hepsi son kodla yeniden çekildi. Bayat kapağı GitHub'daki `kitap-resim` denetimi yakalar |
| 350 | WordCard sayfası, doğru ve yanlış | Dört kart boş bir hapa çökmüş | Storybook, 390 ve 1280 px | düzeldi: kartın kendi en küçük eni var, sahne satırın enini ölçer. Yakalayan: belge denetimi, eni kapanan parçada düşer |
| 351 | "Parçaları göster", Pasaport ekranı | StampPress adlandırılmıyor, iki numara aynı başlığa gidiyor | Yeni damga hâlinde düğmeye bas | düzeldi: iç içe parçada en açıklayıcı ad seçilir, aynı başlığa iki numara gitmez |
| 352 | ScreenTransition sayfası | Kapak, gece ve şehir geçişi yalnızca yazıyla anlatılıyor | Örnek ve Hareket bölümleri | düzeldi: dört geçiş yan yana durur ve yerinde oynar |
| 353 | Kitap, açılır katman grubu | Kartlar açılan parçayı değil kapalı butonu gösteriyor | `/bilesenler/grup-acilir-katman/` | düzeldi: bölüm sayfaları duvardaki kesimi taşıyor. Yakalayan: `duvar.test.ts` |
| 354 | Kitap, arama | "sarı" yazınca markanın sarısı çıkmıyor | Arama kutusu | düzeldi: rengin adı değerinden okunuyor. Yakalayan: `ara.test.ts`, üç markanın renkleri |
| 355 | Kitap, bileşen duvarı | Aranan kelime Geri tuşunda kayboluyor | Ara, bir bileşene gir, geri dön | düzeldi: söz adreste duruyor. Yakalayan: kitabın tarayıcı denetimi |
| 356 | Kitap ana sayfası ve Tofy sayfası | Aynı ekranda birden çok Tofy, ikisi aynı hareketi yapıyor | 1280 × 800 px | düzeldi: kitapta tek Tofy konuşuyor. Yakalayan: kitabın denetimi aynı penceredeki Tofy sayısını izler |
| 357 | Kitap ana sayfası, Metin kartı | Tofy 55 piksel, kitabın kendi alt sınırı 96 | 390 ve 820 px | düzeldi: her ende büyük Tofy, ayağı kartın kenarında |
| 358 | Kitap ana sayfası, "Kendiniz deneyin" | Telefonda ne yapılacağını söyleyen cümle gizli | 390 px | düzeldi: sözün ilk yarısı telefonda da yazıyor |
| 359 | Kitap ve Storybook metinleri | "Siz" diye yazılan belgede en az 33 satır "sen" diyor | Dialog, Tooltip, Label sayfaları | düzeldi: iki sitede 87 cümle. Yakalayan: metin denetimi, "sen" diyen cümlede düşer |
| 360 | Storybook, Başlangıç | Köşeden taşan dev pati duruyor | Sayfanın başı | düzeldi: Storybook'un ilk sayfası izsiz. Dev iz yalnızca uygulamanın ve kitabın kapağında |
| 361 | Kitap, arama | 27 sonuçtan 12'si görünüyor, kalanı söylenmiyor | "buton" ara | düzeldi: son satır kalanı getiriyor. Yakalayan: `canli.test.ts` |
| 362 | Kitap, ilk ekran sayfası | "Bu sayfada" listesinde numaralı adımlar yok, son satır sığmıyor | 1280 × 800 px | düzeldi: dört adım listede, okunan satır görünür yerde kalıyor. Yakalayan: `kitap.test.ts` |
| 363 | Kitap, ilk ekran sayfası | Metin Tofy'nin eski yerini anlatıyor | "Cevap anında ne olur" bölümü | düzeldi: "çubuğun üstünde" yazıyor |
| 364 | Kitap, yapışkan telefon | Hızlı kaydırınca konsola yakalanmamış hata düşüyor | Tarayıcının konsolu | düzeldi: kesilen geçişin sözü karşılanıyor. Yakalayan: kitabın denetimi sayfayı hızla kaydırır |
| 365 | Kitap ile Atölye arasındaki geçiş | Hareket ve metin sayfaları Storybook'un köküne gidiyor | `/hareket/` ve `/metin/` | düzeldi: eşi olmayan sayfa en yakın konuyu açıyor. Yakalayan: `kitap.test.ts` |
| 366 | Kitap, bölüm adları | Aynı ad iki sayfaya gidiyor, aynı sayfanın iki adı var | Menü ile ana sayfa kartları | düzeldi: bölümün adı menüde, başlıkta ve kartta aynı. Yakalayan: `kitap.test.ts` |
| 367 | ReportBars sayfası | Yetişkin bileşeninde patili çizim seçilebiliyor | Canlı örneğin seçenekleri | düzeldi: eski seçenek örnekte ve kitapta seçilmiyor, tabloda yerine ne yazılacağı söyleniyor |
| 368 | Kitap ana sayfası, Token kartı | Odak çerçevesi renk kodunun yarısını örtüyor | 390 px, klavye | düzeldi: değer halkanın altından başlıyor. Yakalayan: kitabın denetimi üstüne binen pikseli ölçer |
| 369 | Kitap ana sayfası, "Canlı aç" | Açılan çerçevenin adı hangi ekran olduğunu söylemiyor | Erişilebilirlik ağacı | düzeldi: çerçeve içindeki ekranın adını taşıyor. Yakalayan: `kitap.test.ts` |
| 370 | Kitap ana sayfası, betiksiz | Basılacak bir şey yokken "Oynata basın" yazıyor | JavaScript kapalı | düzeldi: parça inene kadar "Storybook'ta deneyin." yazıyor |
| 371 | `SceneCard`, Kerte ve Pırpır paketi | Örneği boş projede derlenmiyor | Komşu çizmeyen marka | düzeldi: o markada her ad yazılabilir, kurulum denemesi üç markayla geçti |
| 372 | `ButtonGroup` kapağı | İki buton bir makinede yan yana, öbüründe alt alta | 320 px telefon | düzeldi: örnek ikonsuz, çekimde harf yuvarlaması kapalı |
| 373 | Kitap, "30 dakikada soru ekranı" ve üç marka resmi | Resimler bir gün önceki kodu gösteriyor, denetim uyarmıyor | Yeniden çekip karşılaştırınca | düzeldi: resimler yenilendi. Yakalayan: `gorseller.ts --denetle` artık bütün görsellere bakıyor, yazının kenarı da her makinede aynı çiziliyor |
| 374 | `pnpm verify`, aynı klasörde ikinci koşu | Lint, bir önceki koşunun derlediği siteyi okuyup 19.901 hata veriyor | Geliştiricinin bilgisayarı | düzeldi: `dist-*` lint dışında |
| 375 | Görsel karşılaştırma | Çevrimdışı ekranındaki Tofy bazen 1-2 piksel küçük çekiliyor, karşılaştırma boşuna düşebilir | 24 açılışta 2 | düzeldi: fark çıkınca sayfa yeniden açılıp bir daha bakılıyor |

Bileşenlerin tek tek düzeltmeleri [bilesen-karnesi.md](bilesen-karnesi.md) içindedir.
