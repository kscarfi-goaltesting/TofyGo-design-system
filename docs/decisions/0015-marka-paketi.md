# 0015. Marka tek klasördür, bileşen onu bilmez

**Durum:** Onaylandı. İstek `docs/SON-TUR.md` §3, seçimler bana bırakıldı · 25 Aralık 2026

**Yerine geçtiği satırlar:** 0003'ün token adları ve `tg` öneki, 0010'un "kod içindeki ad `@tofygo/...`" satırı. Yayımlanan paketin adı değişmedi: `@tofygo/react`.

## Sorun

Sistem TofyGo için yazılmıştı ve TofyGo'yu her yerde taşıyordu: token adlarında (`tone.passport`), prop değerlerinde (`ink="city-park"`), bileşen adlarında (`TofyStage`), çizimlerin içindeki renklerde. İkinci bir ürün çıkarmak, bileşen kodunu kopyalayıp değiştirmek demekti.

## Karar

1. **Marka tek klasördür:** `brands/tofygo/`. Ham renkler, köşeler, eğriler, fontlar, logo, amblem, karakter, çizimler, sesler, kendine özgü ikonlar, kendi cümleleri ve dil kuralları oradadır.
2. **`packages/` markasızdır.** İçinde TofyGo'nun adı, rengi ya da çizimi geçmez; yorumlarda da geçmez. Paketler `@ds/…`, sınıflar `ds-`, değişkenler `--ds-` adını taşır.
3. **Marka derlemede seçilir.** `BRAND=acme pnpm storybook` aynı kodu o markanın dosyalarıyla açar. Kullanılmayan marka pakete girmez.
4. **Ad, paketlemede verilir.** `pnpm marka:paket acme` metindeki `@ds/react` ve `--ds-…` adlarını `@acme/react` ve `--ac-…` yapar. Uygulamayı yazan kişi yalnızca kendi markasının adını görür.
5. **Karakter ve amblem çıkarılabilir.** Karakteri olmayan markada `CharacterStage` hiçbir şey çizmez, kabı da yer ayırmaz. Amblemi olmayan markada yükleme işareti dört yalın karedir.

## Katmanlar

İçe aktarma yalnızca aşağı doğru gider. Tersini `packages/brand/test/layers.test.ts` düşürür.

| Katman | Örnek | Markayı bilir mi |
|---|---|---|
| Ekran örneği | Soru, rapor, panel (`apps/docs/src/screens`) | Evet |
| Ürün bileşeni | `CharacterStage`, `PassportPage`, `Stamp`, `CityWindow` | Yuvasını bilir, çizimi markadan ister |
| Birleşik bileşen | `Dialog`, `DatePicker`, `Table` | Hayır |
| Temel bileşen | `Button`, `TextField`, `Badge` | Hayır |
| Ortak parça | `internal/press`, `internal/field` | Hayır |
| Bileşen token'ı | `button.primary.fill` | Hayır |
| Anlamsal token | `fill.primary.default` | Hayır, ad iş söyler |
| Marka | `ref.brand.500`, `emblem.json`, `sounds.json` | Kendisi |

Ortak parça ikon, yazı ya da buton isterse temel bileşeni kullanır: `internal/field` içinde `Icon` durur. İki parça daha üstünü kullanır ve denetimde adıyla yazılıdır: `navigation` (`Tooltip`) ile `word-audio` (`AudioButton`). Onları yalnızca o katmanın bileşenleri okur.

Token'da da bağ aşağı gider: bileşen anlamsalı, anlamsal hamı okur, ham kimseyi okumaz. Ters bağda derleme durur.

Paketlerin sırası da sabittir: `brand`, `tokens`, `icons` → `art`, `motion` → `core` → `react`, `react-native`.

## Markanın verdiği, sistemin sabit tuttuğu

