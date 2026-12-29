# Çizimler ve fontlar

`@tofygo/art`, TofyGo'nun çizimlerini ve üç yazı yüzünü taşır. Hepsi marka kitinden gelir. Hiçbiri yeniden çizilmedi, rengi ve oranı değişmedi.

Bütün çizimler tek sayfada: [kontak sayfası](../brands/tofygo/tools/art/contact-sheet.png). Dosyalar marka klasöründedir: [`brands/tofygo`](../brands/tofygo). Her birinin kaynağı ve ölçülen farkı: [`sources.json`](../brands/tofygo/sources.json).

| Aile | Sayı | Web'de bir çizim (sıkıştırılmış) | Native'de bir çizim |
|---|---:|---:|---:|
| Şehir damgası | 8 | 0,7-7,4 KB | 21-34 KB |
| Baskı dokulu damga | 8 | 1,0-7,7 KB | 72-82 KB |
| Sahne: sekiz şehir, gece treni, dünya haritası | 10 | 20-47 KB | 65-111 KB |
| Pati penceresinin şehir kesiti | 8 | 16-19 KB | 29-36 KB |
| Kelime çizimi | 24 | 0,8-2,2 KB | 11-24 KB |
| Komşu | 8 | 3,5-5,2 KB | 24-39 KB |
| Tofy'nin pozları: pasaport, valiz, harita, bekleme, okuma, yazma, boş levha, dört şehirdeki eşyası | 11 | 3,6-5,7 KB | 35-45 KB |
| Harf logosu | 4 | 1,1 KB | 8-9 KB |
| İkonlu logo ve uygulama simgesi | 5 | 1,5-2,6 KB | 10-32 KB |

Web'de hiçbir çizim ilk yüklemeye girmez. Yalnızca adlar, metinler, dört harf logosu, pati izi ve üç ok hemen gelir. Hepsi kullanılsa bile yaklaşık 6 KB tutar.

## Kullanım

Uygulamada çoğu zaman bu paketi çağırmazsın. `Stamp`, `WordCard` ve `Logo` gibi bileşenler çizimi kendileri yükler. Yeni bir bileşen yazıyorsan yol şudur.

**Web**

```tsx
import { useEffect, useState } from 'react';
import { cities, loadStamp, svgToUrl, type CityName } from '@tofygo/art';

export function CityStamp({ city }: { city: CityName }) {
  const [url, setUrl] = useState<string>();

  useEffect(() => {
    let active = true;
    void loadStamp(city).then((svg) => {
      if (active) setUrl(svgToUrl(svg));
    });
    return () => {
      active = false;
    };
  }, [city]);

  // Yer baştan ayrılır: çizim gelince sayfa kaymaz.
  return <span style={{ display: 'block', width: 160, height: 160 }}>{url ? <img src={url} alt={cities[city].alt} width={160} height={160} /> : null}</span>;
}
```

**React Native**

```tsx
import { Image } from 'react-native';
import { cities, type CityName } from '@tofygo/art';
import { stampSources } from '@tofygo/art/native';

export function CityStamp({ city }: { city: CityName }) {
  return <Image source={stampSources[city]} style={{ width: 160, height: 160 }} accessible accessibilityLabel={cities[city].alt} />;
}
```

- **Web'de kendi yazdığın parçada çizimi `<img>` içinde göster.** SVG metnini sayfaya gömme: bir sahne 100 KB yol verisidir ve her kopyası yeniden çizilir. Kütüphanenin bileşenleri çizimi kendileri koyar.
- **Native'de boyu hep sen ver.** Görseller üç kat çözünürlüktedir; boy vermezsen damga 720 birim çıkar.
- **Native'de `load…` işlevi yoktur.** Metro kodu parçalara bölmez; bütün SVG metinleri uygulamaya girerdi.
- **Dosya gerekiyorsa** `@tofygo/art/assets/stamp/istanbul.svg` gibi bir yol da çalışır.

## Hangi bileşen neyi kullanır

