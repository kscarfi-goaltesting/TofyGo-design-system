---
description: "Kodda ve tasarımda kullanılan 331 anlamsal değer, adı ve karşılığıyla."
icon: list
tone: calm
keywords:
  - "token listesi"
  - "css değişkeni"
suzgec: "fill.primary, #8350da, köşe"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Token listesi

Storybook'ta [token gezgini](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-tokenlar--belge#gezgin) değerin yolunu, [harita](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-harita--belge) onu okuyan parçaları gösterir.

Web’de adın başına `--tg-` gelir, nokta tire olur: `space.md` için `--tg-space-md`. React Native’de `useTokens()` aynı adı verir: `t.space.md`. Satırında “CSS’te yok” yazan değer yalnızca kodda okunur.

## Renk

<details>

<summary>Yazı rengi (text)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `text.danger` | açık `#a31c2f`, koyu `#ff8e93` | Hatanın cümlesi, silen satırın ve bağlantının yazısı. Yanında ikon durur |
| `text.default` | açık `#3a2462`, koyu `#f7f5ff` | Bütün metin |
| `text.disabled` | açık `#5f5180`, koyu `#b596e9` | Pasif kontrolün yazısı. Okunur kalır |
| `text.inverse` | açık `#ffffff`, koyu `#3a2462` | Ters zeminde metin |
| `text.link` | açık `#7345c4`, koyu `#d7cbf7` | Bağlantı ve sessiz buton. Bağlantının altı çizilidir |
| `text.on-accent` | `#3a2462` | Vurgu dolgusunun üstünde |
| `text.on-correct` | `#3a2462` | Doğru dolgusunun üstünde. Beyaz yazılmaz |
| `text.on-correct-strong` | açık `#ffffff`, koyu `#3a2462` | Koyu yeşil dolgunun üstünde |
| `text.on-correct-subtle` | `#3a2462` | Açık yeşil zeminde |
| `text.on-danger` | açık `#ffffff`, koyu `#3a2462` | Silme butonunun üstünde |
| `text.on-danger-subtle` | açık `#3a2462`, koyu `#f7f5ff` | Sakin silme etiketinde |
| `text.on-info` | açık `#ffffff`, koyu `#3a2462` | Bilgi dolgusunun üstünde |
| `text.on-info-subtle` | açık `#3a2462`, koyu `#f7f5ff` | Sakin bilgi etiketinde |
| `text.on-inverse` | açık `#ffffff`, koyu `#3a2462` | Ters etikette |
| `text.on-media` | `#ffffff` | Video ve görsel üstündeki kontrol |
| `text.on-neutral` | açık `#3a2462`, koyu `#f7f5ff` | Nötr zeminde: rozet, resim yeri, sayı |
| `text.on-neutral-strong` | açık `#ffffff`, koyu `#3a2462` | Koyu nötr etikette |
| `text.on-not-yet` | `#3a2462` | Vurgu dolgusunun üstünde. Beyaz yazılmaz |
| `text.on-not-yet-strong` | açık `#ffffff`, koyu `#3a2462` | Koyu "henüz değil" dolgusunun üstünde. Uygulamanın kendi parçası için |
| `text.on-not-yet-subtle` | `#3a2462` | Sarı "henüz değil" zemininde |
| `text.on-primary` | açık `#ffffff`, koyu `#3a2462` | Ana buton üstünde |
| `text.on-primary-subtle` | açık `#3a2462`, koyu `#f7f5ff` | Açık ana renk yastığın üstünde |
| `text.on-scan` | `#3a2462` | Kameranın okuduğu kareler ve altındaki yazı. Temayla değişmez |
| `text.on-secondary` | açık `#3a2462`, koyu `#f7f5ff` | İkincil butonun ve çipin üstünde |
| `text.soft` | açık `#5f5180`, koyu `#d7cbf7` | Yardımcı metin |

</details>

<details>

