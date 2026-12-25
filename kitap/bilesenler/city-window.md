---
description: "Dev patinin dört parmağından dört şehrin göründüğü, dokununca içine girilen pencere."
icon: passport
tone: finale
keywords:
  - "CityWindow"
  - "şehir penceresi parmaktan görünen şehir"
  - "Yolculuk"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# CityWindow

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yolculuk](grup-yolculuk.md) | React ve React Native | Çocuk |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=city-window--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=city-window--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/city-window--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Tablette ve bilgisayarda yeni bir şehre girilirken.
- Açılış ya da şehir ekranının tek büyük görseli olarak.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Şehirler arasından seçim yapılacaksa: [JourneyMap](journey-map.md)
- Biten şehir gösterilecekse: [Stamp](stamp.md)
- Becerilerin ilerlemesi gösterilecekse: [SkillProgress](skill-progress.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/city-window/one-window-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/city-window/one-window-yap.png" alt="Yap: Ekranda tek pencere var."></picture></figure>

{% hint style="success" %}
**Yap.** Ekranda tek pencere var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/city-window/one-window-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/city-window/one-window-yapma.png" alt="Yapma: İki pencere üst üste duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** İki pencere üst üste duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Pencere ekranın tek büyük görselidir. İkincisi gelince hangisine dokunulacağı belirsizleşir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/city-window/open-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/city-window/open-yap.png" alt="Yap: Zemin düz bir renk."></picture></figure>

{% hint style="success" %}
**Yap.** Zemin düz bir renk.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/city-window/open-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/city-window/open-yapma.png" alt="Yapma: Pencere bir kartın içinde."></picture></figure>

{% hint style="danger" %}
**Yapma.** Pencere bir kartın içinde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kart pencereyi bir resim kutusuna çevirir. Pati düz renkte kendi biçimiyle okunur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/city-window/label-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/city-window/label-yap.png" alt="Yap: Butonun adı ne olacağını söyler: &quot;Open London&quot;."></picture></figure>

{% hint style="success" %}
**Yap.** Butonun adı ne olacağını söyler: "Open London".
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/city-window/label-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/city-window/label-yapma.png" alt="Yapma: Altında uzun bir açıklama var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Altında uzun bir açıklama var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk patiyi zaten dokunulacak yer olarak görür. Uzun yazı onu durdurur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/city-window/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/city-window/parcalar.png" alt="CityWindow bileşeninin numaralı parçaları: 1 Şehrin parmağı, 2 Öbür parmaklar, 3 Yastık"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Şehrin parmağı.** İçine girilecek şehir. Günün hangi saatiyse o parmakta durur.
2. **Öbür parmaklar.** Soldan sağa sabah, öğle, öğleden sonra ve akşam.
3. **Yastık.** Düz mor. Üstünde şehrin adı yazar. Sığmayan ad patinin altına iner.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Genişlik | Köşe | Varsayılan |
| --- | --- | --- | --- |
| **lg** | 480 px | 24 px | Çocuk |
| **xl** | 720 px | 24 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | 480 px altında şehirler seçilmez. Parmaklar düz renktir ama yine bir günü anlatır: sabah, öğle, öğleden sonra, akşam. Dokununca Tofy geçer ve şehir açılır. |
| **Büyük yazı** | Ad yastığa sığmazsa patinin altına iner. Kelime ortasından bölünmez. |
| **Şehrin yeri** | Verilen şehir kendi saatinin parmağında durur. Öbür parmaklarda ilk dört şehir görünür. |
| **Aynı şehir** | Giriş hareketi bir kez oynar. İkinci dokunuşta şehir hemen açılır. |
| **Boş hâl** | Çizim gelene kadar parmakların içi açık liladır, yeri baştan ayrılır. |
| **Uzun metin** | Pencerede yalnızca şehrin adı yazar; uzun ad da patinin altına iner. `label` ekranda görünmez, ekran okuyucu içindir. |
| **Hata hâli** | Çizim gelmezse parmaklar açık lila kalır. Dokununca şehir yine açılır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Fare gelince** | Şehrin parmağı 8 px kalkar. | `motion.lift` |
| **Dokununca** | Parmak ortaya gelir ve pencereyi kaplar. 3000 ms sürer. | `ease.flow` |
| **Dar kapta dokununca** | Tofy pencerenin bir ucundan girer, öbür ucundan çıkar. 2400 ms sürer. |  |
| **Yeniden dokununca** | Beklemeden şehre girilir. |  |

{% tabs %}

{% tab title="React" %}

{% code title="city-window.css" %}
```css
/* Fare gelince */
.city-window__picture {
  transition: transform var(--tg-motion-press-in);
}

.city-window[data-lifted] .city-window__picture {
  transform: scale(var(--tg-scale-lifted));
  transition: transform var(--tg-motion-lift);
}

/* Dokununca */
.city-window__window {
  transition: transform 3000ms var(--tg-ease-flow);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Fare gelince
<Animated.View
  style={[
    { transform: [{ scale: lifted ? t.scale.lifted : 1 }] },
    transition(lifted ? t.motion.lift : t.motion.pressIn, 'transform'),
  ]}
/>

// Dokununca
<Animated.View
  style={[
    { transform: [{ scale }] },
    transition({ duration: 3000, delay: 0, easing: t.ease.flow }, 'transform'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Butonun adı "Open" ve şehrin adıdır.
- Şehrin ülkesi yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Open London* | *Tap here to begin your London adventure* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Open London, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter ya da Boşluk</kbd> | Şehre girer. Hareket sürerken herhangi bir tuş onu bitirir. |

- Parmaklardaki şehirler süstür, okunmaz.
- Hareketi azaltan çocukta şehir hemen açılır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="CityWindowExample.tsx" %}
```tsx
import { useState } from 'react';
import { CityWindow, Heading, Stack } from '@tofygo/react';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <Stack gap="lg" align="center">
      <Heading level={1} align="center">
        {open ? 'You are in London.' : 'Where next?'}
      </Heading>
      <CityWindow city="london" label="Open London" size="xl" onEnter={() => setOpen(true)} />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="CityWindowExample.tsx" %}
