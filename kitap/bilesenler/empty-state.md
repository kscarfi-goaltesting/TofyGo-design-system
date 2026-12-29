---
description: "Henüz içerik yokken ne olacağını ve ilk adımı gösteren boş ekran."
icon: table
tone: notice
keywords:
  - "EmptyState"
  - "boş durum sonuç yok veri yok"
  - "empty blank no results zero"
  - "Veri ve içerik"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# EmptyState

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 4 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/empty-state--belge) |

## Ne zaman kullanılır

- Pasaportta ilk damga, listede ilk kayıt beklenirken.
- Arama ya da süzgeç hiçbir şey bulmadığında.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=empty-state--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=empty-state--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- İçerik yoldaysa: [Skeleton](skeleton.md)
- Bağlantı yoksa: [OfflineState](offline-state.md)
- Günün işi bittiyse: [DayDone](day-done.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/empty-state/beginning-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/empty-state/beginning-yap.png" alt="Doğru: Ne geleceğini söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Ne geleceğini söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/empty-state/beginning-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/empty-state/beginning-yapma.png" alt="Yanlış: &quot;No data&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** "No data" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Boşluk bir hata değil, başlangıçtır. Çocuk bir şeyi bozduğunu sanmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/empty-state/one-step-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/empty-state/one-step-yap.png" alt="Doğru: Tek buton var."></picture></figure>

{% hint style="success" %}
**Doğru.** Tek buton var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/empty-state/one-step-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/empty-state/one-step-yapma.png" alt="Yanlış: Üç yol birden sunuluyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Üç yol birden sunuluyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İlk kez gelen birinin seçecek bilgisi yoktur. Tek kapı açılır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/empty-state/calm-adult-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/empty-state/calm-adult-yap.png" alt="Doğru: Yetişkin ekranında ikon var."></picture></figure>

{% hint style="success" %}
**Doğru.** Yetişkin ekranında ikon var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/empty-state/calm-adult-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/empty-state/calm-adult-yapma.png" alt="Yanlış: Yetişkin raporunda Tofy var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yetişkin raporunda Tofy var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Tofy çocuğun arkadaşıdır. Ebeveyn raporunda bilgiyi örter.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/empty-state/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/empty-state/parcalar.png" alt="EmptyState bileşeninin numaralı parçaları: 1 Boş damga yeri, 2 Cümle, 3 İlk adım"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Boş damga yeri.** Kesik çizgi "burası dolacak" der. Çocuk ekranında hafifçe eğiktir.
2. **Cümle.** En çok sekiz kelime. İkinci cümle isteğe bağlı.
3. **İlk adım.** Bir buton. Çocuğu içeriğin başladığı yere götürür.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Köşe | İç boşluk | İkonun yeri | Varsayılan |
| --- | --- | --- | --- | --- |
| **md** | 28 px | 24 px | 72 px | Her ekranda |
| **lg** | 40 px | 48 px | 96 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boylar** | `md` kartın içindir. `lg` bütün ekran boşken kullanılır. |
| **Çizim** | İkon verilmezse pati izi durur. `character` verilirse çocuk ekranında ikonun yerine Tofy gelir: bir hareket ya da bir poz. |
| **Butonsuz** | İçerik kendiliğinden gelecekse buton konmaz, ne zaman geleceği yazılır. |
| **Dar kap** | Ortalı durur, yazı kalan yere sarılır. Buton yazısı uzunsa iki satıra iner. |
| **Uzun metin** | Başlık ve açıklama alt satıra iner, kesilmez. Başlığın kelimesi bölünmez, sığana kadar küçülür. Açıklama iki cümleyi geçmez. |
| **Boş hâl** | Bileşenin işi budur: henüz içerik yokken ilk adımı gösterir. |
| **Hata hâli** | Hata için kullanılmaz. Bağlantı yoksa ya da çocuğun sayfası açılmadıysa `OfflineState`, yetişkin ekranında kayıtlar gelemediyse `Alert` konur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Liste boşalınca** | Çizim, yazı ve buton alttan tek parça gelir. | `motion.open` `motion.fade` |
| **Tofy bir hareketle açılınca** | Yalnızca Tofy oynar: bir kez bakar ve durur. Yazı yerinde belirir. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="empty-state.css" %}
```css
/* Liste boşalınca */
.empty-state__panel {
  animation:
    tg-rise var(--tg-motion-open) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Tofy bir hareketle açılınca */
.empty-state {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, rise, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Liste boşalınca
<Animated.View style={animate([rise(t.offset.enter), t.motion.open], [fade, t.motion.fade])} />

// Tofy bir hareketle açılınca
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Bir cümle ve bir sonraki adım. Özür dilenmez.
- "No data", "Nothing found", "Empty" yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *No stamps yet. Where first?* | *You have no stamps* |
| Yetişkin | *The first report comes on Monday* | *No data available* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> No stamps yet. Where first?, region
>
> Pick a city, button

- Çizim süstür, okunmaz.
- Web’de adı cümlesi olan bir bölgedir. Telefonda bölge yoktur, cümle başlık olarak okunur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="EmptyStateExample.tsx" %}
```tsx
import { PassportIcon } from '@tofygo/icons';
import { Button, EmptyState, Surface } from '@tofygo/react';