<summary>Dolgu (fill)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `fill.accent.default` | `#ffd966` | Vurgu butonu: yalnızca marka ve kapanış yüzeyinde |
| `fill.accent.pressed` | `#f5c94a` | Basılı vurgu butonu |
| `fill.correct.default` | `#57b269` | Doğru cevap ve onay |
| `fill.correct.strong` | açık `#2f6b3b`, koyu `#c8f0d0` | Doğru işaretlenen kutu ve yuvarlak |
| `fill.correct.subtle` | `#c8f0d0` | Doğru şıkkın zemini. Her temada açıktır, yazısı koyu metin |
| `fill.danger.default` | açık `#c62838`, koyu `#ff8e93` | Silen ya da geri alınamayan işin butonu. Yalnızca yetişkin ekranında, ikon ve fiille |
| `fill.danger.pressed` | açık `#a31c2f`, koyu `#ffb3b6` | Basılı silme butonu |
| `fill.danger.subtle` | açık `#ffe4e3`, koyu `#5e2145` | Hata kutusunun zemini. Yüzeyden zor ayrılır: kenarla kullanılır |
| `fill.disabled` | açık `#efe8fb`, koyu `#3a2462` | Pasif kontrol |
| `fill.info.default` | açık `#8350da`, koyu `#b596e9` | Bilgi etiketi |
| `fill.info.subtle` | açık `#e3ddfc`, koyu `#4a3175` | Bilgi ikonunun yuvarlağı ve sakin etiket |
| `fill.inverse.default` | açık `#3a2462`, koyu `#f7f5ff` | Zeminin tersi olan etiket |
| `fill.inverse.pressed` | açık `#2f1d52`, koyu `#e3ddfc` | Basılan ters dolgu |
| `fill.knob` | açık `#ffffff`, koyu `#f7f5ff` | Anahtar ve sürgü topuzu |
| `fill.neutral.default` | açık `#efe8fb`, koyu `#4a3175` | Etiket, çip, ikon butonu zemini |
| `fill.neutral.pressed` | açık `#e3ddfc`, koyu `#5b4386` | Basılı satır, gün ve sekme |
| `fill.neutral.strong` | açık `#5f5180`, koyu `#d7cbf7` | Koyu nötr etiket |
| `fill.not-yet.default` | `#ffd966` | Henüz değil. Ekranda en fazla bir alan |
| `fill.not-yet.strong` | açık `#765e04`, koyu `#ffecb3` | "Henüz değil" için koyu dolgu. Uygulamanın kendi parçası için |
| `fill.not-yet.subtle` | `#ffecb3` | Henüz değil şıkkının zemini. Her temada açıktır, yazısı koyu metin |
| `fill.primary.default` | açık `#8350da`, koyu `#b596e9` | Ana buton. Ekranda bir tane |
| `fill.primary.pressed` | açık `#7345c4`, koyu `#a98ae0` | Basılan ana buton: bir ton koyu |
| `fill.primary.strong` | açık `#633da4`, koyu `#d7cbf7` | En koyu ana dolgu. Uygulamanın kendi parçası için |
| `fill.primary.subtle` | açık `#e3ddfc`, koyu `#4a3175` | Gezinmede bulunulan yerin yastığı ve sakin etiket |
| `fill.primary.subtlest` | açık `#efe8fb`, koyu `#3a2462` | Ana rengin en açık zemini: dosya alanı, bölmeli seçim rayı |
| `fill.progress.empty` | açık `#d7cbf7`, koyu `#5b4386` | Çubuğun boş kısmı, kapalı anahtar, boş parça |
| `fill.progress.full` | açık `#8350da`, koyu `#b596e9` | Dolan çubuk, açık anahtar, dolu parça |
| `fill.secondary.default` | açık `#e3ddfc`, koyu `#5b4386` | İkincil buton |
| `fill.secondary.on-calm` | açık `#ffffff`, koyu `#5b4386` | İkincil butonun sakin zemindeki dolgusu. Açık temada zemin butonla aynı renktedir, buton orada beyazdır |
| `fill.secondary.pressed` | açık `#d7cbf7`, koyu `#6b529b` | Basılı ikincil buton ve basılı çip |
| `fill.star.empty` | açık `#d7cbf7`, koyu `#5b4386` | Boş yıldız: gri değil, açık marka tonu |
| `fill.star.full` | açık `#3a2462`, koyu `#ffd966` | Dolu yıldız |

</details>

<details>

<summary>Yüzey (surface)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `surface.canvas` | açık `#f7f5ff`, koyu `#241640` | Sayfanın zemini |
| `surface.default` | açık `#ffffff`, koyu `#2f1d52` | Kart ve bölüm |
| `surface.inverse` | açık `#3a2462`, koyu `#f7f5ff` | Ters zemin: Tooltip |
| `surface.layer-selected-pressed` | açık `#efe8fb`, koyu `#4a3175` | Açılır katmanda seçili satıra yeniden basılınca: seçimin tonu bir basamak geri çekilir |
| `surface.lifted` | açık `#ffffff`, koyu `#4a3175` | Oyuğun içinde kalkan parça: SegmentedControl'ün seçimi. Her modda oyuktan açık |
| `surface.media` | `#241640` | Videonun arkası |
| `surface.overlay` | açık `#ffffff`, koyu `#3a2462` | Açılır katman: Dialog, Sheet, Popover, Toast |
| `surface.picture` | açık `#d7cbf7`, koyu `#6b529b` | Kelime çiziminin arkasındaki leke. Krem kenar beyaz kartta silinmesin diye |
| `surface.raised` | açık `#ffffff`, koyu `#3a2462` | Kartın üstünde duran parça: şık, giriş alanı, geri bildirim çubuğu |
| `surface.record` | açık `#fff4e0`, koyu `#3a2462` | Pasaport sayfası ve konuşma balonu |
| `surface.scan` | `#ffffff` | Kameranın okuduğu kart: kare kod. Temayla değişmez, ters kodu bazı telefonlar okumaz |
| `surface.selected` | açık `#efe8fb`, koyu `#4a3175` | Seçili satır ve şık zemini |
| `surface.selected-pressed` | açık `#e3ddfc`, koyu `#3a2462` | Seçili satıra, çipe ve karta yeniden basılınca |
| `surface.sunken` | açık `#efe8fb`, koyu `#241640` | Kartın içindeki çukur zemin, seçilebilir satır alanı |