```tsx
import { useState } from 'react';
import { CityWindow, Heading, Stack } from '@tofygo/react-native';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <Stack gap="lg" align="center">
      <Heading level={1} align="center">
        {open ? 'You are in London.' : 'Where next?'}
      </Heading>
      <CityWindow city="london" label="Open London" size="xl" onEnter={() => setOpen(true)} />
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
| `city` (zorunlu) | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo'` |  | Girilecek şehir. |
| `label` (zorunlu) | `string` |  | Butonun adı: "Open London". |
| `onEnter` (zorunlu) | `() => void` |  | Pencereden içeri girilince. Dokunuş hareketi beklemez. |
| `size` | `'lg' \| 'xl'` | `'lg'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLButtonElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>CityWindow okur: 11 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `city-window.day.afternoon` | `#ffc2b7` | `day.afternoon` |
| `city-window.day.evening` | açık `#4a3175`, koyu `#8066b4` | `day.evening` |
| `city-window.day.morning` | `#ffd966` | `day.morning` |
| `city-window.day.noon` | `#b596e9` | `day.noon` |
| `city-window.emblem` | `#8350da` | `person.1.fill` |
| `city-window.lift` | 8 px | `ref.size.8` |
| `city-window.radius` | 24 px | `radius.card` |
| `city-window.text` | `#ffffff` | `person.1.text` |
| `city-window.text-gap` | 8 px | `space.xs` |
| `city-window.width.lg` | 480 px | `ref.size.480` |
| `city-window.width.xl` | 720 px | `ref.size.720` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.enter` `motion.lift` `text.default` `type.title.narrow` `type.title.wide`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>JourneyMap</strong></td><td>Şehirler arası yol: gezilen şehirler, çocuğun bulunduğu yer ve sıradaki durak.</td><td><a href="journey-map.md">journey-map.md</a></td><td></td></tr><tr><td><strong>Stamp</strong></td><td>Biten bir şehrin damgası ve henüz basılmamış damganın yeri.</td><td><a href="stamp.md">stamp.md</a></td><td></td></tr><tr><td><strong>SkillProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="skill-progress.md">skill-progress.md</a></td><td></td></tr><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="character-stage.md">character-stage.md</a></td><td></td></tr></tbody></table>
