# Karne bitince yapılacaklar (25 Aralık 12:38 UTC'de yazıldı)
Önizleme: 6006/6007/6023 sunucuları süre sınırında durdu, YENİDEN AÇMA. audit/every/shot/check/audit-docs açık Storybook yoksa kendisi derler (scripts/lib/preview.ts). Birkaç denetim tek derlemede: node $S/ile.mjs --web --native [--marka kerte] -- bash -c '… {web} … {native}'.
## Ses bulgularından kalan
S-1 bileşen: Celebration (web+native) `const held = useHeldMoment('task-done')` (core hazır, testli). usePlaying(reduced || held ? null : 'show', …); past = adım => !held && zaman çizgisi; `waits = held || (isCity && !past('first'))`, held iken karakter breathe; reduced'da cheer held bitince; akış testi: son eşleşme + kutlama, 250/380 ms'de Next (play sonrası problemsIn boş, task-done duyulur).
S-2: azaltılmış harekette de sökülürken ve ana butonda moment(null); ilk açılış koruması kalsın. S-18: sökülünce sus.
S-4: SoundWelcome + E-4/S-20: effects kanalı yoksa hiç çizme + warnOnce + whenNot; "Turn sounds on": store.set, sonra player.load?.('switch-on') (en çok 1 sn beklenir) ardından moment('switch-on'); bulgu 50'yi düzelt.
S-5: CharacterStage kurulurken player.load?.(hareketin anı). S-6: AppOpening.doc'a "web'de sayfaya dokunulmadan duyulmaz". S-19: SoundSettings.doc.ts:33-34 (müzik kurulmazsa satırı hiç yok).
Ses sayfası (stüdyo ajanı): aloud geçmesin; preview Promise dönebilir.
haptics.json değişti (high-five kalktı): üç markayı yeniden derle, oynatıcı üretimi + generated.test; oynatıcı boyutu 4 KB sınırını yeniden ölç (wait/holds/onTurn eklendi).
Firefox/WebKit oynatıcı testi yalnız CI. Tarayıcı projesi: cd packages/player && npx vitest run --project chromium (koşulmadı).
Yeni testler: test/moments/touch.test.tsx (iki platform), flow-rules'ta kayıt kuralı, aloud.test, settings/timeline/music/native.test.
## Bulgu dosyası: 72'den başlayarak mimari ve ses denetiminin görünür bulguları yazılacak. mesajlar.json güncellenecek.

## Boş marka (Acme) testleri, karne bitince
- Native: AnswerGroup "dört kart ikişer durur", AnswerOption "ızgaranın gözünü doldurur" ve "aynı sıradaki çizimler", WordCard "renksiz kartta" çizilmiş kelime ister: `wordNames.length` yoksa atla.
- Web sonucu: $S/acme/web.txt

## Biten üç grubun (form-1a, veri-a, duzen-b) istekleri, 25 Aralık 17:20
YAPILDI: alan odak payı, kapalı yer tutucu, kapalı step zemini, dosya cümleleri, gizli yazılı kutunun halkası, moving [inert], ReportCard/Text açıklaması, native TypeContext, looks.ts, font harf denetimi.
KALAN: ProgressBar hideLabel'da görünmeyen tikin yeri (veri-b bitince iki platform); Surface.css zorunlu renklerde kenar (duzen-a bitince); spinner empty tonu (düşük); hikâye yardımcısı (Timestamp, Timeline, ActivityRow: apps/docs/src/when.ts); FileUpload.doc cümleleri yeni metne uyuyor mu.

## E-21 kararı (17:20): bileşen ölçüsü ham ölçeğe BAĞLANIR
Karne bitince: bileşen JSON'larındaki 300 sayı `{ref.size.N}` olur (0 → `{space.none}`); load.ts checkLayers: elle ölçü yasak, dimension için yalnız ref.size.* okunur, renk yine yalnız anlamsal. CSS/native çıktı bayt bayt aynı kalmalı (meta/figma hariç). 0003, 0015, bilesen-yazimi, kitap tokenlar, reach.test (size için "bütün kullananlar değişir") güncellenecek.
