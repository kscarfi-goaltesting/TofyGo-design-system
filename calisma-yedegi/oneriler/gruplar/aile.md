# Grup: aile

Kapın: 6055. Karalama klasörün: `/tmp/claude-0/s/845220281294/scratchpad/on-aile/`.

## `rapor`

**Kurana not:** `kitle: "adult"`, `boy: "tablet"`.

- **ad:** Rapor tek cümleyle açılır, tek ekrana sığar
- **ekran:** ekranlar-ebeveyn-raporu--default, 820×1180 ve 390×844, açık
- **sorun:** Haftanın haberi ‘Deniz can follow a short talk about a trip.’ 18 piksel gövde yazısı olarak kartın içinde kalıyor. 820'de patiler 724 pikselin 160'ını kullanıyor. Evdeki iş 854. pikselde başlayıp kesiliyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/o4-once-820.png
- **oneri:** Cümle hafta seçicinin hemen altına, kartsız çıkar: Baloo 2, #3a2462, 820'de 36/40, 390'da 28/32 piksel. ‘Deniz’s week’ 28 piksele iner. İlk kartın başlığı ‘14 tasks this week’ olur. 820'de patiler ve ‘What Deniz did’ yan yana iki 374 piksellik kart olur. Sarı kart altta 772×216 piksel şerit olur: yazı solda, iki resim sağda 168 piksel. Hafta seçici 244 piksele iner. Sıra değişmez: haber, yapılanlar, evdeki tek iş.
- **neden:** Ebeveyn ilk bakışta çocuğunun ne yapabildiğini okur. 820'de sayfa 1370 pikselden yaklaşık 930 piksele iner ve kaydırma biter. 390'da sayfa yalnız 18 piksel uzar.
- **bedel:** Cümle için 60 karakterlik bir sınır yazılmalı; uzunu üç satıra iner. Stack düzenine 600 pikselden sonra iki sütun eklenir.
- **klon:** Önce: bugünkü rapor, 820 ve 390. Sonra: aynı veri, cümle üstte, iki kart yan yana, sarı şerit altta. Solu bugün, sağı taslak: /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-rapor-once-taslak-820.png ve /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-rapor-once-taslak-390.png. Taslakta sayfa başlığı bugünkü boyunda duruyor.
- **etki:** yüksek

## `katilma`

**Kurana not (26 Aralık):** Sınıf sayfasının davet kartı artık var: `@ekranlar/ClassPage/ClassPage.tsx` içindeki `Invite` (sınıf kodu, QRCode, yazdırma) ve boş sınıfta sayfanın kendisi olan davet. Öneri yalnız Sınıf formunun kayıttan sonraki hâli içindir; kartı o parçayla aynı dilde kur, "QRCode hiçbir ekranda yok" sözünü kullanma. Fark küçük kalırsa `karar: "çıksın"` de.

**Kurana not:** `kitle: "adult"`, `boy: "masaustu"`. Akış çalışsın: form dolu açılsın, "Save the class" basılınca katlansın; `oynar: true` da aynı işi yapsın. Sınıf kodu örnektir.

- **ad:** Kaydet, katılma kartını al
- **ekran:** ekranlar-sinif-formu--default, kayıttan sonra, 1280×800 ve 390×844, açık
- **sorun:** Kayıttan sonra yalnız ‘Saved.’ yazıyor ve ‘Save the class’ hâlâ ana buton. Çocukların sınıfa nasıl gireceği yazmıyor. Boş sınıfın paneli ‘Give a task to 0 children’ diyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-katilma-once-1280.png
- **oneri:** Kayıt bitince 790 piksellik form kartı 72 piksellik tek satıra katlanır. Satırda ‘First words · Autumn term’, sağında 48 piksel ‘Change’ butonu durur. Altında 680×355 piksel beyaz kart açılır. Solda hazır QRCode bileşeni vardır: 240×307 piksel, altında ‘RIVER 27’. Sağda 32 piksel Baloo 2 ‘Children join with this card’ ve mor ‘Print a card for each child’ yazar. Katlanma 360 ms yaylı tek harekettir; azaltılmış harekette 150 ms solar. Odak yeni başlığa gider. 390'da kod üstte, buton tam en 294 pikseldir. Boş sınıfın panelinde ‘No rows yet.’ yerine aynı kart durur ve görev butonu çizilmez.
- **neden:** Öğretmenin ilk dakikası çıkmazda bitmez. QRCode'un kendi sayfası bu işi tarif ediyor ama hiçbir ekranda yok. 1280'de sayfa 1166 pikselden 828 piksele iner.
- **bedel:** Sınıf kodunu uygulama üretmeli. Formun katlanmış hâli ve yazdırılacak kart sayfası çizilmeli.
- **klon:** Önce: formu doldur, kaydet, ‘Saved.’ yazısını gör. Sonra: aynı kayıt, katlanan form, açılan kart. Taslaklar: /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-katilma-taslak-1280.png ve /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-katilma-once-taslak-390.png
- **etki:** yüksek

