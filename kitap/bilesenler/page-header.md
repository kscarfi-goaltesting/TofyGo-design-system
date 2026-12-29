---
description: "Ekranın adı, geri butonu ve en fazla bir yan iş; çocuğun ana sayfasında yanında Tofy durur."
icon: compass
tone: success
keywords:
  - "PageHeader"
  - "sayfa başlığı üst çubuk geri yapışan"
  - "app bar top bar title back sticky"
  - "Gezinme"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# PageHeader

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Gezinme](grup-gezinme.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 8 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/page-header--belge) |

## Ne zaman kullanılır

- Her ekranın en üstünde bir kez.
- Kullanıcı nerede olduğunu ilk bakışta okumalıdır.
- Bir önceki ekrana dönülebiliyorsa geri butonu da buradadır.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=page-header--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=page-header--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Sayfanın içindeki bölümün adı için: [Heading](heading.md)
- Sayfa yolun derininde duruyorsa üstüne eklenir: [Breadcrumbs](breadcrumbs.md)
- Soru ekranında. Orada ilerleme çubuğu ve kapatma vardır: [LessonProgress](lesson-progress.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/page-header/one-action-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/page-header/one-action-yap.png" alt="Doğru: Sağda yalnızca yazdırma var."></picture></figure>

{% hint style="success" %}
**Doğru.** Sağda yalnızca yazdırma var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/page-header/one-action-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/page-header/one-action-yapma.png" alt="Yanlış: Sağda iki ikon yan yana."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sağda iki ikon yan yana.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yazısız iki ikon arasında duraksanır ve başlığa yer kalmaz. İkinci iş menüye girer.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/page-header/name-the-place-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/page-header/name-the-place-yap.png" alt="Doğru: Başlık yerin adı."></picture></figure>

{% hint style="success" %}
**Doğru.** Başlık yerin adı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/page-header/name-the-place-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/page-header/name-the-place-yapma.png" alt="Yanlış: Başlık sayfayı anlatan bir cümle."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Başlık sayfayı anlatan bir cümle.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Baloo ile yazılan uzun cümle zor okunur. Anlatım gerekiyorsa açıklama satırı vardır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/page-header/main-button-below-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/page-header/main-button-below-yap.png" alt="Doğru: Ana buton ekranın altında."></picture></figure>

{% hint style="success" %}
**Doğru.** Ana buton ekranın altında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/page-header/main-button-below-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/page-header/main-button-below-yapma.png" alt="Yanlış: Ana buton başlığın yanında."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Ana buton başlığın yanında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Telefonu tek elle tutan çocuğun parmağı sağ üst köşeye yetişmez.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/page-header/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/page-header/parcalar.png" alt="PageHeader bileşeninin numaralı parçaları: 1 Geri, 2 Başlık, 3 Açıklama, 4 Yan iş"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Geri.** `onBack` verilince çıkar.
2. **Başlık.** Sayfanın tek birinci düzey başlığı.
3. **Açıklama.** İsteğe bağlı, tek kısa cümle.
4. **Yan iş.** En fazla bir buton.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Dar kapta | Geniş kapta | Varsayılan |
| --- | --- | --- | --- |
| **md** | 28 px kalın Baloo | 44 px kalın Baloo, yetişkinde 28 px kalın Baloo | Her ekranda |
| **lg** | 36 px kalın Baloo | 64 px kalın Baloo, yetişkinde 36 px kalın Baloo |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Uzun başlık** | İki satıra iner, kesilmez. Geri butonu ve yan iş ilk satırın hizasında kalır. |
| **Dar kap** | Yazılı yan iş sığmıyorsa başlığın altına iner, o zaman başlık yapışmaz. İkon butonu yanda kalır. |
| **Büyük yazı** | Başlığın kelimesi bölünmez. Yer kalmazsa web’de ikon butonu alta iner, native’de yazı sığana kadar küçülür. |
| **Yapışan başlık** | `sticky` ile sayfa kayarken başlık ve yan iş 64 px’lik şeritte üstte kalır. Seçilen satır sayısı gibi işe bağlı uzun listelerde kullanılır. |
| **Şeritteki bilgi** | Yapışınca açıklama gider, `note` başlığın yanında belirir: “3 children picked”. Yer kalmazsa yazılmaz, aynısı sayfada da durur. |
| **Kısa ekran** | 600 px’ten kısa ekranda başlık yapışmaz. Telefonda ana iş zaten ekranın dibindeki `ActionBar` içindedir. |
| **Kenar hizası** | Geri oku ve sağdaki ikon sayfanın içeriğiyle aynı dikey çizgidedir. Basılı tonları kenara taşar. |
| **Tofy** | `character` ile çocuğun ana sayfasında başlığın yanında durur. Ayağı alttaki ilk kartın kenarına basar, başı ekranın üst boşluğuna uzanır: başlığın boyu değişmez. Büyük yazıda yer başlığındır, Tofy küçülür. Yetişkin ekranında verilmez. |
| **Boylar** | `md` çoğu ekran, `lg` yolculuğun büyük anları içindir. İkisi de kap genişledikçe büyür. |
| **Boş hâl** | Geri butonu ve yan iş verilmezse yeri de kalmaz. Başlık her zaman vardır. |
| **Hata hâli** | Yoktur: başlık sonuç söylemez. Sayfanın sorununu altındaki `Banner` ya da `Alert` anlatır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Başlık yapışınca** | Açıklama solar, `note` aynı anda belirir. Başlık küçülmez, yerinden oynamaz. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="page-header.css" %}
```css
/* Başlık yapışınca */
.page-header {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Başlık yapışınca
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Yerin ya da kaydın adı: "My passport", "Class 4B".
- En çok 60 karakter.
- Sonuna nokta konmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Where next?* | *Please select the city you want to go to* |
| Yetişkin | *Bu haftanın raporu* | *Haftalık öğrenci gelişim raporlama ekranı* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Back, button
>
> My passport, heading level 1

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Geri butonuna, sonra yan işe geçer. |
| <kbd>Enter ya da Boşluk</kbd> | Bir önceki ekrana döner. |

- `backLabel` verilirse nereye dönüldüğü söylenir: "Back to Reports".
- `note` ekran okuyucuya okunmaz: aynı sayı listenin kendi duyurusundadır.
- Klavyeyle gelinen öğe şeridin altında kalmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="PageHeaderExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, PageHeader, Stack, Text } from '@tofygo/react';

export default function Example() {
  const [city, setCity] = useState<string | null>('Istanbul');
  if (city === null)
    return (
      <Stack align="stretch">
        <PageHeader title="My passport" />
        <Button onPress={() => setCity('Istanbul')}>Istanbul</Button>
      </Stack>
    );
  return (
    <Stack align="stretch">
      <PageHeader title={city} description="Twelve words so far." onBack={() => setCity(null)} />
      <Text>Your stamp is on page two.</Text>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="PageHeaderExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, PageHeader, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const [city, setCity] = useState<string | null>('Istanbul');
  if (city === null)
    return (
      <Stack align="stretch">
        <PageHeader title="My passport" />
        <Button onPress={() => setCity('Istanbul')}>Istanbul</Button>
      </Stack>
    );
  return (
    <Stack align="stretch">
      <PageHeader title={city} description="Twelve words so far." onBack={() => setCity(null)} />
      <Text>Your stamp is on page two.</Text>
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
| `title` (zorunlu) | `string` |  | Sayfanın adı. Sayfadaki tek birinci düzey başlıktır. |
| `description` | `string` |  | Başlığın altındaki tek cümle. |
| `onBack` | `() => void` |  | Verilirse geri butonu çıkar. |
| `backLabel` | `string` |  | Geri butonunun adı. Verilmezse "Back". |
| `action` | `ReactNode` |  | Sağdaki tek iş. |
| `character` | `ReactNode` |  | Çocuk ekranında başlığın yanında duran `CharacterStage`, `grounded` ile. Ayakları başlığın altındaki ilk parçanın kenarına basar, başı ekranın üst payına uzanır: başlık bu yüzden `SafeAreaScreen`in içinde ilk sıradadır. Eni sınırlıdır, satırı uzatmaz. |
| `sticky` | `boolean` | `false` | Sayfa kayarken başlık ve sağdaki iş ekranın üstünde kalır, açıklama gider. 600 pikselden kısa ekranda, iş başlığın altına inince ve `character` varken yapışmaz. |
| `note` | `string` |  | Başlık yapışınca yanında yazan kısa bilgi: "3 children picked". Aynısı sayfada da yazar, ekran okuyucu ikinci kez okumaz. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

<summary>PageHeader okur: 14 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `page-header.action-gap` | 16 px | `space.sm` |
| `page-header.character.narrow` | 96 px | `ref.size.96` |
| `page-header.character.wide` | 120 px | `ref.size.120` |
| `page-header.control` | 48 px | `size.control.md` |
| `page-header.description` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |
| `page-header.description-gap` | 8 px | `space.xs` |
| `page-header.fill` | açık `#f7f5ff`, koyu `#241640` | `surface.canvas` |
| `page-header.gap` | 4 px | `inner.xs` |
| `page-header.ground` | 24 px | `safe-area-screen.gap` |
| `page-header.headroom` | 24 px | `safe-area-screen.padding.narrow` |
| `page-header.pull` | 12 px | `ref.size.12` |
| `page-header.strip` | 8 px | `ref.size.8` |
| `page-header.text` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `page-header.text-basis` | 160 px | `ref.size.160` |

</details>

Doğrudan okuduğu anlamsal değerler: `layer.sticky` `line-width.focus` `measure` `motion.fade` `offset.focus` `text.default` `type.display.narrow` `type.display.wide` `type.title.narrow` `type.title.wide`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="heading.md">heading.md</a></td><td></td></tr><tr><td><strong>Breadcrumbs</strong></td><td>Yetişkin ekranında bulunulan sayfanın yolu ve üst sayfalara dönüş.</td><td><a href="breadcrumbs.md">breadcrumbs.md</a></td><td></td></tr><tr><td><strong>NavigationBar</strong></td><td>Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.</td><td><a href="navigation-bar.md">navigation-bar.md</a></td><td></td></tr><tr><td><strong>IconButton</strong></td><td>Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.</td><td><a href="icon-button.md">icon-button.md</a></td><td></td></tr></tbody></table>
