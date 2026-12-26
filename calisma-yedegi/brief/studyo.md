# İş: ses ve titreşim stüdyosu

Önce `ortak.md` dosyasını oku. Sonra: `docs/SON-TUR.md` 155-220 (özellikle "Ses ve titreşim stüdyosu"), `docs/decisions/0016-an-ve-oynatici.md`,
`packages/player/src/{timeline,rules,recorder}.ts`, `packages/brand/build/strike.ts`, `packages/player/test/flow-rules.ts` (`beatsIn`: ölçekten vuruş çıkarır),
`packages/react/test/moments/{flow.tsx,answers.test.tsx,celebration.test.tsx}` (gerçek DOM'dan hareket şeridi nasıl okunuyor), `apps/docs/src/pages/Sound.tsx`, `apps/docs/src/doc/{motion,moments,kit,layout,stage}.tsx`.

## Ne eksik
`Temeller / Ses ve titreşim` sayfası yalnızca ses listesi. İstenen: her anın **hareketini, ses dalgasını ve titreşim vuruşlarını aynı eksende** gösteren, **oynatılabilen** sayfa. Titremeyen bilgisayarda vuruş **görünür**.

## Yapılacak
`apps/docs/src/doc/studio.tsx`, `studio.css`; `Sound.tsx` içinde sayfanın ilk bölümü (kâğıt, `panel`). Ses listesi altında kalır, satırındaki oynat butonu aynı kalır.

1. **An seçimi.** Dokunuş, Cevap, Beceri, Görev ve şehir, Oyun, Konuşma, Ayar, Yetişkin (silme) öbekleri. Adı Türkçe, altında kod adı. Seçilen an adrese yazılır (`#studyo=correct`), bağlantısı paylaşılır.
2. **Sahne.** O anı **gerçek bileşen** oynar (kopyası değil): Button, AnswerOption, SkillProgress, Celebration, Stamp, MatchPair, HiddenObject, InkCounter, SpeakButton, Switch, silme onayı gibi. Kendi sahnesi olmayan an (yalnızca Tofy'nin sesi) karakteri oynatır.
3. **Üç şerit, tek eksen (ms).** Üstte cetvel. *Görüntü*: `getAnimations()` ile okunan hareket çubukları ve vurduğu an. *Ses*: çözülen dosyanın dalgası (WebAudio `decodeAudioData`, yalnızca seçilince iner) ve notaların yeri. *Titreşim*: vuruşlar güçlerine göre kısa ya da uzun çubuk; iPhone, Android ve tarayıcı için sekme. Dikey çizgi üç şeritte birlikte ilerler.
4. **Oynat, yavaş oynat (dörtte bir), durdur.** Yavaşta görüntü ve çizgi yavaşlar; sesin perdesi bozulmasın diye ses yerine notaların yeri yanar, bunu bir cümleyle söyle.
5. **Titreşim görünür.** Vuruş anında şeritteki çubuk ve küçük telefon çizimi bir kez basar. Titreme, sallanma, parlama yok (azaltılmış harekette yalnızca çubuk renklenir).
6. **Fark yazılır.** "Görüntü 100, ses 116, titreşim 116 ms. Aralarındaki en büyük fark 16 ms, sınır 25 ms." Sayılar ölçülür, elle yazılmaz.
7. **Sessiz an da vardır:** `step, hold, listen, danger`. Dalga yerine "Bu anın sesi yok" yazar.
8. Ses kapalı başlar kuralı sayfada da geçerli: ilk oynat dokunuşu yalnızca bu sayfanın sesini açar.
9. Mürekkep grubunun metni kaydı da ansın ("Kazanım, seçim, kayıt."). Telefon deneme kartına (`docs/son-tur/titresim-deneme-karti.md`) bağlantı ver.

## Kurallar
- Yazılar token'dan, cümle en çok 22 kelime, uzun çizgi yok, emoji yok, gölge ve gradyan yok. Bir ekranda tek ana buton.
- 375, 390, 768, 1280 px; açık ve koyu; %200 yazı; klavye (ok tuşları anlar arasında, boşluk oynatır); ekran okuyucuya şeritlerin özeti cümleyle söylenir.
- Sayfa açılırken ses dosyası ve bileşenler boşuna inmez.
- Öbür markada (Pırpır) kendi sesiyle, sessiz markada (Kerte) "Bu markanın sesi yok" ile çalışır. Belge sayfası öbür markalarda derlenmez; yine de `BRAND=pirpir` ile sahneyi bir hikâye ya da test üzerinden dene.

## Kanıt
`scripts/acceptance.ts`'e `studyo` denemesi: bütün anlar tek tek oynar; konsol hatası yok; üç şerit dolu ya da nedeni yazılı; ölçülen fark 25 ms'den az. Her öbekten bir ekran görüntüsüne (1280 ve 390, açık ve koyu) **bak** ve gördüğünü yaz.
