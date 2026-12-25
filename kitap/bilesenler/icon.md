---
description: "Bir işi, bir nesneyi ya da bir durumu tek bakışta anlatan küçük çizim."
icon: align-left
tone: record
keywords:
  - "Icon"
  - "ikon simge sembol"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Icon

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=icon--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=icon--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/icon--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Kelimenin yanında anlamı hızlandırmak için: dinle, ara, takvim.
- Bir durumu renge bırakmadan, biçimle de göstermek için.
- Dört beceriyi ve oyunları kendi işaretiyle göstermek için.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Dokununca bir iş yapacaksa: [IconButton](icon-button.md)
- Yeni bir şey olduğunu haber verecekse: [Indicator](indicator.md)
- Öğretilen bir nesneyi gösterecekse: [WordCard](word-card.md)
- Tofy gösterilecekse: [CharacterStage](character-stage.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/icon/next-to-word-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/icon/next-to-word-yap.png" alt="Yap: İkonun yanında kelimesi var."></picture></figure>

{% hint style="success" %}
**Yap.** İkonun yanında kelimesi var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/icon/next-to-word-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/icon/next-to-word-yapma.png" alt="Yapma: İkonlar tek başına duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** İkonlar tek başına duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk tanımadığı ikonu tahmin eder. Kelime tahmini kaldırır ve İngilizcesini de öğretir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/icon/one-per-line-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/icon/one-per-line-yap.png" alt="Yap: Satırda tek ikon."></picture></figure>

{% hint style="success" %}
**Yap.** Satırda tek ikon.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/icon/one-per-line-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/icon/one-per-line-yapma.png" alt="Yapma: Aynı satırda üç ikon."></picture></figure>

{% hint style="danger" %}
**Yapma.** Aynı satırda üç ikon.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İkonlar kelimeyle yarışır. Göz önce yazıya gitmeli.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/icon/shape-too-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/icon/shape-too-yap.png" alt="Yap: İki durum iki ayrı biçim."></picture></figure>

{% hint style="success" %}
**Yap.** İki durum iki ayrı biçim.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/icon/shape-too-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/icon/shape-too-yapma.png" alt="Yapma: İki durum aynı biçimin iki rengi."></picture></figure>

{% hint style="danger" %}
**Yapma.** İki durum aynı biçimin iki rengi.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Rengi ayırt edemeyen biri iki satırı aynı görür. Biçim gri tonda da kalır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/icon/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/icon/parcalar.png" alt="Icon bileşeninin numaralı parçaları: 1 Çizim"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Çizim.** Solar Bold ya da TofyGo ikonu. Tek renk, dolu biçim; ince çizgi yok.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Varsayılan |
| --- | --- | --- |
| **sm** | 24 px | Her ekranda |
| **md** | 32 px |  |
| **lg** | 48 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boylar** | 24, 32 ve 48 px. Daha küçüğü yoktur, ayrıntısı kaybolur. |
| **Renk** | Rengi `tone` verir. `inherit` yanındaki yazının rengini alır. |
| **İndirme** | Yalnızca içe aktardığın ikon pakete girer. Bir ikon en çok 1 KB tutar. |
| **Yüksek karşıtlık** | Sistem kendi renklerini kullanıyorsa ikon yanındaki yazının rengini alır. |
| **Koyu mod** | Aynı adlı ton kendi koyu karşılığını alır, ikonda bir şey değişmez. |
| **Dar kap** | Boyu değişmez, kap daralsa da ezilmez. Yer kalmazsa yanındaki yazı alt satıra iner. |
| **Uzun metin** | Yazısı yoktur. `label` görünmez, yalnızca ekran okuyucu söyler. |
| **Boş hâl** | Yoktur: ikon her zaman verilir. |
| **Hata hâli** | Yoktur: ikon paketin içindedir, sonradan inmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **`playKey` değişince** | İkon kendi hareketini bir kez oynar. Örnek: yıldız sayısı artınca yıldız ikonu. | `motion.icon` |
| **`playing` sürerken** | Hareket tekrar eder. Örnek: ses çalarken dinleme dalgası. | `motion.icon` |
| **Azaltılmış harekette** | İkon kıpırdamaz. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="Bileşenle" %}
```tsx
<Icon icon={StarIcon} playKey={count} />
<Icon icon={StarIcon} playing={playing} />
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import { StarIcon } from '@tofygo/icons';
import { Icon } from '@tofygo/react-native';

// playKey değişince
<Icon icon={StarIcon} playKey={count} />

// playing sürerken
<Icon icon={StarIcon} playing={playing} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- `label` ikonun ne olduğunu değil, ne anlattığını söyler.
- Yanında aynı kelime yazıyorsa `label` verilmez.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Done* | *Green tick* |
| Yetişkin | *Kaydedildi* | *Onay işareti ikonu* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Done, image

- `label` yoksa ekran okuyucu ikonu atlar. Süs olan ikonda istenen budur.
- İkonun rengi zemininden en az 3:1 ayrılır. Bunu token derlemesi ölçer.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="IconExample.tsx" %}
```tsx
import { useState } from 'react';
import { StarIcon } from '@tofygo/icons';
import { Button, Icon, Stack, Text } from '@tofygo/react';