export default function Example({ onPickCity }: { onPickCity?: () => void }) {
  return (
    <Surface tone="record" rounded>
      <EmptyState size="lg" icon={PassportIcon} title="No stamps yet. Where first?" action={<Button onPress={onPickCity}>Pick a city</Button>} />
    </Surface>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="EmptyStateExample.tsx" %}
```tsx
import { PassportIcon } from '@tofygo/icons';
import { Button, EmptyState, Surface } from '@tofygo/react-native';

export default function Example({ onPickCity }: { onPickCity?: () => void }) {
  return (
    <Surface tone="record" rounded>
      <EmptyState size="lg" icon={PassportIcon} title="No stamps yet. Where first?" action={<Button onPress={onPickCity}>Pick a city</Button>} />
    </Surface>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `title` (zorunlu) | `string` |  | Bir cümle: "No stamps yet. Where first?" |
| `description` | `string` |  | Başlığın yetmediği yerde ikinci bir cümle. |
| `action` | `ReactNode` |  | Bir sonraki adım. Bir buton. |
| `icon` | `IconData` | `EmblemIcon` | Boş damga yerinin içindeki ikon. Verilmezse amblem. |
| `character` | `'istanbul' \| 'london' \| 'new-york' \| 'tokyo' \| 'welcome' \| 'loading' \| 'offline' \| 'empty' \| 'reading' \| 'writing' \| 'sign' \| 'hello' \| 'peek-in' \| 'breathe' \| 'listen' \| 'speak' \| 'point' \| 'correct' \| 'not-yet' \| 'think' \| 'found' \| 'stamp' \| 'high-five' \| 'jump' \| 'walk' \| 'pass-by' \| 'rest'` |  | Yalnızca çocuk ekranında: ikonun yerine karakter. Bir hareket ya da bir poz; boş ekranda çoğu zaman `empty`. |
| `size` | `'md' \| 'lg'` | `'md'` | `lg` bütün ekran boşken. |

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

<summary>EmptyState okur: 9 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `empty-state.border` | açık `#8066b4`, koyu `#9c86cc` | `border.placeholder` |
| `empty-state.gap` | 24 px | `space.md` |
| `empty-state.padding.md` | 24 px | `space.md` |
| `empty-state.padding.lg` | 48 px | `space.xl` |
| `empty-state.place.md` | 72 px | `ref.size.72` |
| `empty-state.place.lg` | 96 px | `ref.size.96` |
| `empty-state.radius.md` | 28 px | `radius.place.lg` |
| `empty-state.radius.lg` | 40 px | `radius.place.2xl` |
| `empty-state.text-gap` | 8 px | `space.xs` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.fade` `motion.open` `offset.enter` `size.content.narrow` `tilt.mark`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>OfflineState</strong></td><td>Bağlantı olmadığını ya da sayfanın açılmadığını kimseyi suçlamadan söyler ve yeniden denetir.</td><td><a href="offline-state.md">offline-state.md</a></td><td></td></tr><tr><td><strong>Skeleton</strong></td><td>İçerik gelene kadar yerini tutan, kıpırdamayan açık lila biçim.</td><td><a href="skeleton.md">skeleton.md</a></td><td></td></tr><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="character-stage.md">character-stage.md</a></td><td></td></tr><tr><td><strong>PassportPage</strong></td><td>Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri.</td><td><a href="passport-page.md">passport-page.md</a></td><td></td></tr></tbody></table>