</details>

<details>

<summary>Kenar rengi (border)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `border.control` | açık `#8066b4`, koyu `#9c86cc` | Şık, giriş alanı, sessiz buton |
| `border.control-hover` | açık `#7345c4`, koyu `#b596e9` | Fare kontrolün üstündeyken |
| `border.correct` | açık `#2f6b3b`, koyu `#57b269` | Doğru şık ve onaylanan alan |
| `border.danger` | açık `#c62838`, koyu `#ff8e93` | Hatalı alanın ve hata kutusunun kenarı |
| `border.disabled` | açık `#d7cbf7`, koyu `#5b4386` | Kapalı kontrol |
| `border.divider` | açık `#d7cbf7`, koyu `#5b4386` | Yalnızca süs çizgisi |
| `border.focus` | açık `#3a2462`, koyu `#ffd966` | Odak halkası, 4 px |
| `border.info` | açık `#8350da`, koyu `#b596e9` | Bilgi kutusu. Uygulamanın kendi parçası için |
| `border.not-yet` | açık `#765e04`, koyu `#ffd966` | Henüz doğru olmayan şık, düzeltilecek alan |
| `border.overlay` | açık `#8066b4`, koyu `#9c86cc` | Açılır katmanın kenarı |
| `border.placeholder` | açık `#8066b4`, koyu `#9c86cc` | Boş damga yerinin kesik çizgisi |
| `border.selected` | açık `#8350da`, koyu `#b596e9` | Seçili olan |

</details>

<details>

<summary>İkon rengi (icon)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `icon.correct` | açık `#2f6b3b`, koyu `#57b269` | Doğru işareti |
| `icon.danger` | açık `#c62838`, koyu `#ff8e93` | Hatanın ve silen işin ikonu |
| `icon.default` | açık `#3a2462`, koyu `#f7f5ff` | Yazıyla aynı ağırlıktaki ikon |
| `icon.disabled` | açık `#5f5180`, koyu `#b596e9` | Kapalı kontrolün ikonu |
| `icon.info` | açık `#8350da`, koyu `#b596e9` | Bilgi ikonu |
| `icon.not-yet` | açık `#765e04`, koyu `#ffd966` | "Henüz değil" oku |
| `icon.primary` | açık `#8350da`, koyu `#b596e9` | Vurgulanan ikon: seçili sekme, menü satırı |
| `icon.reward` | açık `#8350da`, koyu `#b596e9` | Mürekkep damlası |
| `icon.soft` | açık `#5f5180`, koyu `#d7cbf7` | Geri planda kalan ikon: ok, kapalı sekme |

</details>

<details>

<summary>Marka tonu (tone)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `tone.accent.emblem` | `#f5c94a` | Vurgu zemininin dev izi |
| `tone.accent.surface` | `#ffd966` | Tek vurgu alanı. İçi açık mod sayılır |
| `tone.brand.emblem` | açık `#7345c4`, koyu `#633da4` | Marka zemininin dev izi |
| `tone.brand.surface` | açık `#8350da`, koyu `#7345c4` | Yolculuk ekranı. İçi koyu mod sayılır |
| `tone.calm.emblem` | açık `#d7cbf7`, koyu `#241640` | Lila zeminin dev izi |
| `tone.calm.surface` | açık `#e3ddfc`, koyu `#2f1d52` | Yükleniyor ekranı |
| `tone.finale.emblem` | `#4a3175` | Gece zemininin dev izi |
| `tone.finale.surface` | `#3a2462` | İlk damga ve gün bitti ekranı. İçi koyu mod sayılır |
| `tone.notice.emblem` | açık `#ffe292`, koyu `#241640` | Sarı zeminin dev izi |
| `tone.notice.surface` | açık `#ffecb3`, koyu `#2f1d52` | Ebeveyn kapısı ve bağlantı yok ekranı |
| `tone.page.emblem` | açık `#efe8fb`, koyu `#1c0d36` | Yüzeyin dev izi: zeminin bir ton yanı |
| `tone.page.surface` | açık `#f7f5ff`, koyu `#241640` | Marka yüzeyi |
| `tone.play.emblem` | açık `#ffc2b7`, koyu `#241640` | Mercan zeminin dev izi |
| `tone.play.surface` | açık `#ffd4cc`, koyu `#2f1d52` | Mercan zemin |
| `tone.record.emblem` | açık `#ffe7bf`, koyu `#241640` | Pasaport kâğıdının dev izi |
| `tone.record.surface` | açık `#fff4e0`, koyu `#2f1d52` | Pasaport ve boş ekran |
| `tone.success.emblem` | açık `#b0e4bb`, koyu `#241640` | Yeşil zeminin dev izi |
| `tone.success.surface` | açık `#c8f0d0`, koyu `#2f1d52` | Yeşil zemin |
| `tone.welcome.emblem` | açık `#a98ae0`, koyu `#5b4386` | Karşılama zemininin dev izi |
| `tone.welcome.surface` | açık `#b596e9`, koyu `#4a3175` | Karşılama ekranı |