| Bileşen | Web | React Native |
|---|---|---|
| Logo | `logos`, `loadLockup` | `logoSources`, `lockupSources` |
| Stamp, PassportPage, Celebration | `loadStamp`; 240 px ve üstünde `loadPrintedStamp` | `stampSources`, `printedStampSources` |
| JourneyMap | `loadScene('world-map')`, `cities[…].map` | `sceneSources['world-map']`, `cities[…].map` |
| Şehir penceresi (çizim) | `loadCityView`, `cityViewBox`, `emblemWindow` | `cityViewSources`, `cityViewBox`, `emblemWindow` |
| WordCard, FlashCard, MemoryTile, MatchPair, AnswerOption, GameCard | `loadWord`, `words` | `wordSources`, `words` |
| HiddenObject | `loadScene` | `sceneSources` |
| SceneCard | `loadScene`, `loadNeighbour` | `sceneSources`, `neighbourSources` |
| LearningImage, ProcessFrames | Uygulamanın görseli; örnek için `loadTeachingPicture` | Örnek için `teachingSources` |
| Surface | `emblemShape`, `loadPattern` | `emblemShape`, `patternSources` |
| SkillProgress, Spinner, LoadingState | `emblemShape` | `emblemShape` |

`emblemShape`, `emblemWindow` ve `cityViewBox` markanın kendisidir, `@tofygo/brand` içinden gelir.

Tofy bu pakette değildir. Hareketleri ve duran kareleri `@tofygo/motion` içindedir.

## Logo

| Zemin | Logo |
|---|---|
| Beyaz, Morning, Paper | `primary` |
| Dusk, Street Light, City Park, Reef | `mono-dark` |
| Passport | `mono-light` |
| Night Train | `on-dark` |

Bu seçimi `logoForSurface` yapar.

- **En küçük genişlik 64 px.** 24-63 px arasında uygulama simgesi, 24 px altında yalnızca pati durur.
- **Çevresi boş kalır:** dört yanda genişliğin %17'si.
- **Sayfada bir kez görünür.** Döndürülmez, fotoğrafın ve desenin üstüne konmaz.
- **Mağaza ve tarayıcı simgeleri** `assets/app-icon/` içindedir: iOS, Android, Google Play ve favicon. Bu 14 dosya hiç değiştirilmedi.

## Şehirler

| Ad | Ekranda | Saat | Zemin |
|---|---|---|---|
| `istanbul` | Istanbul · İstanbul | Sabah | Street Light |
| `london` | London · Londra | Öğle | Dusk |
| `new-york` | New York · New York | Öğleden sonra | Paper |
| `tokyo` | Tokyo · Tokyo | Akşam | Night Train |
| `lisbon` | Lisbon · Lizbon | Sabah | Street Light |
| `cairo` | Cairo · Kahire | Öğle | Dusk |
| `rio` | Rio de Janeiro · Rio de Janeiro | Öğleden sonra | Paper |
| `seoul` | Seoul · Seul | Akşam | Night Train |

İlk dördü açılışta sunulur (`firstCities`). Listede şehirler alfabetik durur, ülkeye göre ayrılmaz. Hiçbir metinde toplam şehir sayısı yazılmaz.

**Damga**

- 240 px altında `loadStamp`, 240 px ve üstünde `loadPrintedStamp` kullanılır. İkincisinde mürekkep lekesi ve titrek kenar vardır.
- Sayfada −9° ile 9° arasında eğik durur. Basılan damga silinmez.
- Koyu zeminde aynı dosya durur. Dış halka zemine karışır, krem halka çerçeve olur.

**Sahne**

- Tek başına duran sahne 240 px'ten dar olmaz. Daha küçük yerde damga konuşur.
- Dar kapta ortadaki üçte bir yeter. Kırparken `cities[…].focusX` noktasını ortada tut.
- Sağ alt köşe Tofy içindir: sahne yüksekliğinin %45'i kadar.

**Dünya haritası**

- Haritada sınır, bayrak, ülke adı ve şehir noktası çizili değildir. Yolu ve patileri arayüz çizer.
- `cities[…].map` şehrin yeridir: genişliğin ve yüksekliğin payı.
- **Dar ekranda haritaya dokunma noktası koyma.** Seul ile Tokyo arası genişliğin %4'üdür; 48 px'lik iki hedef ancak 1392 px'ten geniş haritada sığar. Telefonda durakları yol olarak sırala, haritayı süs olarak kullan.

## Pati penceresi

Dört parmakta dört şehir görünür. Soldan sağa sabah, öğle, öğleden sonra ve akşam. Bir şehir iki parmağa girmez.

```tsx
import { cityViewBox, emblemShape, emblemWindow } from '@tofygo/brand';

const segment = emblemShape.segments[0];             // reading, listening, speaking, writing
const rx = segment.rx * emblemWindow.segmentScale;   // penceredeki parmak 1,08 kat büyür
const frame = emblemWindow.frame;                    // Night Train çerçeve, parmağın dışına
const { x, y, width, height } = cityViewBox(segment); // şehir kesitinin yeri
```

