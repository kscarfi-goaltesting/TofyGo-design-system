# 0015. Marka tek klasördür, bileşen onu bilmez

**Durum:** Onaylandı. İstek `docs/SON-TUR.md` §3, seçimler bana bırakıldı · 25 Aralık 2026

**Yerine geçtiği satırlar:** 0003'ün token adları ve `tg` öneki, 0010'un "kod içindeki ad `@tofygo/...`" satırı. Yayımlanan paketin adı değişmedi: `@tofygo/react`.

## Sorun

Sistem TofyGo için yazılmıştı ve TofyGo'yu her yerde taşıyordu: token adlarında (`tone.passport`), prop değerlerinde (`ink="city-park"`), bileşen adlarında (`TofyStage`), çizimlerin içindeki renklerde. İkinci bir ürün çıkarmak, bileşen kodunu kopyalayıp değiştirmek demekti.

## Karar

1. **Marka tek klasördür:** `brands/tofygo/`. Ham renkler, köşeler, eğriler, fontlar, logo, amblem, karakter, çizimler, sesler, kendine özgü ikonlar, kendi cümleleri ve dil kuralları oradadır.
2. **`packages/` markasızdır.** İçinde TofyGo'nun adı, rengi ya da çizimi geçmez; yorumlarda da geçmez. Paketler `@ds/…`, sınıflar `ds-`, değişkenler `--ds-` adını taşır.
3. **Marka derlemede seçilir.** `BRAND=acme pnpm storybook` aynı kodu o markanın dosyalarıyla açar. Kullanılmayan marka pakete girmez.
4. **Ad, paketlemede verilir.** `pnpm pack:brand acme` metindeki `@ds/react` ve `--ds-…` adlarını `@acme/react` ve `--ac-…` yapar. Uygulamayı yazan kişi yalnızca kendi markasının adını görür.
5. **Karakter ve amblem çıkarılabilir.** Karakteri olmayan markada `CharacterStage` hiçbir şey çizmez, kabı da yer ayırmaz. Amblemi olmayan markada yükleme işareti dört yalın karedir.

## Katmanlar

İçe aktarma yalnızca aşağı doğru gider. Tersini `packages/brand/test/layers.test.ts` düşürür.

| Katman | Örnek | Markayı bilir mi |
|---|---|---|
| Ekran örneği | Soru, rapor, panel (`apps/docs/src/screens`) | Evet |
| Ürün bileşeni | `CharacterStage`, `PassportPage`, `Stamp`, `CityWindow` | Yuvasını bilir, çizimi markadan ister |
| Birleşik bileşen | `Dialog`, `DatePicker`, `Table` | Hayır |
| Temel bileşen | `Button`, `TextField`, `Badge` | Hayır |
| Temel parça | `internal/press`, `internal/field` | Hayır |
| Bileşen token'ı | `button.primary.fill` | Hayır |
| Anlamsal token | `fill.primary.default` | Hayır, ad iş söyler |
| Marka | `ref.brand.500`, `emblem.json`, `sounds.json` | Kendisi |

Paketlerin sırası da sabittir: `brand`, `tokens`, `icons` → `art`, `motion` → `core` → `react`, `react-native`.

## Markanın verdiği, sistemin sabit tuttuğu

| Marka verir | Sistem tutar | Neden |
|---|---|---|
| Ham renkler (`brand`, `soft`, `ink`, `accent`, `green`, `red` …) | Hangi rengin hangi işe gittiği | Rol değişirse iki markanın bileşeni ayrı davranır |
| Yazı ailesi ve iki ağırlığı | Yazı boyları, satır aralıkları | Boylar 15 px alt sınırına ve %200 yazıya göre denendi |
| Köşe ölçeği, kontrol ve kart köşesi | Boşluk ve kontrol yükseklikleri | 48 px dokunma alanı markayla değişmez |
| Dört hareket eğrisi | Süreler | Çocuğun beklediği süre markayla değişmez |
| Karakter, amblem, sesler, çizimler | Onların adları ve yeri | Bileşen dosyayı değil, anı ister |

## Eksik değer derlemeyi durdurur

`pnpm marka acme` klasörü okur. Eksik ya da kontrastı yetmeyen değerde durur, neyin eksik olduğunu ve onu kimin okuduğunu sırayla yazar. `pnpm marka:yeni acme` boş klasörü bu listeyle açar.

## Vazgeçtiklerim

| Seçenek | Neden olmadı |
|---|---|
| Markayı çalışırken değiştirmek (`data-brand`) | Bütün markaların rengi, fontu ve sesi her uygulamaya inerdi. İstek "kullanılmayan marka pakete girmez" diyor |
| Bileşene marka prop'u vermek | Her bileşen markayı bilirdi |
| Paket adlarını `@tofygo/…` bırakmak | İkinci markanın kodunda birincinin adı kalırdı |

## Kanıt

- İki deneme markası: `brands/kerte` (keskin köşeli, tek fontlu, karaktersiz, sessiz) ve `brands/pirpir` (hap köşeli, iki fontlu, kendi karakteri ve amblemi olan). İkisi de uydurmadır.
- `packages/brand/test/neutral.test.ts`: `packages/` içinde marka adı arar.
- `packages/brand/test/leak.test.ts`: deneme markasının paketinde TofyGo'nun adını, rengini, çizimini ve sesini arar.
- Dönüşümden önceki ve sonraki 1008 görüntü karşılaştırıldı. TofyGo'nun görünüşü değişmedi; fark yalnızca hikâyelerin yazdığı ton adlarındadır.