## `silme`

**Kurana not:** `kitle: "adult"`. Silme sonrası odak düzeldi. Pencere açık başlasın, kapatınca kart da görülsün.

- **ad:** Silmeden önce ne gideceği sayıyla yazar
- **ekran:** ekranlar-ayarlar--default, harita silme penceresi, 1280×800 ve 390×844, açık
- **sorun:** Geri alınamayan tek işte pencere genel konuşuyor: ‘Stamps, words and reports are deleted too.’ Sayılı liste AlertDialog'da hazır ama hiçbir ekranda kullanılmıyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-silme-once-1280.png
- **oneri:** ‘Deniz’s map’ kartına üç satır eklenir: ‘3 stamps’, ‘48 words’, ‘6 reports’. Satır 48 piksel, solda 32 piksel #eee7f9 ikon kutusu, yazı kalın 18 pikseldir. Aynı üç satır pencerede açıklamanın altında durur; pencere 396×458 piksel olur. Silinince üç satırın yerine ‘The map is deleted.’ cümlesi gelir ve odak ona gider.
- **neden:** Karar, neyin gideceği görülünce verilir. 1280'de kart sağ sütunun boş altını da doldurur.
- **bedel:** Az: bileşen hazır, uygulama yalnız üç sayı verir.
- **klon:** Önce: bugünkü kart ve pencere. Sonra: iki yerde aynı üç sayılı satır, silinince odağı alan cümle. Taslak: /tmp/claude-0/s/845220281294/scratchpad/juri/yetiskin/son-silme-taslak-1280.png. Taslakta damga ikonu geçicidir.
- **etki:** orta

## `dalga`

**Kurana not:** `boy: "masaustu"`. Tepe değerlerini `brands/tofygo/sounds/*.m4a` dosyalarından `ffmpeg` ile çıkar, küçük bir JSON olarak kendi klasörüne koy (en çok 12 ses yeter). Ses yalnız basınca çalar.

- **ad:** Her ses kendi izini gösterir
- **ekran:** temel-ses--belge, Tahta bölümü, 1280×800, açık
- **sorun:** Her sesin yanında adsız bir mor çubuk var. Ses yüksekliğini gösteriyor, ama süre gibi okunuyor. 649 ms'lik sesin çubuğu 1002 ms'likten uzun.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/ses-liste-1280.png
- **oneri:** 8 px'lik çubuğun yerine 32 px yüksekliğinde dalga gelir, rengi #8350DA. Bütün dalgalar aynı 1600 ms ölçeğinde çizilir. Vuruşlar 2 px kalınlığında, #3A2462 dik çizgidir. Çalarken aynı kalınlıkta bir imleç soldan sağa gider.
- **neden:** Ses sayfasında sesin kendisi görünür olur. Uzun, kısa, tek vuruşlu ve iki vuruşlu sesler dinlemeden ayrılır.
- **bedel:** Derlemede ses başına 96 tepe değeri ve `Sound.tsx`. Sayfa açılırken ses dosyası inmez.
- **klon:** Satırı klonla, çubuğun yerine SVG yolu koy. Ortak ölçekte dalgalar: /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/dalgalar.png
- **etki:** orta