</details>

<details>

<summary>Grafik (chart)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `chart.first` | açık `#8350da`, koyu `#b596e9` | Rapordaki en uzun çubuk |
| `chart.rest` | açık `#9c86cc`, koyu `#876eba` | Kalan çubuklar |

</details>

<details>

<summary>Günün saati (day)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `day.afternoon` | `#ffc2b7` | Günün dört saati: öğleden sonra |
| `day.evening` | açık `#4a3175`, koyu `#8066b4` | Günün dört saati: akşam. Koyu temada zeminden ayrılacak kadar açıktır |
| `day.morning` | `#ffd966` | Günün dört saati: sabah |
| `day.noon` | `#b596e9` | Günün dört saati: öğle |

</details>

<details>

<summary>Kişi rengi (person)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `person.1.fill` | `#8350da` | Kişinin mürekkep rengi. İki temada aynıdır |
| `person.1.text` | `#ffffff` | Birinci kişinin üstündeki yazı |
| `person.2.fill` | `#b596e9` | Kişinin mürekkep rengi. İki temada aynıdır |
| `person.2.text` | `#3a2462` | İkinci kişinin üstündeki yazı |
| `person.3.fill` | `#57b269` | Kişinin mürekkep rengi. İki temada aynıdır |
| `person.3.text` | `#3a2462` | Üçüncü kişinin üstündeki yazı |
| `person.4.fill` | `#ffd966` | Kişinin mürekkep rengi. İki temada aynıdır |
| `person.4.text` | `#3a2462` | Dördüncü kişinin üstündeki yazı |
| `person.5.fill` | `#3a2462` | Kişinin mürekkep rengi. İki temada aynıdır |
| `person.5.text` | `#ffffff` | Beşinci kişinin üstündeki yazı |

</details>

<details>

<summary>Oyun kartı (game)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `game.1` | açık `#ffecb3`, koyu `#3a2462` | Oyun kartı, yalnızca süs |
| `game.2` | açık `#c8f0d0`, koyu `#3a2462` | Oyun kartı, yalnızca süs |
| `game.3` | açık `#ffd4cc`, koyu `#3a2462` | Oyun kartı, yalnızca süs |
| `game.4` | açık `#e3ddfc`, koyu `#3a2462` | Oyun kartı, yalnızca süs |

</details>

<details>

<summary>Logo rengi (logo)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `logo.first` | açık `#3a2462`, koyu `#ffffff` | Logonun ilk hecesi. Marka dosyasındaki renktir, yüksek kontrastta da değişmez |
| `logo.second` | açık `#8350da`, koyu `#b596e9` | Logonun ikinci hecesi |

</details>

<details>

<summary>Örtü (scrim)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `scrim` | açık `#241640a3`, koyu `#241640cc` | Açılır katmanın arkasındaki örtü |

</details>

## Yazı

<details>

