---
description: "Aynı türden birkaç kartı yana dizer; parmakla ya da butonla tek tek gezilir."
icon: table
tone: notice
keywords:
  - "Carousel"
  - "kaydırmalı kartlar yana kaydırma slayt"
  - "slider swipe gallery cards"
  - "Veri ve içerik"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Carousel

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 4 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/carousel--belge) |

## Ne zaman kullanılır

- Aynı türden kartların bakılması isteğe bağlıdır: şehirler, evde yapılabilecekler.
- Kart, dar ekranda yan yana sığmayacak kadar büyüktür.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=carousel--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=carousel--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Kartların hepsi görülmek zorundaysa: [Grid](grid.md)
- Yetişkin uzun bir listede gezecekse: [Pagination](pagination.md)
- Ders içindeki sorular arasında: [LessonProgress](lesson-progress.md)
- Şehirler sırayla açılacaksa: [JourneyMap](journey-map.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/carousel/no-hidden-task-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/carousel/no-hidden-task-yap.png" alt="Doğru: Günün işi kaydırmanın dışında, altta."></picture></figure>

{% hint style="success" %}
**Doğru.** Günün işi kaydırmanın dışında, altta.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/carousel/no-hidden-task-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/carousel/no-hidden-task-yapma.png" alt="Yanlış: Dersi başlatan buton ikinci kartta saklı."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Dersi başlatan buton ikinci kartta saklı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk kaydırmadığı kartı hiç görmeyebilir. Ana iş hep görünür yerde durur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/carousel/same-kind-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/carousel/same-kind-yap.png" alt="Doğru: Bütün kartlar şehir."></picture></figure>

{% hint style="success" %}
**Doğru.** Bütün kartlar şehir.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/carousel/same-kind-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/carousel/same-kind-yapma.png" alt="Yanlış: Şehir, ayar ve kelime yan yana."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Şehir, ayar ve kelime yan yana.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Aynı türden kartlarda sıradakinin ne olacağı bilinir, gezmek bir iş olmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/carousel/few-in-grid-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/carousel/few-in-grid-yap.png" alt="Doğru: İki kart birlikte görünüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** İki kart birlikte görünüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/carousel/few-in-grid-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/carousel/few-in-grid-yapma.png" alt="Yanlış: İki kart için kaydırma kurulmuş."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İki kart için kaydırma kurulmuş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İki kart ekrana zaten sığar. Biri saklanınca seçenek yarıya iner.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/carousel/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/carousel/parcalar.png" alt="Carousel bileşeninin numaralı parçaları: 1 Öndeki kart, 2 Sıradakinin ucu, 3 Önceki ve sonraki, 4 Noktalar"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Öndeki kart.** Dokunulan ve okunan kart. Geniş kapta birden çoktur.
2. **Sıradakinin ucu.** Devamı olduğunu gösterir. Dokunulmaz, okunmaz.
3. **Önceki ve sonraki.** Kaydıramayan herkes bunlarla gezer.
4. **Noktalar.** Kaç durak olduğu ve nerede durulduğu. Buton değildir.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **İlerleme** | Kendiliğinden ilerlemez. Son kartta durur, başa sarmaz. |
| **Dar kap** | Bir kart ve sıradakinin 40 px’lik ucu görünür. Ekranı boydan boya dolduran sıra kenar boşluğunda değil ekranın kenarında kesilir. |
| **Geniş kap** | Kart en çok 320 px olur, sığdığı kadarı yan yana durur. Kesilen kartın en az yarısı görünür. Hepsi 240 px’le sığıyorsa hepsi açılır, butonlar kalkar. |
| **Çok kart** | Sekizden çok durakta noktalar yerine "3 / 12" yazar. |
| **Değer** | `onChange` kart durunca bir kez gelir, geçerken önünden geçilenler söylenmez. |
| **Ses** | Butonlar dokunma sesi verir, kaydırma sessizdir. |
| **Uzun metin** | Kart içindeki yazıyla uzar. Yazısı kısa olan da en uzununun boyunu alır, sıranın altı düz durur. |
| **Boş hâl** | Yoktur: gösterilecek kart yoksa sıra konmaz. Tek kartta butonlar görünmez. |
| **Hata hâli** | Kendi hata hâli yoktur. Gelemeyen görsel yerine kartın içindeki `Image` alt metni yazar. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Parmak kaydırırken** | Kart parmağı izler, bırakınca en yakın durağa oturur. | `motion.open` |
| **Durak değişince** | Bulunulan nokta genişler, öbürleri iki yana açılıp yer verir. Aralık hep aynıdır. | `motion.open` `motion.fade` |
| **Azaltılmış harekette** | Buton kartı kaydırmadan yerine koyar. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="carousel.css" %}
```css
/* Parmak kaydırırken */
.carousel__track {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-open);
}

/* Durak değişince */
.carousel__track {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-open);
}

.carousel__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Parmak kaydırırken
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.open, 'transform'),
  ]}
/>

// Durak değişince
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.open, 'transform'),
  ]}
/>

<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Ad, neyin dizisi olduğunu söyler.
- Her kartın `label` değeri kartın kendi başlığıdır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Cities* | *Swipe to see more cities!* |
| Yetişkin | *At home* | *Slider 1* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Cities, carousel
>
> Istanbul, 1 of 5, slide
>
> London, 2 of 5

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Kayan alana, öndeki karta, sonra butonlara gelir. Görünmeyen karta girmez. |
| <kbd>Sol ve sağ ok</kbd> | Odak kayan alandayken kartı kaydırır. |
| <kbd>Enter ya da Boşluk</kbd> | Önceki ya da sonraki karta geçer. |

- Butonla geçilen kart duyurulur.
- Son durakta sonraki butonu kapanır ama yerinde kalır, odak kaybolmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="CarouselExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Carousel, Heading, Stack, Stamp, Surface, type CityName, type SurfaceTone } from '@tofygo/react';

const cities: { id: CityName; name: string; tone: SurfaceTone }[] = [
  { id: 'istanbul', name: 'Istanbul', tone: 'notice' },
  { id: 'london', name: 'London', tone: 'calm' },
  { id: 'tokyo', name: 'Tokyo', tone: 'play' },
];

export default function Example() {
  const [at, setAt] = useState(0);
  return (
    <Stack gap="lg" align="stretch">
      <Heading level={1} size="title">
        Where first?
      </Heading>
      <Carousel
        label="Cities"
        value={at}
        onChange={setAt}
        items={cities.map(({ id, name, tone }) => ({
          id,
          label: name,
          content: (
            <Surface tone={tone} rounded>
              <Stack gap="sm" align="start">
                <Stamp city={id} size="lg" decorative />
                <Heading level={2} size="title">
                  {name}
                </Heading>
              </Stack>
            </Surface>
          ),
        }))}
      />
      <Button>{`Go to ${cities[at]?.name}`}</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="CarouselExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Carousel, Heading, Stack, Stamp, Surface, type CityName, type SurfaceTone } from '@tofygo/react-native';

const cities: { id: CityName; name: string; tone: SurfaceTone }[] = [
  { id: 'istanbul', name: 'Istanbul', tone: 'notice' },
  { id: 'london', name: 'London', tone: 'calm' },
  { id: 'tokyo', name: 'Tokyo', tone: 'play' },
];

export default function Example() {
  const [at, setAt] = useState(0);
  return (
    <Stack gap="lg" align="stretch">
      <Heading level={1} size="title">
        Where first?
      </Heading>
      <Carousel
        label="Cities"
        value={at}
        onChange={setAt}
        items={cities.map(({ id, name, tone }) => ({
          id,
          label: name,
          content: (
            <Surface tone={tone} rounded>
              <Stack gap="sm" align="start">
                <Stamp city={id} size="lg" decorative />
                <Heading level={2} size="title">
                  {name}
                </Heading>
              </Stack>
            </Surface>
          ),
        }))}
      />
      <Button>{`Go to ${cities[at]?.name}`}</Button>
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
| `label` (zorunlu) | `string` |  | Neyin dizisi: "Cities". |
| `items` (zorunlu) | `readonly { id: string; label: string; content: ReactNode }[]` |  | Kartlar: kimlik, ekran okuyucunun söylediği ad ve içerik. |
| `value` | `number` |  | Öndeki parça, 0'dan başlar. |
| `defaultValue` | `number` |  | İlk görünen kartın sırası, sıfırdan başlar. |
| `onChange` | `(index: number) => void` |  | Görünen kart değişince sırasıyla çalışır. |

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

<summary>Carousel okur: 12 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `carousel.bleed` | 8 px | `ref.size.8` |
| `carousel.controls-gap` | 16 px | `space.sm` |
| `carousel.count` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `carousel.count-text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `carousel.dot` | 8 px | `ref.size.8` |
| `carousel.dot-current` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `carousel.dot-fill` | açık `#9c86cc`, koyu `#876eba` | `border.control` |
| `carousel.dot-scale` | 0.333 |  |
| `carousel.dot-wide` | 24 px | `ref.size.24` |
| `carousel.gap` | 16 px | `space.sm` |
| `carousel.item` | 320 px | `ref.size.320` |
| `carousel.peek` | 40 px | `ref.size.40` |

</details>

Doğrudan okuduğu anlamsal değerler: `border.focus` `line-width.focus` `motion.fade` `motion.open` `radius.bar` `radius.card`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Grid</strong></td><td>Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen.</td><td><a href="grid.md">grid.md</a></td><td></td></tr><tr><td><strong>Pagination</strong></td><td>Uzun bir listeyi sayfalara böler ve sayfalar arasında gezdirir.</td><td><a href="pagination.md">pagination.md</a></td><td></td></tr><tr><td><strong>JourneyMap</strong></td><td>Şehirler arası yol: gezilen şehirler, çocuğun bulunduğu yer ve sıradaki durak.</td><td><a href="journey-map.md">journey-map.md</a></td><td></td></tr><tr><td><strong>ScrollArea</strong></td><td>Uzun içeriği ekranın bir bölümünde kaydıran, devamı olduğunu gösteren alan.</td><td><a href="scroll-area.md">scroll-area.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr></tbody></table>