- Parmak eğiktir, içindeki şehir dik durur. Bu yüzden döndürme yalnızca kesme biçimine verilir.
- Pencere 480 px'ten dar olmaz. Altında düz pati kullanılır.
- Yastık tek renktir. İçine yalnızca Tofy girer.
- Bu ölçüler kitteki onaylı pencereden alındı. Parçalardan kurulan pencere testte onunla karşılaştırılır.

Hazır görsel gerekiyorsa `loadEmblemWindow('empty' | 'tofy' | 'tofy-light-pad')` vardır.

## Dev iz

`emblemShape` tek kaynaktır: yastığın yolu ve dört parmağın ortası, yarıçapı, açısı. Parmak sırası değişmez.

- Yüzeyin kısa kenarının 1,2 katından büyüktür ve bir köşeden taşar.
- Zeminin bir ton yanındaki renktedir. Vurgu renginde olmaz.
- En az iki parmak ve yastığın yarısı görünür. 12-20° eğik durur.
- Bir yüzeyde tek iz olur. Metnin altına gelmez.

## Kelimeler ve komşular

| Harf | Kelimeler |
|---|---|
| a-b | apple, backpack, ball, bench, bicycle, boots, bottle, bread, bus |
| c-k | camera, cheese, clock, flower, hat, ice cream, key |
| l-u | lamp, letter, map, orange, suitcase, tea, ticket, umbrella |

- **Kelime çizimin içine yazılmaz.** Altında Atkinson ile durur.
- **Aynı kelime her oyunda aynı çizimdir.** Çocuk şekli bir kez öğrenir.
- **48 px altında** çizim değil ikon kullanılır.
- **Her zeminde aynı dosya çalışır.** Çevresinde krem kâğıt payı vardır.
- **Saklı nesne oyununda** kâğıt payı nesneyi ele verir. Orada sahnenin içinde çizili nesneyi arat.

Sekiz komşu, şehirlerde yaşayan insanlardır: `loadNeighbour`, `neighbourSources`. Kimse kostüm giymez, herkes bir işin ortasındadır. Dinleme sorusunda konuşan odur: `SceneCard` onu şehrin sahnesine yerleştirir. Elindeki nesne sorunun cevabı olmasın.

## Soru görselleri

Uygulamada soru görseli içerikle birlikte gelir. Paketteki dokuz görsel örnektir: beş tek kare ve dört karelik "Van Gölü nasıl oluştu?" süreci (`teachingSeries['lake-van']`).

- **Rengi sorulan nesnede kelime çizimi kullanma.** Marka çiziminde otobüs mordur. Orada doğal renkli öğretim görseli gerekir.
- Görselde Tofy bulunmaz ve yazı olmaz. Cümle görselin altında metin olarak durur.
- Bir karede en fazla bir ok olur: `arrows.straight`, `arrows.curved`, `arrows.short`.
- Sıralama sorusunda numara gösterilmez.
- Alt metin görünen şeyi söyler, cevabı söylemez.
- Native'de bu görseller ayrı kapıdadır: `@tofygo/art/native/extra`. Çağırmazsan uygulamana girmez.

## Alt metin

Damga, sahne, kelime, komşu ve soru görselinin İngilizce ve Türkçe alt metni pakettedir: `alt` ve `altTr`. Desen ve dev iz süstür, alt metin almaz. Logonun alt metni `TofyGo` olur. İngilizcesi cümle başına en çok sekiz kelimedir. Yanında aynı bilgi yazıyorsa alt metni boş bırak; ekran okuyucu iki kez okumasın.

## Koyu mod

Çizimin rengi hiçbir modda değişmez. Değişen yalnızca arkasındaki yüzeydir. Logoda koyu zeminin kendi dosyası vardır.

## Fontlar

| Yüz | Nerede | Web | Native adı |
|---|---|---:|---|
| Baloo 2, 700 | Başlık | 19,3 KB | `Baloo2-Bold` |
| Atkinson Hyperlegible Next, 400 | Gövde, soru, kelime | 11,2 KB | `AtkinsonNext-Regular` |
| Atkinson Hyperlegible Next, 700 | Buton, vurgu | 11,8 KB | `AtkinsonNext-Bold` |

**Web:** Bir kez içeri al.

```ts
import '@tofygo/art/fonts.css';
```