<summary>Yazı stili (type)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `type.body` | Atkinson Hyperlegible Next 400, 18/1.5 | Metin |
| `type.body-strong` | Atkinson Hyperlegible Next 700, 18/1.5 | Metin içinde vurgu |
| `type.card.narrow` | Baloo 2 700, 22/1.2 | Kart adı |
| `type.card.wide` | çocuk Baloo 2 700, 28/1.2, yetişkin Baloo 2 700, 22/1.2 | Kart başlığı, 840 px ve üstü kapta |
| `type.control.xs` | Atkinson Hyperlegible Next 700, 15/1.2 | 32 px yüksek kontrolün yazısı |
| `type.control.sm` | Atkinson Hyperlegible Next 700, 16/1.2 | 40 px yüksek kontrolün yazısı |
| `type.control.md` | Atkinson Hyperlegible Next 700, 18/1.2 | 48 px yüksek kontrolün yazısı |
| `type.control.lg` | Atkinson Hyperlegible Next 700, 20/1.2 | 56 px yüksek kontrolün yazısı |
| `type.control.xl` | Atkinson Hyperlegible Next 700, 20/1.2 | 64 px yüksek kontrolün yazısı |
| `type.display.narrow` | Baloo 2 700, 36/1.1 | Ekran başlığı, 600 px’ten dar kapta |
| `type.display.wide` | çocuk Baloo 2 700, 64/1.1, yetişkin Baloo 2 700, 36/1.1 | Ekran başlığı, 600 px ve üstü kapta |
| `type.field.xs` | Atkinson Hyperlegible Next 400, 16/1.2 | 32 px yüksek alanın yazısı |
| `type.field.sm` | Atkinson Hyperlegible Next 400, 16/1.2 | 40 px yüksek alanın yazısı |
| `type.field.md` | Atkinson Hyperlegible Next 400, 18/1.2 | 48 px yüksek alanın yazısı |
| `type.field.lg` | Atkinson Hyperlegible Next 400, 18/1.2 | 56 px yüksek alanın yazısı |
| `type.field.xl` | Atkinson Hyperlegible Next 400, 20/1.2 | 64 px yüksek alanın yazısı |
| `type.helper` | Atkinson Hyperlegible Next 400, 15/1.4 | Yardımcı metin. En küçük yazı |
| `type.helper-strong` | Atkinson Hyperlegible Next 700, 15/1.4 | Etiket ve sayaç |
| `type.label` | Atkinson Hyperlegible Next 700, 18/1.3 | Form etiketi, liste satırının adı |
| `type.number` | Atkinson Hyperlegible Next 700, 28/1.2 | Büyük sayı: tuş takımı, rapor, sayaç |
| `type.question` | çocuk Atkinson Hyperlegible Next 700, 20/1.3, yetişkin Atkinson Hyperlegible Next 700, 18/1.3 | Şık, kelime ve konuşma balonu |
| `type.question-narrow` | çocuk Atkinson Hyperlegible Next 700, 28/1.2, yetişkin Atkinson Hyperlegible Next 700, 22/1.2 | Ekranın sorusu, dar kapta |
| `type.question-wide` | çocuk Atkinson Hyperlegible Next 700, 36/1.2, yetişkin Atkinson Hyperlegible Next 700, 28/1.2 | Ekranın sorusu, 600 px ve daha geniş kapta |
| `type.title.narrow` | Baloo 2 700, 28/1.1 | Bölüm başlığı |
| `type.title.wide` | çocuk Baloo 2 700, 44/1.1, yetişkin Baloo 2 700, 28/1.1 | Ekran başlığı, 840 px ve üstü kapta |
| `type.word` | Atkinson Hyperlegible Next 700, 36/1.2 | Öğretilen kelime |

</details>

<details>

<summary>Satır uzunluğu (measure)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `measure` | çocuk 400 px, yetişkin 680 px | Satır uzunluğu: 18 px’te yaklaşık 45 karakter |

</details>

## Boşluk ve boyut

<details>

<summary>Boşluk (space)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `space.none` | 0 px | Bitişik |
| `space.xs` | 8 px | İkon ile yazı, iki küçük parça arası |
| `space.sm` | 16 px | Kart içi satırlar |
| `space.md` | 24 px | Kart iç boşluğu, telefonda ekran kenarı |
| `space.lg` | 32 px | Kartlar arası, tablette ekran kenarı |
| `space.xl` | 48 px | Bölümler arası |
| `space.2xl` | 64 px | Geniş ekranda bölümler arası |

</details>

<details>

<summary>İç boşluk (inner)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `inner.xs` | 4 px | İki satır arası, ikon ile küçük yazı |
| `inner.sm` | 8 px | Üst ve alt pay, küçük parçalar arası |
| `inner.md` | 12 px | Satırın ve küçük kontrolün yan payı |
| `inner.lg` | 16 px | Alanın ve orta kontrolün yan payı |
| `inner.xl` | 20 px | Büyük kontrolün yan payı |

</details>

<details>

<summary>Boy (size)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `size.content.default` | 680 px | Okuma sütunu |
| `size.content.narrow` | 480 px | Tek sütun form ve soru |
| `size.content.wide` | 1280 px | Panel |
| `size.control.xs` | 32 px | Yalnızca adult: masaüstü tablo ve araç çubuğu |
| `size.control.sm` | 40 px | Kart içi, ikincil iş |
| `size.control.md` | 48 px | Form |
| `size.control.lg` | 56 px | Çocuk ekranının ana butonu |
| `size.control.xl` | 64 px | Karşılama ve bitiş ekranı |
| `size.icon.sm` | 24 px | Butonda ve satırda ikon |
| `size.icon.md` | 32 px | Kartta ve boş ekranda ikon |
| `size.icon.lg` | 48 px | Tek başına duran büyük ikon |
| `size.touch` | 48 px | En küçük dokunma alanı |

</details>

<details>

<summary>Varsayılan boy (default-size)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `default-size.button` | çocuk lg, yetişkin md | `size` verilmeyen Button ve IconButton. CSS’te yok |
| `default-size.navigation` | çocuk lg, yetişkin md | `size` verilmeyen NavigationBar ve SideNavigation. CSS’te yok |
| `default-size.row` | çocuk lg, yetişkin md | `size` verilmeyen liste satırı. CSS’te yok |

</details>

<details>

