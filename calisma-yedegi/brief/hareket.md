# Hareket ve mikro etkileşim (SON-TUR §5)

Önce `brief/ortak.md`, sonra `docs/SON-TUR.md` 141-154, `docs/decisions/0011-*` (hareket token'ları, bütçeler), `packages/tokens/tokens/semantic/motion.json`, iki kütüphanenin `internal/` hareket yardımcıları (`motion.ts`, `playing.ts`, `slide.tsx`, `press.ts*`, `field*`, `notice*`, `overlay.tsx`).

Sen bir hareket tasarımcısısın: her hareket dokunuşu onaylar, değişeni gösterir, nereden geldiğini anlatır ya da bir başarıyı kutlar. Hiçbirini yapmıyorsa ekleme. "Ağır kalkar, hızlı basar, iz bırakır." Dört eğri: lift, press, settle, flow; `settle` yalnızca konum, dönme, boyutta. Süre ve eğri yalnız token. Yalnız `transform` ve `opacity`; istisnanın nedeni yorumda. Azaltılmış harekette son durum 150 ms'de belirir (`motion.reduced`). Titreme, kırmızı parlama, konfeti yok. Aynı anda tek büyük hareket.

## 1. 38 "Yok" için karar
Matriste (`docs/bilesen-matrisi.json`) `motion` alanı "Yok" ile başlayan 38 bileşenin her birine karar ver: **durgun** (neden) ya da **hareket** (ne, neden, hangi token). TextField, Alert, TagInput, Skeleton, EmptyState, OfflineState, ReportCard için gerekçesiz "Yok" kabul edilmez. Yönüm (değiştirebilirsin, gerekçeyle):
- Alanlar (TextField, Textarea, SearchField ve aynı `internal/field`'i kullanan bütün alanlar): ileti (danger, not-yet, ipucu) belirirken kısa yoldan gelir ve ikonu bir kez oturur; düzelince solar; kenar rengi `state` ile geçer. Odak halkası anında gelir. SearchField'in temizleme butonu belirir/kaybolur.
- TagInput: eklenen etiket oturur, çıkan küçülüp solar, kalanlar yerlerine kayar (FLIP). Geri alınca aynı yola döner.
- Alert: gelişte açılır, ikonu bir kez oynar; kapanırken yer bırakmadan toplanır.
- Skeleton: gradyan ve parlama yok. Sakin bir opaklık nefesi (yalnız yükleme uzarsa), içeriğe geçişte **zıplama yok**, içerik yerinde belirir.
- EmptyState, OfflineState: karakter ve yazı birlikte gelir; bağlantı dönünce hâl değişimi görünür.
- ReportCard: çubuk ya da izler ilk görünüşte dolar, sayı anında yazılıdır.
- Pagination: seçili sayfanın zemini kayar (SegmentedControl gibi). ActionBar: seçim olunca alttan gelir, bitince gider. SkipLink: odakla üstten iner. Table: sıralama değişince satırlar yer değiştirir. Avatar: resim yüklenince belirir. Badge/Indicator: sayı değişince küçük bir oturma. SplitView: dar kapta liste ile ayrıntı arasında kayma. QuestionHeader/AnswerGroup: yeni soruda giriş.
- Heading, Text, Stack, Divider, Grid, AspectRatio, VisuallyHidden, Surface, Logo, DescriptionList, Fieldset… durgun kalabilir; nedenini bir cümleyle yaz.
- Matriste "Yok" yazıp kodda hareketi olan (ör. Link'in basılı tonu) satırı düzelt.

## 2. Aynı elden his
Basma, bırakma, seçme, anahtar, kutu, radyo: web ve native'de hangi token'lar kullanılıyor, tek tabloya çıkar (ölçerek: web'de `getAnimations()` ya da hesaplanan geçişler). Farklı olan düzelir ya da nedeni yazılır.

## 3. Açılan katmanlar
Dialog, Sheet, DropdownMenu, Popover, Tooltip, Select, Combobox, DatePicker, TimePicker: açıldığı yerden çıkar (transform-origin tetikleyiciye göre), oraya döner, **yarıda kesilir** (açılırken kapatınca bulunduğu yerden döner). Web'de gerçek tarayıcıda dene: açılışın ortasında Escape. Native'de aynı davranış.

## 4. Listeler
Ekleme, çıkarma, sıralama, geri alma: TagInput, FileUpload satırları, Toast kuyruğu, ReorderList (adı matriste), Table. Zıplama yok.

## 5. Karakter ve amblem hareketleri
16 karakter hareketi + 3 amblem hareketi → hangi bileşen, hangi an tablosu. Kullanılmayanı ve yanlış yerde olanı yaz. `point` CoachMark'ta, `listen`/`speak` Konuşma ekranında, `hello` ses karşılamasında benim ekleyeceğim yeni parçalarda kullanılacak; `peek-in` için yer öner.

## 6. Kayıt ve kanıt
- `docs/son-tur/hareket-kararlari.md`: 120 bileşenin değil, yalnız 38'in tablosu (bileşen, karar, ne, neden, token) + §2, §3, §5 tabloları. Boş hücre yok.
- `docs/bilesen-matrisi.json`: yalnız `motion` alanı (kısa ve doğru cümle; durgunsa `Yok: neden`). `matris.mjs --check` ve hareketi olan bileşende belge sayfasında "Hareket" bölümü isteyen denetim (`apps/kitap/test/belge.test.ts`, `scripts/audit-docs.ts`) geçer.
- Her hareketli bileşende `apps/docs/src/components/<Ad>/<Ad>.doc.ts` `motion` alanı (`story`, `moments: { when, what, tokens }`).
- Test: web ve native'de her yeni hareketin başladığı, bittiği, azaltılmışta oynamadığı, yarıda kesilince doğru hâle döndüğü. Kalıcı `opacity: 0` kalan öğe yok (ekran görüntüsü ve axe için son durum tam görünür).
- Boyut: toplam CSS 50,0/50,3 KB, kod 190,6/190,7 KB (gzip) sınırda. Ortak parçaya (`internal/`) yaz, tekrar yazma; `pnpm build && pnpm size` ile sonunda ölç. Aşarsan önce küçült.
- Gözle: her yeni hareketin 5-6 karesini film şeridi yap (Playwright ile `animation.currentTime` sabitleyip ya da kısa aralıklı ekran görüntüsü), açıp bak. 390 px, açık ve koyu.

## Yazabileceğin yerler
İki kütüphanede bu bileşenlerin klasörleri ve `internal/` hareket/alan/haber/katman yardımcıları; onların testleri; `packages/tokens/tokens/component/*.json` (yeni token gerekiyorsa yalnız bileşen katmanı; anlamsal gerekirse raporla); `docs/bilesen-matrisi.json` (`motion`), `docs/son-tur/hareket-kararlari.md`, `apps/docs/src/components/<Ad>/*.doc.ts` (`motion` alanı) ve gerekiyorsa hikâyesi. **Yazma:** `CharacterStage`, `packages/core/**` (ihtiyacını raporla; küçük, yalıtılmış bir hook gerekirse `packages/core/src/logic/` altında yeni dosya açabilirsin, `index.ts` satırını da ekle), `apps/docs/src/doc/**`, `packages/{brand,player,motion}/**`.