export default function Example() {
  const [stars, setStars] = useState(2);
  return (
    <Stack gap="sm">
      <Stack direction="horizontal" gap="xs">
        <Icon icon={StarIcon} size="md" tone="primary" playKey={stars} />
        <Text strong>{stars} stars</Text>
      </Stack>
      <Button variant="secondary" onPress={() => setStars(stars + 1)}>
        Add a star
      </Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="IconExample.tsx" %}
```tsx
import { useState } from 'react';
import { StarIcon } from '@tofygo/icons';
import { Button, Icon, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const [stars, setStars] = useState(2);
  return (
    <Stack gap="sm">
      <Stack direction="horizontal" gap="xs">
        <Icon icon={StarIcon} size="md" tone="primary" playKey={stars} />
        <Text strong>{stars} stars</Text>
      </Stack>
      <Button variant="secondary" onPress={() => setStars(stars + 1)}>
        Add a star
      </Button>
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
| `icon` (zorunlu) | `IconData` |  | İkonun kendisi: `import { ListenIcon } from '@tofygo/icons'`. Yalnızca kullandığın ikon indirilir. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'sm'` | 24, 32 ya da 48 px. 24'ten küçük ikon yoktur. |
| `tone` | `'default' \| 'soft' \| 'primary' \| 'correct' \| 'not-yet' \| 'danger' \| 'info' \| 'reward' \| 'inherit'` | `'default'` | `inherit` yanındaki yazının rengini alır. |
| `label` | `string` |  | İkon tek başına anlam taşıyorsa adı. Verilmezse ikon süstür ve ekran okuyucu onu atlar. |
| `playing` | `boolean` | `false` | Sürerken ikonun kendi hareketi döner. Örnek: ses çalarken dinleme dalgası. |
| `playKey` | `string \| number` |  | Her değiştiğinde ikonun hareketi bir kez oynar, en çok 420 ms. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<SVGSVGElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

Doğrudan okuduğu anlamsal değerler: `icon.correct` `icon.danger` `icon.default` `icon.info` `icon.not-yet` `icon.primary` `icon.reward` `icon.soft` `size.icon.sm` `size.icon.md` `size.icon.lg`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>IconButton</strong></td><td>Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.</td><td><a href="icon-button.md">icon-button.md</a></td><td></td></tr><tr><td><strong>Indicator</strong></td><td>Bir parçanın köşesinde duran ve orada yeni bir şey olduğunu söyleyen küçük nokta.</td><td><a href="indicator.md">indicator.md</a></td><td></td></tr><tr><td><strong>Badge</strong></td><td>Bir şeyin durumunu ya da türünü bir iki kelimeyle söyleyen, dokunulmayan küçük etiket.</td><td><a href="badge.md">badge.md</a></td><td></td></tr><tr><td><strong>Logo</strong></td><td>TofyGo logosu: biçimi marka dosyasından, rengi bulunduğu yüzeyden gelir.</td><td><a href="logo.md">logo.md</a></td><td></td></tr></tbody></table>