| Marka verir | Sistem tutar | Neden |
|---|---|---|
| Ham renkler (`brand`, `soft`, `ink`, `accent`, `green`, `red` …) | Hangi rengin hangi işe gittiği | Rol değişirse iki markanın bileşeni ayrı davranır |
| Yazı ailesi ve iki ağırlığı | Yazı boyları, satır aralıkları | Boylar 15 px alt sınırına ve %200 yazıya göre denendi |
| Köşe ölçeği, kontrol ve kart köşesi | Boşluk ve kontrol yükseklikleri | 48 px dokunma alanı markayla değişmez |
| Dört hareket eğrisi | Süreler | Çocuğun beklediği süre markayla değişmez |
| Karakter, amblem, sesler, çizimler | Onların adları ve yeri: on altı hareket, dört yer (`welcome`, `loading`, `empty`, `offline`) | Bileşen dosyayı değil, anı ister. Marka bunlara kendi pozlarını ekler |

## Eksik değer derlemeyi durdurur

`pnpm marka acme` klasörü okur. Eksik ya da kontrastı yetmeyen değerde durur, neyin eksik olduğunu ve onu kimin okuduğunu sırayla yazar. `pnpm marka:yeni acme` boş klasörü bu listeyle açar.

## Marka tek renk verir

Ham katmanda kırktan çok renk var. Onları tek tek istemek, yeni markayı günlerce süren bir işe çevirirdi. `pnpm marka:renk acme brand=#0b7a5b` ana renkten kalan 44'ünü çıkarır: her ailenin açıklık merdiveni sabittir, tonu ve doygunluğu tohumdan gelir.

Sonra bütün çiftler dört modda ölçülür. Geçmeyen çiftte basamak, geçene kadar oynar; zemin ve beyaz yerinde durur. Oynayan rengi komut söyler, sessizce değişmez. 840 tohum renkle denendi, hepsi geçti. Marka isterse vurgu, doğru, danger ve kayıt renklerini de kendisi verir.

## Derlemenin ölçtüğü

Marka yalnızca dosya bırakmaz, dosyaların birlikte çalışması da ölçülür. Şunlardan biri tutmazsa derleme durur ve ölçüyü yazar.

| Ne | Sınır | Neden |
|---|---|---|
| Kontrast | Bütün çiftler, dört modda | Marka değişince okunurluk değişmez |
| Üst üste gelen iki zemin | Göze ayrı görünecek kadar fark | Basılı satır, pencere ve kart aynı renge düşmez |
| Sesin vuruşu ile görüntünün vuruşu | En çok 25 ms | Damga inerken sesi de iner |
| Karakterin kapladığı yer | Hareketin her karesi ölçülür | Karakter hiçbir ekranda kesilmez |

## Vazgeçtiklerim

| Seçenek | Neden olmadı |
|---|---|
| Markayı çalışırken değiştirmek (`data-brand`) | Bütün markaların rengi, fontu ve sesi her uygulamaya inerdi. İstek "kullanılmayan marka pakete girmez" diyor |
| Bileşene marka prop'u vermek | Her bileşen markayı bilirdi |
| Markadan 45 rengi tek tek istemek | Kontrastı elle tutturmak günler alırdı. Tek renk yeter, isteyen her basamağı yine kendisi yazar |
| Paket adlarını `@tofygo/…` bırakmak | İkinci markanın kodunda birincinin adı kalırdı |

## Kanıt

- İki deneme markası: `brands/kerte` (keskin köşeli, tek fontlu, karaktersiz, sessiz) ve `brands/pirpir` (hap köşeli, iki fontlu, kendi karakteri ve amblemi olan). İkisi de uydurmadır.
- `packages/brand/test/neutral.test.ts`: `packages/` içinde marka adı arar.
- `packages/brand/test/leak.test.ts`: her markanın çıktısında öbürlerinin adını, rengini, çizimini ve sesini arar.
- `node scripts/install-test.ts --brand pirpir`: paketleri markanın adıyla boş projeye kurar, aynı aramayı kurulan dosyalarda yapar. İki deneme markası da web'de, Expo'da ve düz React Native'de kuruldu; bütün örnekler o markanın adıyla derlendi, soru ekranı oynandı.
- Web ve native bileşen testlerinin tamamı üç markayla da koşar: `BRAND=kerte pnpm test`. GitHub'da her gönderimde aynı şey olur.
- Dönüşümden önceki ve sonraki 1008 görüntü karşılaştırıldı. TofyGo'nun görünüşü değişmedi; fark yalnızca hikâyelerin yazdığı ton adlarındadır.