Üç yüz birlikte 42 KB'tır. İçinde Türkçe, İngilizce ve Batı Avrupa harfleri vardır. Lehçe ya da Çekçe bir harf görünürse o yüzün 5-7 KB'lık ek parçası kendiliğinden gelir.

Yazı yüklenene kadar ölçüsü eşitlenmiş bir yedek yazı görünür. Bu yüzden font listesinde yedeğin adı da bulunur: `"Baloo 2", "Baloo 2 Fallback"` ve `"Atkinson Hyperlegible Next", "Atkinson Hyperlegible Next Fallback"`.

**React Native:** Expo'nun `useFonts` işlevine ver.

```tsx
import { useFonts } from 'expo-font';
import { fontSources } from '@tofygo/art/native';

const [ready] = useFonts(fontSources);
```

**Fontta olmayan işaretler:** Atkinson'da ok (→ ← ↑ ↓ ↔), onay işareti (✓) ve ₺ yoktur. Ok ve onay için ikon kullan. ₺ cihazın kendi yazısıyla görünür.

## Eksik çizimler

Kitte olmayan bir şey burada uydurulmadı. Çizim gelene kadar ne yapılacağı yanında yazıyor.

| Eksik | Nerede gerekir | Şimdilik |
|---|---|---|
| Lizbon, Kahire, Rio ve Seul'de Tofy'nin elindeki nesne: tart, portakal suyu, hindistan cevizi, çorba | Bu şehirlerin ekranı, Avatar | Nesnesiz Tofy |
| Bir şehrin dört ayrı saati | Dört parmakta tek şehir göstermek | Dört parmağa dört ayrı şehir |
| Haritadaki yol | JourneyMap | Yolu bileşen çizer |
| 24 kelimenin dışındaki nesneler | Kelime oyunları | Uygulamanın kendi görseli: `source` |
| Koyu zemin için ayrı damga | Stamp | Aynı dosya; krem halka çerçeve olur |
| Tofy'nin üzgün, kızgın ya da korkmuş yüzü | Hiçbir yerde | Bilerek yok. Çocuk Tofy'nin yüzünde kendi hatasını görmemeli |

**Kitte var, pakette yok:** Tofy'nin dokuz yüz ifadesi. Yüzü zaten hareketleri taşır; tek başına kafa bir ekranda kullanılmıyor.

## Ne kadar küçültüldü

Kitteki sahneler 1,1-1,7 MB'tır. Pakette en büyüğü 112 KB, sıkıştırılmış hâli 47 KB.

Küçültme, gözün göremeyeceği ayrıntıyı atar: düz çizgide fazla nokta, ondalık basamak. Sonra her çizim tarayıcıda özgünüyle yan yana ölçülür.

| Ölçü | Ne demek | En kötü sonuç |
|---|---|---|
| Kayan piksel | Rengi bir piksel çevrede bulunamayan nokta | %0,05 (şehir kesiti); sahnede %0,005 |
| Ortalama fark | Kanal başına, 255 üzerinden | 1,3 (şehir kesiti); sahnede 0,4 |

Sınırlar [`limits.ts`](../brands/tofygo/tools/art/limits.ts) içindedir. Aşan çizim testte durur.

## Yeni çizim eklemek

1. Dosya önce marka kitine girer. Klasöre elle çizim konmaz.
2. [`kit.ts`](../brands/tofygo/tools/art/kit.ts) listesine kaynağını yaz.
3. Adını ve metnini `brands/tofygo/pictures/pictures.json` içine ekle; Tofy'nin pozuysa `character/character.json` içine.
4. Üret, bak, denetle:

```bash
pnpm --filter @brand/tofygo-tools generate:art && pnpm marka
```

```bash
pnpm --filter @brand/tofygo-tools sheet
```

```bash
pnpm --filter @ds/art test && pnpm --filter @brand/tofygo-tools test
```

Üretim marka deposunu bu deponun yanında arar: `../tofygo-branding-website`. Başka yerdeyse `TOFYGO_BRAND` ile göster. Marka deposu yoksa kaynakla karşılaştıran testler atlanır, kalanlar çalışır.

`packages/art/generated` üretilir; elle değiştirme. Başka markanın çizimi eksikse `pnpm marka:ciz <marka>` yalın bir örneğini çizer.

## Lisans

İki yazı yüzü de SIL Open Font License 1.1 ile gelir. Çizimlerin koşulu ve tam metinler: [`LICENSE-THIRD-PARTY.md`](../brands/tofygo/LICENSE-THIRD-PARTY.md).
