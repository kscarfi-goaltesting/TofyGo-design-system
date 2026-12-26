# Grup: soru

Kapın: 6052. Karalama klasörün: `/tmp/claude-0/s/845220281294/scratchpad/on-soru/`.

## `sahne`

**Kurana not:** Şehir pencerelerinin şıkların altına girmesi düzeldi; sorun artık süsün anlam taşımaması. Sahne kartı ses çalarken yaşasın mı, dene (azaltılmışta durur).

- **ad:** Sesin bir sahibi olsun
- **ekran:** ekranlar-soru--default, 390 ve 820, açık ve koyu
- **sorun:** Soru bir konuşmayı soruyor ama konuşan görünmüyor. Soru yazısı şıkla aynı, 20 px. y 424’ten aşağısı yalnız süs, ses çalarken ekran donuk.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sesin-sahibi.png
- **oneri:** Süs pencereleri kalksın. y 96’ya 342×208, köşesi 24 px bir sahne kartı gelsin; sağında 186 px boyunda bir komşu dursun. 80 px ses düğmesi kartın sol alt köşesine, 8 px zemin payıyla otursun. Soru kartın altında 28/1,2 yazılsın. Şıklar y 382, 462 ve 542’ye insin. 820’de kart 680×382, soru 36 px olsun.
- **neden:** Ses bir yerden ve bir kişiden gelir; dinlemek anlam kazanır. Şıklar başparmağa yaklaşır, derse renk girer. Komşu cevabı göstermez, yalnız konuşur.
- **bedel:** Orta. Sahne ile komşu 126 KB; bugünkü pencere çizimi 169 KB. Dört şıkta kart 136 px’e inmeli. Yazı yüzde 200 olunca kart gizlenmeli.
- **klon:** ekranlar-soru--default kopyalansın, zemindeki şehir pencereleri kapatılsın. QuestionHeader üstüne cizim/scene/tokyo ve cizim/neighbour/woman-at-market konsun. Denenmiş hali: /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-soru-390-a.png, /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-soru-390-koyu.png ve /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-soru-820.png
- **etki:** yüksek

## `dinleyen`

**Kurana not:** `Once` ve `Sonra` kayıt hâlinde açılsın: ekranın `createSpeech` örneğini kullan, gerçek mikrofon istenmesin. `oynar: true` ile mikrofona basma anı oynar.

- **ad:** Dinleyen Tofy
- **ekran:** ekranlar-konusma--default, kayıt sırasında, 390, 820 ve 1280, açık ve koyu
- **sorun:** Ekranda “I’m listening” yazıyor ama dinleyen yok. Çocuk en çekindiği anda mor bir düğmeye konuşuyor. Tofy ancak doğru söyleyince geliyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/dinleyen-tofy.png
- **oneri:** Mikrofona basılınca Tofy solunda belirsin, hazır listen hareketiyle elini kulağına götürsün. 390’da 105×156 px, x 16, y 563. 820’de 126×188, x 200, y 636. 1280’de 162×240, x 714, y 213. Mikrofon yerinden oynamasın. Tofy “One moment” bitince geri bildirime geçsin. Sokak ışıkları açıksa duran pozda kalsın.
- **neden:** Çocuk bir düğmeye değil, bir arkadaşa konuşur. Tofy cevabı göstermez, yalnız dinler. Ekranda yine tek büyük hareket olur.
- **bedel:** Küçük. listen hareketi hazır, 18,6 KB. Geri bildirimdeki Tofy ile aynı anda görünmemeli; bu geçiş denetlenmeli.
- **klon:** ekranlar-konusma--default kayıt hali kopyalansın, SpeakButton’ın soluna CharacterStage (listen) konsun. Denenmiş hali: /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-dinle-390-a.png, /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-dinle-390-dark.png, /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-dinle-820-light.png ve /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-dinle-1280-light.png
- **etki:** yüksek

## `hece`

**Kurana not:** İkinci denemeden sonraki hâl doğrudan açılsın.

- **ad:** Kelime kartın içinde hecelensin
- **ekran:** ekranlar-konusma--default, ikinci denemeden sonra, 390, açık
- **sorun:** Heceler y 783’te, mikrofonun altında çıkıyor. Kelime ise y 440’ta, kartta. Göz 300 px aşağı iniyor; basan el heceleri örtebilir.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/hece-kartta.png
- **oneri:** Karttaki “umbrella” yerinde üç parçaya açılsın: um, brel, la. Yazı 36 px kalsın; parça iç boşluğu 10, aralar 6, köşe 14 px. Yavaş ses hangi parçadaysa o #ffd966, ötekiler #efe8fb olsun. Alttaki parçalar kalksın, yalnız “Let’s say it slowly.” kalsın.
- **neden:** Çocuk baktığı yeri değiştirmez; ses, resim ve hece aynı kartta buluşur. Tek sarı yüzey, söylenecek parçadır.
- **bedel:** Küçük. Parçalar bugün de üretiliyor, yalnız yerleri değişiyor. Uzun kelimede yazı 28 px’e inmeli.
- **klon:** ekranlar-konusma--default ikinci denemeden sonraki haliyle kopyalansın; heceler SpeakButton yerine WordCard içinde gösterilsin. Denenmiş hali: /tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/sonra-hece-390.png
- **etki:** orta

## `uzun-yol`

**Kurana not:** `oynar: true`. `SpellRow` ve `ProcessFrames` tek ekranda alt alta olabilir.

- **ad:** Uzun yol görünür
- **ekran:** spell-row--default ve process-frames--ordering, 390, açık, web ve native
- **sorun:** Harf 224 px'lik yolun yarısını 33 ms'de alıyor. Kare ilk karede 63 px gidiyor. Göz parçayı izleyemiyor, yalnız yeni yerinde buluyor.
- **goruntu:** /tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses/deneme-uzun-yol.png
- **oneri:** 64 px'ten uzun yolda parça `motion.place` yerine `motion.slide` ile gider: 280 ms, `flow`. Yolda üstte durur, varınca 1,04 boydan 1'e 120 ms `settle` ile oturur. Harfin sesi kalkışta değil inişte çalar. 64 px ve altında hiçbir şey değişmez.
- **neden:** "Ağır kalkar, hızlı basar, iz bırakır" sözü uzun yolda bugün okunmuyor. Sıralama sorusunda çocuk neyin nereye gittiğini görür.
- **bedel:** İki bileşen, iki platform. `letter` anının vuruşu ve testi inişe taşınır. Yeni token yok.
- **klon:** Görüntüde 1. ve 3. satır bugün, 2. ve 4. satır deneme. Denemede süre 320 ms idi, varış oturması yoktu.
- **etki:** orta