<summary>Köşe (radius)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `radius.bar` | 9999 px | İlerleme, kaydırıcının izi, ayıraç, iskelet satırı |
| `radius.card` | 24 px | Kart, pencere ve panel |
| `radius.control.xs` | 12 px | 32 px yüksek kontrol |
| `radius.control.sm` | 14 px | 40 px yüksek kontrol |
| `radius.control.md` | 16 px | 48 px yüksek kontrol |
| `radius.control.lg` | 20 px | 56 px yüksek kontrol |
| `radius.control.xl` | 24 px | 64 px yüksek kontrol |
| `radius.field.xs` | 12 px | 32 px yüksek alan |
| `radius.field.sm` | 14 px | 40 px yüksek alan |
| `radius.field.md` | 16 px | 48 px yüksek alan |
| `radius.field.lg` | 16 px | 56 px yüksek alan ve şık |
| `radius.field.xl` | 16 px | 64 px yüksek alan ve şık |
| `radius.full` | 9999 px | Her markada daire kalan parça: radyo, avatar, nokta, mikrofon |
| `radius.inline` | 4 px | Satır içi bağlantının odak zemini |
| `radius.inner` | 16 px | Kartın içindeki parça |
| `radius.label` | 16 px | Rozet gibi küçük, dolu etiketin köşesi |
| `radius.mark` | 8 px | Onay kutusu ve grafik çubuğu gibi küçük işaretin köşesi |
| `radius.place.sm` | 12 px | 40 px’e kadar |
| `radius.place.md` | 20 px | 64 px’e kadar |
| `radius.place.lg` | 28 px | 96 px’e kadar |
| `radius.place.xl` | 32 px | 120 px’e kadar |
| `radius.place.2xl` | 40 px | Daha büyüğü |
| `radius.tag` | 9999 px | Çip, sayaç ve "Not yet" gibi durum etiketi |

</details>

<details>

<summary>Hap payı (pill)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `pill.room` | 0.125 | Hap biçimde iki yana eklenen pay, kontrol boyunun oranı: yuvarlak uç yazıya yaklaşmaz |

</details>

<details>

<summary>Çizgi kalınlığı (line-width)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `line-width.control` | 2 px | Giriş alanı, şık, sessiz buton |
| `line-width.divider` | 2 px | Süs çizgisi |
| `line-width.focus` | 4 px | Odak halkası |
| `line-width.selected` | 3 px | Seçili ve sonucu belli olan |

</details>

<details>

<summary>Katman sırası (layer)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `layer.header` | 200 | Uygulamanın kendi üst çubuğu |
| `layer.overlay` | 1000 | Pencere, alttan gelen panel ve menü |
| `layer.raised` | 10 | Komşusunun üstüne taşan parça |
| `layer.skip-link` | 1400 | İçeriğe atla bağlantısı: her şeyin üstünde |
| `layer.sticky` | 100 | Alta ya da üste yapışan çubuk |
| `layer.toast` | 1200 | Kısa haber: açık pencerenin de üstünde |
| `layer.tooltip` | 1300 | Açıklama balonu |

</details>

<details>

<summary>Kırılım (breakpoint)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `breakpoint.sm` | 480 px | Büyük telefon, yatay telefon. CSS’te yok |
| `breakpoint.md` | 600 px | Küçük tablet. CSS’te yok |
| `breakpoint.lg` | 840 px | Tablet ve pencere. CSS’te yok |
| `breakpoint.xl` | 1280 px | Masaüstü. CSS’te yok |

</details>

## Hareket

<details>

