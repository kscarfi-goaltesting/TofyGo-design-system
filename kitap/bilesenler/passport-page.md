---
description: "Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri."
icon: passport
tone: finale
keywords:
  - "PassportPage"
  - "pasaport sayfası damgalar"
  - "collection rewards stamps cities"
  - "Yolculuk"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# PassportPage

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yolculuk](grup-yolculuk.md) | React ve React Native | Çocuk | [Storybook'ta 6 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/passport-page--belge) |

## Ne zaman kullanılır

- Çocuğun pasaport ekranında.
- Çocuğun bastığı izler yeniden gösterilirken.
- Raporda bitirilen şehirler gösterilirken.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=passport-page--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=passport-page--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Yeni kazanılan damgayı çocuk basacaksa: [StampPress](stamp-press.md)
- Tek bir damga gösterilecekse: [Stamp](stamp.md)
- Şehirler arası yol gösterilecekse: [JourneyMap](journey-map.md)
- Gelinen günler gösterilecekse: [VisitedDays](visited-days.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/passport-page/page-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/passport-page/page-yap.png" alt="Doğru: Damgalar tek bir kâğıt sayfaya basılı."></picture></figure>

{% hint style="success" %}
**Doğru.** Damgalar tek bir kâğıt sayfaya basılı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/passport-page/page-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/passport-page/page-yapma.png" alt="Yanlış: Her damga kendi kartının içinde."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Her damga kendi kartının içinde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kutular pasaportu bir ürün listesine çevirir. Çocuk bir sayfa doldurduğunu görmeli.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/passport-page/next-few-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/passport-page/next-few-yap.png" alt="Doğru: Bir iki boş yer bekler."></picture></figure>

{% hint style="success" %}
**Doğru.** Bir iki boş yer bekler.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/passport-page/next-few-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/passport-page/next-few-yapma.png" alt="Yanlış: Sayfada bir damga ve beş boş yer var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sayfada bir damga ve beş boş yer var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Boş yer bir davettir. Çoğu boş sayfa çocuğa gelmediği yolu gösterir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/passport-page/one-press-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/passport-page/one-press-yap.png" alt="Doğru: Yalnızca yeni damga basılır."></picture></figure>

{% hint style="success" %}
**Doğru.** Yalnızca yeni damga basılır.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/passport-page/one-press-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/passport-page/one-press-yapma.png" alt="Yanlış: Sayfa her açılınca bütün damgalar yeniden basılıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sayfa her açılınca bütün damgalar yeniden basılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Damga bir kez kazanılır. Her açılışta oynayan hareket kazanmanın değerini düşürür.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/passport-page/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/passport-page/parcalar.png" alt="PassportPage bileşeninin numaralı parçaları: 1 Başlık, 2 Damga, 3 Ad ve tarih, 4 Yeni damga, 5 Boş yer"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Başlık.** Sayfanın adı ve damga sayısı.
2. **Damga.** Bitirilen şehir. Elle basılmış gibi eğik ve biraz kaymış durur.
3. **Ad ve tarih.** Şehrin adı kalın, altında damganın günü.
4. **Yeni damga.** Az önce kazanılan damganın çevresinde ıslak mürekkep kalır.
5. **Boş yer.** Sıradaki şehrin yeri. Altında şehrin adı yazar.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Sütun | Köşe | Ara | Varsayılan |
| --- | --- | --- | --- | --- |
| **md** | 128 px | 16 px | 16 px |  |
| **lg** | 160 px | 16 px | 24 px | Çocuk |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Telefonda iki damga yan yana durur ve yerinin onda dokuzunu doldurur. Dört damga ilk ekrana sığar. Tablette dört damgaya kadar sayfa yine ikişer dizilir, damgalar 240 px’e büyür. İkişer sayfada damgalar daha az kayar, satırların arası açılmaz. |
| **Geniş sayfa** | Damga da büyür: 600 px’te en çok 160, 840 px’te en çok 240 px. En büyük boyda baskının dokusu görünür. |
| **Kâğıt ekranın içinde** | Sayfa kart gibi durmaz. Zemini, köşesi ve iç boşluğu kalkar, yazılar ekranın başlığıyla hizalanır. |
| **Yeni damga** | `newStamp` verildikçe mürekkep halkası kalır. Çocuk sayfayı gördükten sonra verilmez. |
| **Damganın yeri** | Sırasından gelir ve hep aynıdır. Yeni şehir eklenince eskiler yerinde kalır. |
| **Çocuğun izi** | `mark` verilen damga çocuğun bastığı yerde, açıda ve mürekkeple durur. O zaman sayfa her ekranda iki sütundur, iz her boyda aynı yere düşer. İzi olmayan damgalar kalan yerlere sırayla gelir. |
| **Sayfanın işi** | `children` damgaların altına sayfanın tek işini koyar: sıradaki şehre giden buton. Tofy yanında durur, büyük yazıda butonun üstüne çıkar. Karakteri olmayan markada buton satırı doldurur. |
| **Ekran değişirken** | Gelen sayfanın Tofy'si geçiş bitince belirir, giden sayfanınki hemen çekilir. Ekranda hep tek Tofy vardır, buton yerinden oynamaz. |
| **Yatay ekran** | İşi olan sayfada buton ve Tofy damgaların yanına geçer. Yatay telefonda iki sıra damga ilk ekrana sığar. |
| **Dokunma** | `onPressStamp` verilirse basılan damgalar buton olur. Boş yer buton olmaz. |
| **Boş hâl** | Damga yoksa sayı yerine “No stamps yet. Where first?” yazar. |
| **Uzun metin** | Sayfanın adı alt satıra iner, damgalar aşağı kayar. Şehrin adı damgadan genişse biraz küçülür, kelime bölünmez. |
| **Hata hâli** | Yoktur: kazanılan damga geri alınmaz. Kayıt gelemezse sayfanın yerine `OfflineState` konur, bağlantı varsa `reason="not-loaded"` ile. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Şehir bitince** | Damga yukarıdan iner ve basar. Sesi ve titreşimi o anda gelir. | `motion.stamp-press` |
| **Bastığı anda** | Sayfa damgayla birlikte 2 px iner ve geri gelir. Mürekkep halkası açılır, izi çevresinde kalır. | `motion.stamp-ring` `offset.press` |
| **Ekrana dokununca** | Damga hemen basılmış hâline geçer. |  |

{% tabs %}

{% tab title="React" %}

{% code title="Damganın basması" %}
```css
.stamp {
  display: grid;
  place-items: center;
}

.stamp > * {
  grid-area: 1 / 1;
}

.stamp__art {
  inline-size: 8rem; /* token-dışı: örneğin ölçüsü */
  rotate: calc(var(--tg-tilt-stamp) * 1deg);

  /* Yukarıda bekler, hızlı basar. Bekleme token'ın içindedir. */
  animation:
    stamp-press var(--tg-motion-stamp-press) both,
    stamp-fade var(--tg-motion-fade) both;
}

.stamp__ring {
  inline-size: 8rem; /* token-dışı: örneğin ölçüsü */
  aspect-ratio: 1;
  border: var(--tg-line-width-focus) solid var(--tg-tone-record-emblem);
  border-radius: 50%;

  /* Bastıktan sonra mürekkep halkası açılır ve söner: iz bırakır. */
  animation: stamp-ring var(--tg-motion-stamp-ring) both;
}

@keyframes stamp-press {
  from {
    transform: scale(var(--tg-scale-stamp));
  }
}

@keyframes stamp-fade {
  from {
    opacity: 0;
  }
}

@keyframes stamp-ring {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }

  20% {
    opacity: 1;
  }

  100% {
    opacity: 0;
    transform: scale(var(--tg-scale-stamp));
  }
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Damganın basması" %}
```tsx
import { Image, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { stampSources } from '@tofygo/art/native';
import { animate, fade, useTokens, type Keyframes } from '@tofygo/react-native';

export default function StampLands() {
  const t = useTokens();
  // Yukarıda bekler, hızlı basar. Bekleme token'ın içindedir.
  const press: Keyframes = {
    from: { transform: [{ rotate: `${t.tilt.stamp}deg` }, { scale: t.scale.stamp }] },
    to: { transform: [{ rotate: `${t.tilt.stamp}deg` }, { scale: 1 }] },
  };
  // Bastıktan sonra mürekkep halkası açılır ve söner: iz bırakır.
  const ring: Keyframes = {
    '0%': { opacity: 0, transform: [{ scale: 0.8 }] },
    '20%': { opacity: 1, transform: [{ scale: 0.9 }] },
    '100%': { opacity: 0, transform: [{ scale: t.scale.stamp }] },
  };

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        style={[
          // token-dışı: örnek damganın ölçüsü
          { position: 'absolute', width: 128, height: 128, borderRadius: t.radius.full, borderWidth: t.lineWidth.focus, borderColor: t.tone.record.emblem },
          animate([ring, t.motion.stampRing]),
        ]}
      />
      <Animated.View style={animate([press, t.motion.stampPress], [fade, t.motion.fade])}>
        {/* token-dışı: örnek damganın ölçüsü */}
        <Image source={stampSources.istanbul} accessibilityLabel="Istanbul stamp" style={{ width: 128, height: 128 }} />
      </Animated.View>
    </View>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Başlık sayfanın adıdır, en çok üç kelime.
- Damganın altında şehrin adı, onun altında kısa bir tarih durur.
- Boş yerin altında yalnızca şehrin adı yazar.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *My passport* | *Your achievements so far* |
| Yetişkin | *Cities finished in May* | *Completion status* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> My passport, region
>
> 3 stamps
>
> London stamp, image
>
> A space for the Tokyo stamp, image

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Dokunulabilen bir sonraki damgaya geçer. |
| <kbd>Enter ya da Boşluk</kbd> | Damgayı açar. |

- Damgalar bir liste olarak okunur, dağınık durmaları okuma sırasını değiştirmez.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="PassportPageExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, PassportPage, Stack } from '@tofygo/react';

export default function Example() {
  const [done, setDone] = useState(false);
  return (
    <Stack gap="lg" align="stretch">
      <PassportPage
        title="My passport"
        stamps={[
          { city: 'istanbul', stamped: true, note: '24 May' },
          { city: 'london', stamped: done, note: '2 June' },
          { city: 'tokyo', stamped: false },
        ]}
        newStamp={done ? 'london' : undefined}
      />
      <Button onPress={() => setDone(true)}>Finish London</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="PassportPageExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, PassportPage, Stack } from '@tofygo/react-native';

export default function Example() {
  const [done, setDone] = useState(false);
  return (
    <Stack gap="lg" align="stretch">
      <PassportPage
        title="My passport"
        stamps={[
          { city: 'istanbul', stamped: true, note: '24 May' },
          { city: 'london', stamped: done, note: '2 June' },
          { city: 'tokyo', stamped: false },
        ]}
        newStamp={done ? 'london' : undefined}
      />
      <Button onPress={() => setDone(true)}>Finish London</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `title` (zorunlu) | `string` |  | Sayfanın adı, çoğunlukla ülke. |
| `stamps` (zorunlu) | `readonly PassportStamp[]` |  | Damgalar ve boş yerler. İçlerinden birinde `mark` varsa sayfa elle basılmış durur: damgalar her ekran boyunda ikişerdir. |
| `newStamp` | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo'` |  | Az önce kazanılan damga. Gözün önünde kendiliğinden basılır. Çocuk basacaksa `StampPress` kullanılır. |
| `onPressStamp` | `(city: CityName) => void` |  | Damgaya dokununca. |
| `children` | `ReactNode` |  | Sayfanın altındaki tek iş: sıradaki şehre giden buton. Markanın karakteri yanında durur, geniş ekranda ikisi sayfanın yanına geçer. |
| `size` | `'md' \| 'lg'` | `'lg'` | Boy. `lg` varsayılandır; `md` damgaların sık durduğu sayfadır, örneğin raporda. |

### PassportStamp

Pasaport sayfasında bir yer: basılmış damga ya da sıradaki şehrin boş yeri.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `city` (zorunlu) | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo'` |  |  |
| `stamped` (zorunlu) | `boolean` |  |  |
| `note` | `string` |  | Damganın basıldığı gün. Boş yerde yazmaz. |
| `mark` | `StampMark` |  | Çocuğun kendi eliyle bastığı iz: `StampPress` verir. Verilmezse damga listedeki sırasına düşer. |

### StampMark

Çocuğun elinden çıkan iz: dört sayı. Uygulama saklar, her ekran boyunda aynı yere düşer.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `x` (zorunlu) | `number` |  | Sayfadaki yeri, soldan sağa: 0 ile 1 arası. |
| `y` (zorunlu) | `number` |  | Sayfadaki yeri, yukarıdan aşağı: 0 ile 1 arası. |
| `turn` (zorunlu) | `number` |  | Açısı, derece: -9 ile 9 arası. |
| `ink` (zorunlu) | `number` |  | Mürekkebi: kısa basışta 0'a yakındır ve kâğıdın dokusu görünür, uzun basışta 1'dir ve iz dolar. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>PassportPage okur: 43 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `character-stage.size.md` | 200 px | `ref.size.200` |
| `passport-page.character.tallest.medium` | 0.225 |  |
| `passport-page.character.tallest.narrow` | 0.18 |  |
| `passport-page.character.tallest.wide` | 0.367 |  |
| `passport-page.column.md` | 128 px | `ref.size.128` |
| `passport-page.column.lg` | 160 px | `ref.size.160` |
| `passport-page.column.xl` | 200 px | `ref.size.200` |
| `passport-page.drop.narrow` | 0.5 |  |
| `passport-page.drop.wide` | 1 |  |
| `passport-page.fill` | 0.9 |  |
| `passport-page.gap.md` | 16 px | `space.sm` |
| `passport-page.gap.lg` | 24 px | `space.md` |
| `passport-page.gap.xl` | 40 px | `ref.size.40` |
| `passport-page.head-gap` | 8 px | `space.xs` |
| `passport-page.max-width` | 1280 px | `size.content.wide` |
| `passport-page.name.md` | Atkinson Hyperlegible Next 700, 15/1.4 | `type.helper-strong` |
| `passport-page.name.lg` | Atkinson Hyperlegible Next 700, 18/1.5 | `type.body-strong` |
| `passport-page.name.xl` | çocuk Atkinson Hyperlegible Next 700, 20/1.3, yetişkin Atkinson Hyperlegible Next 700, 18/1.3 | `type.question` |
| `passport-page.new` | `#ffd966` | `fill.accent.default` |
| `passport-page.new-ring` | 40 |  |
| `passport-page.new-ring-thin` | 16 |  |
| `passport-page.note.md` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `passport-page.note.lg` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `passport-page.note.xl` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |
| `passport-page.paired.fill` | 0.84 |  |
| `passport-page.paired.tallest.narrow` | 0.14 |  |
| `passport-page.paired.tallest.short` | 0.2 |  |
| `passport-page.paired.tallest.wide` | 0.27 |  |
| `passport-page.pressed` | açık `#ffe7bf`, koyu `#241640` | `tone.record.emblem` |
| `passport-page.radius` | 16 px | `radius.inner` |
| `passport-page.row-gap` | 24 px | `space.md` |
| `passport-page.text-gap.md` | 8 px | `space.xs` |
| `passport-page.text-gap.lg` | 12 px | `inner.md` |
| `passport-page.text-gap.xl` | 16 px | `space.sm` |
| `passport-page.work.beside` | 0.6 |  |
| `passport-page.work.text-width` | 160 px | `ref.size.160` |
| `passport-page.work.width` | 360 px | `ref.size.360` |
| `stamp.line.md` | 2 px | `line-width.control` |
| `stamp.line.lg` | 3 px | `line-width.selected` |
| `stamp.line.xl` | 3 px | `line-width.selected` |
| `stamp.size.md` | 96 px | `ref.size.96` |
| `stamp.size.lg` | 160 px | `ref.size.160` |
| `stamp.size.xl` | 240 px | `ref.size.240` |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.fade` `motion.stamp-ring` `offset.press` `opacity.waiting` `space.xs` `space.sm` `space.md` `space.lg` `text.default` `text.soft` `tilt.stamp`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>StampPress</strong></td><td>Kazanılan damgayı çocuğun kendi eliyle bastığı pasaport sayfası.</td><td><a href="stamp-press.md">stamp-press.md</a></td><td></td></tr><tr><td><strong>Stamp</strong></td><td>Biten bir şehrin damgası ve henüz basılmamış damganın yeri.</td><td><a href="stamp.md">stamp.md</a></td><td></td></tr><tr><td><strong>JourneyMap</strong></td><td>Şehirler arası yol: gezilen şehirler, çocuğun bulunduğu yer ve sıradaki durak.</td><td><a href="journey-map.md">journey-map.md</a></td><td></td></tr><tr><td><strong>VisitedDays</strong></td><td>Bu haftanın yedi gününü damgalarla, bugüne kadarki toplam günü yazıyla gösterir.</td><td><a href="visited-days.md">visited-days.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td></td></tr></tbody></table>