<summary>Hareket (motion)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `motion.appear` | 280 ms flow | Balon, ipucu ve kart yerine kayar |
| `motion.check` | 180 ms settle | Onay işareti, radyo noktası |
| `motion.close` | 180 ms lift | Panel kapanır |
| `motion.cover-grow` | 480 ms flow, 120 ms sonra | Pasaport büyüyüp ekranı kaplar. Kalkışın ardından başlar |
| `motion.cover-lift` | 120 ms lift | Karakterin uzattığı pasaport elinden kalkar |
| `motion.cover-open` | 480 ms flow, 180 ms sonra | Büyüyen pasaportun kapağı sol kenarından açılır |
| `motion.emblem-lift` | 120 ms lift | Amblemin parçası basmadan önce kalkar |
| `motion.emblem-press` | 80 ms press, 120 ms sonra | Amblemin parçası basar. Kalkışın ardından başlar |
| `motion.emblem-settle` | 140 ms settle, 200 ms sonra | settle alt sınırının tek istisnası (karar 0011). CSS’te yok |
| `motion.enter` | 3000 ms flow | Parmağın içinden şehre girilir |
| `motion.fade` | 150 ms lift | Belirme, görsel yüklenmesi |
| `motion.flip` | 360 ms flow | Kelime kartı döner |
| `motion.flip-small` | 280 ms flow | Hafıza taşı döner |
| `motion.fold` | 360 ms flow | Dolu kart tek satıra katlanır, satır karta açılır |
| `motion.icon` | 420 ms flow | İkonun tek turu. Üst sınır |
| `motion.land` | 120 ms settle | Uzaktan kayan harf ya da kart yerine oturur. Beklemesini `delay.land` verir |
| `motion.launch-letter` | 120 ms press | Uygulama açılışında harf yerine iner. Beklemesini `beat.launch-word` ve `beat.launch-end` verir |
| `motion.launch-print` | 280 ms flow, 200 ms sonra | Basan amblem, zemindeki dev izine dönüşür |
| `motion.lift` | 160 ms lift | Çizim, damla ya da nesne yerinden kalkar |
| `motion.loading` | 2400 ms flow | Dört parça dolar, birlikte silinir, baştan başlar |
| `motion.night-grow` | 360 ms flow, 60 ms sonra | Gece, ekrandaki izden büyüyüp ekranı kaplar |
| `motion.night-reveal` | 150 ms lift, 276 ms sonra | Gece ekranı kaplayınca yeni ekran belirir |
| `motion.notch` | 150 ms lift, 360 ms sonra | Çubuk ilerledikten sonra ucundaki amblem basar |
| `motion.open` | 280 ms flow | Panel, liste, çubuk açılır |
| `motion.place` | 240 ms settle | Kart ya da harf yerine oturur |
| `motion.press-in` | 60 ms press | Buton iner, bir ton koyulaşır |
| `motion.press-out` | 180 ms settle | Buton geri döner |
| `motion.progress` | 360 ms flow | Çubuk dolar |
| `motion.reduced` | 150 ms lift | Azaltılmış harekette tek geçiş |
| `motion.screen` | 280 ms flow | Ekran pasaport sayfası gibi yana kayar |
| `motion.sheet` | 360 ms flow | Alt panel |
| `motion.slide` | 280 ms flow | Seçim işareti kayar, ay değişir |
| `motion.stamp-press` | 80 ms press, 240 ms sonra | Damga basar. Kalkışın ardından başlar |
| `motion.stamp-ring` | 380 ms lift, 320 ms sonra | Mürekkep halkası açılır. Basıştan sonra başlar |
| `motion.state` | 100 ms lift | Durum rengi belirir |
| `motion.toggle` | 240 ms settle | Anahtar topuzu, biten adım |
| `motion.trace` | 180 ms flow | Basılan yerin tonu yavaşça silinir: iz bırakır |

</details>

<details>

<summary>Eğri (ease)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `ease.flow` | 0.45, 0, 0.2, 1 | Akar. Bileşen eğriyi hareketin içinden okur; bu ad uygulamanın kendi hareketi içindir |
| `ease.lift` | 0.3, 0, 0.2, 1 | Ağır kalkar |
| `ease.press` | 0.6, 0, 1, 0.6 | Hızlı basar |
| `ease.settle` | 0.2, 1.4, 0.4, 1 | Yerine oturur |

</details>

<details>

<summary>Süre bütçesi (budget)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `budget.city-done` | 2800 ms | Şehir bitti kutlaması. CSS’te yok |
| `budget.correct` | 900 ms | Doğru cevap. CSS’te yok |
| `budget.icon` | 420 ms | Bir ikonun kendi hareketi. CSS’te yok |
| `budget.launch` | 1200 ms | Uygulamanın açılışı. CSS’te yok |
| `budget.not-yet` | 1500 ms | "Henüz değil": ok döner, karakter düşünür. CSS’te yok |
| `budget.press` | 100 ms | Basış: dokununca hemen görülür. CSS’te yok |
| `budget.screen` | 280 ms | Ekran değişimi. CSS’te yok |
| `budget.task-done` | 1900 ms | Görev bitti kutlaması. CSS’te yok |

</details>

<details>

<summary>Vuruş anı (beat)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `beat.city` | 760 ms | Şehrin damgası kâğıda değer. CSS’te yok |
| `beat.city-land` | 1700 ms | Karakter yere basar, son akor duyulur, başlık sayfaya basılır. CSS’te yok |
| `beat.city-rise` | 1080 ms | Karakter yerden kalkar, dört notanın ilki duyulur. CSS’te yok |
| `beat.launch` | 200 ms | Uygulama açılışında amblemin bastığı an. CSS’te yok |
| `beat.launch-end` | 860 ms | Son harfin yerine oturduğu an, açılış sesinin son notası. CSS’te yok |
| `beat.launch-word` | 400 ms | İlk harfin yerine oturduğu an. CSS’te yok |
| `beat.skill` | 200 ms | Parça yere değer, becerinin notası duyulur. CSS’te yok |
| `beat.task` | 320 ms | Damga kâğıda değer ya da karakterle el çakılır, görev ezgisinin son akoru duyulur. CSS’te yok |

</details>

<details>

<summary>Bekleme (delay)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `delay.answer` | 100 ms | Şıkkın rengi gelir, işaret ve çubuk ondan sonra başlar |
| `delay.bar` | 60 ms | Raporda iki çubuk, ekran geçişinde iki iz arası |
| `delay.breath` | 400 ms | Karakterin iki hareketi arası. CSS’te yok |
| `delay.copied` | 1500 ms | Kopyalama butonunun "Copied" sözü bu kadar durur, sonra buton eski yazısına döner. CSS’te yok |
| `delay.found` | 1500 ms | Bulunan nesnenin cümlesi bu kadar durur, sonra sıradaki sorulur. CSS’te yok |
| `delay.ink` | 600 ms | Arka arkaya gelen damlalar tek sayımda toplanır. CSS’te yok |
| `delay.land` | 280 ms | 64 px'ten uzağa giden harf ya da kart bu kadar yolda kalır (`motion.slide`), sonra yerine oturur. Harfin sesi o an duyulur |
| `delay.letter` | 40 ms | Biten kelimede iki harf arası |
| `delay.loading-segment` | 480 ms | Beklemede parça başına |
| `delay.long` | 8000 ms | Uzun beklemede ne yapılabileceği söylenir. CSS’te yok |
| `delay.memory` | 1200 ms | Eşleşmeyen iki kart bu kadar açık kalır. CSS’te yok |
| `delay.pair` | 40 ms | Eşleşen iki kart arası: iki amblem sesin iki tıkında basar |
| `delay.passport` | 200 ms | Pasaport açılır, kâğıt yatışır; yeni damga bundan sonra iner. CSS’te yok |
| `delay.segment` | 110 ms | İki parça arası |
| `delay.speech-pause` | 3000 ms | Çocuk konuşurken durdu: düşünüyor olabilir, bu kadar beklenir. CSS’te yok |
| `delay.speech-pause-adult` | 1500 ms | Yetişkin için aynı duraksama. CSS’te yok |
| `delay.speech-start` | 10000 ms | Mikrofon açıldı, çocuk daha başlamadı: bu kadar beklenir. CSS’te yok |
| `delay.speech-start-adult` | 6000 ms | Yetişkin için aynı bekleme. CSS’te yok |
| `delay.spinner` | 1000 ms | İlk saniyede bekleme göstergesi çıkmaz. CSS’te yok |
| `delay.stamp-hold` | 150 ms | Parmak kâğıtta bu kadar durunca damga basar. Daha kısa dokunuş da bir basıştır. CSS’te yok |
| `delay.stamp-soak` | 900 ms | Mürekkebin kâğıda işlemesi: bu kadar basılı duran damga dolu iz bırakır |
| `delay.step` | 170 ms | Haritada iki adım arası |
| `delay.toast` | 6000 ms | Haberin ekranda kaldığı süre. CSS’te yok |
| `delay.toast-action` | 10000 ms | Butonu olan haberin ekranda kaldığı süre. CSS’te yok |
| `delay.tooltip` | 500 ms | Fare durduktan sonra açıklamanın açılması. CSS’te yok |
| `delay.typeahead` | 1000 ms | Listede yazarak aramada harfler bu süre içinde birleşir. CSS’te yok |
| `delay.video-controls` | 3000 ms | Oynayan videonun kontrolleri dokunulmazsa çekilir. CSS’te yok |

</details>

<details>

<summary>Kayma (offset)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `offset.enter` | 16 px | Yerine kayan parçanın yolu |
| `offset.focus` | 3 px | Odak halkası ile kontrol arası |
| `offset.press` | 2 px | Basınca inen mesafe |
| `offset.touch` | 8 px | İki dokunma hedefi arası |

</details>

<details>

<summary>Ölçek (scale)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `scale.layer` | 0.96 | Açılır katman bu boyuttan büyür, kapanırken ona döner |
| `scale.lifted` | 1.12 | Amblemin parçası, damla ya da çizim kalkınca |
| `scale.mark` | 0.6 | İşaret küçük gelir, yerine oturur |
| `scale.page` | 0.96 | Damga basınca sayfa birlikte esner |
| `scale.pressed` | 0.92 | Amblemin parçası basınca |
| `scale.rest` | 0.8 | Dolmamış parça bekler |
| `scale.stamp` | 1.4 | Damga yukarıdan iner |

</details>

<details>

<summary>Eğim (tilt)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `tilt.emblem` | 16 | Dev amblemin duruşu |
| `tilt.mark` | çocuk 8, yetişkin 0 | İşaret damga gibi eğik gelir, düz oturur |
| `tilt.stamp` | 9 | Damganın en çok döndüğü açı, iki yöne |

</details>

<details>

<summary>Opaklık (opacity)</summary>

| Token | Değer | Ne için |
| --- | --- | --- |
| `opacity.hidden` | 0 | Görünmez, yerini korur |
| `opacity.hover` | 0.5 | Üzerine gelince basılı tonun yarısı görünür |
| `opacity.pressed` | 1 | Basılı katmanın görünmesi |
| `opacity.rest` | 0.4 | Dolmamış parça: yazının renginde, soluk |
| `opacity.waiting` | 0.6 | Sırası gelmemiş süs |

</details>

## Bileşen token’ları

1709 bileşen token'ı daha var. Her biri kendi bileşeninin sayfasında, en alttadır.
