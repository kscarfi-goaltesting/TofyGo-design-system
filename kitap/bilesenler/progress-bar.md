---
description: "Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir."
icon: table
tone: sun
keywords:
  - "ProgressBar"
  - "Veri ve içerik"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ProgressBar

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=progress-bar--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=progress-bar--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/progress-bar--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Haftanın kelimesi, dosyanın yüklenmesi gibi sayılabilen bir iş sürerken.
- Süresi belli olmayan ama birkaç saniyeden uzun süren işte: `value={null}`.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Görevin içindeki soru sayısı gösterilecekse: [LessonProgress](lesson-progress.md)
- Okuma, dinleme, konuşma ve yazma gösterilecekse: [PawProgress](paw-progress.md)
- Bekleme kısaysa: [Spinner](spinner.md)
- Kurulumun adımları gösterilecekse: [Stepper](stepper.md)

{% endcolumn %}
{% endcolumns %}

## Yap ve yapma

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/progress-bar/count-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/progress-bar/count-yap.webp" alt="Yap: Çocuk sayabildiği bir şey görüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Çocuk sayabildiği bir şey görüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/progress-bar/count-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/progress-bar/count-yapma.webp" alt="Yapma: Çocuğa yüzde yazılmış."></picture></figure>

{% hint style="danger" %}
**Yapma.** Çocuğa yüzde yazılmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sekiz yaşında bir çocuk %60’ı bilmez, on kelimenin altısını bilir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/progress-bar/one-thing-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/progress-bar/one-thing-yap.webp" alt="Yap: Çubuk tek bir işi gösteriyor."></picture></figure>

{% hint style="success" %}
**Yap.** Çubuk tek bir işi gösteriyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/progress-bar/one-thing-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/progress-bar/one-thing-yapma.webp" alt="Yapma: Bir çubukta üç ayrı iş var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Bir çubukta üç ayrı iş var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Farklı işler tek sayıda toplanınca sayının ne anlattığı kaybolur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/progress-bar/no-debt-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/progress-bar/no-debt-yap.webp" alt="Yap: Biten sayı yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Biten sayı yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/progress-bar/no-debt-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/progress-bar/no-debt-yapma.webp" alt="Yapma: Eksik kalan yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Eksik kalan yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kalan borcu saymak çocuğu geride hissettirir. Çubuk yapılanı gösterir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/progress-bar/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/progress-bar/parcalar.webp" alt="ProgressBar bileşeninin numaralı parçaları: 1 Ad, 2 Sayı, 3 Çubuk"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Ad.** Neyin ilerlediğini söyler.
2. **Sayı.** Çubuğun söylediğini yazıyla söyler. Bitince yanına işaret gelir.
3. **Çubuk.** Kalınlığı 8, 12 ya da 20 px.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Sınır** | Değer `max` sayısını aşarsa çubuk dolu kalır, taşmaz. |
| **Süresi bilinmeyen** | Sayı yerine "In progress" yazar, parça gidip gelir. |
| **Uzun ad** | Alt satıra iner, sayı sağ altta kalır. |
| **Gizli ad** | `hideLabel` ile sayı çubuğun yanına geçer. Ekran okuyucu adı yine söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Değer artınca** | Çubuk sağa kayar. Kabı kıpırdamaz. | `motion.progress` |
| **Dolunca** | Sayının yanında yeşil işaret oturur. | `motion.check` |
| **Süre bilinmiyorsa** | Parça gidip gelir. Azaltılmış harekette başta durur. | `motion.loading` |

## Metin

- Ad işin adıdır, "Progress" değildir.
- Yüzde yalnızca yetişkin ekranında `valueLabel` ile yazılır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Words this week* | *Progress: 60%* |
| Yetişkin | *Uploading class list* | *Please wait* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Words this week, progress bar, 6 of 10
>
> Saving your drawing, progress bar, In progress

- Dolu ve boş kısım arasında en az 3:1 kontrast vardır.
- Değer değişince kendiliğinden okunmaz. Bitince haber gerekiyorsa `Toast` kullanılır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ProgressBarExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Card, ProgressBar, Stack } from '@tofygo/react';

export default function Example() {
  const [learned, setLearned] = useState(6);
  return (
    <Card>
      <Stack gap="md" align="stretch">
        <ProgressBar label="Words this week" value={learned} max={10} />
        <Button disabled={learned === 10} onPress={() => setLearned(learned + 1)}>
          Learn a word
        </Button>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ProgressBarExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Card, ProgressBar, Stack } from '@tofygo/react-native';

export default function Example() {
  const [learned, setLearned] = useState(6);
  return (
    <Card>
      <Stack gap="md" align="stretch">
        <ProgressBar label="Words this week" value={learned} max={10} />
        <Button disabled={learned === 10} onPress={() => setLearned(learned + 1)}>
          Learn a word
        </Button>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `label` (zorunlu) | `string` |  | Neyin ilerlediği: "Words this week". |
| `value` (zorunlu) | `number \| null` |  | `null` ise ne kadar süreceği bilinmiyor. |
| `hideLabel` | `boolean` |  | Ad görünmez, ekran okuyucu yine söyler. Sayı çubuğun yanına geçer. |
| `max` | `number` | `100` | Hepsi kaç? Verilmezse 100. |
| `valueLabel` | `string` |  | Yanındaki yazı. Verilmezse "6 / 10". Yüzde yalnızca `adult` ekranında yazılır. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Çubuğun kalınlığı: 8, 12 ya da 20 px. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLDivElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>ProgressBar okur: 11 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `progress-bar.gap` | 8 px | `space.xs` |
| `progress-bar.label` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `progress-bar.space` | 16 px | `space.sm` |
| `progress-bar.value` | Atkinson Hyperlegible Next 700, 15/1.4 | `type.helper-strong` |
| `progress-bar.wait-width` | 0.4 |  |
| `progress.empty` | açık `#d7cbf7`, koyu `#5b4386` | `fill.progress.empty` |
| `progress.full` | açık `#8350da`, koyu `#b596e9` | `fill.progress.full` |
| `progress.height.lg` | 20 px |  |
| `progress.height.md` | 12 px |  |
| `progress.height.sm` | 8 px |  |
| `progress.radius` | 9999 px | `radius.full` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.loading` `motion.progress` `space.xs` `text.default` `text.soft`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>LessonProgress</strong></td><td>Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir.</td><td><a href="lesson-progress.md">lesson-progress.md</a></td><td></td></tr><tr><td><strong>PawProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="paw-progress.md">paw-progress.md</a></td><td></td></tr><tr><td><strong>Spinner</strong></td><td>Bir şey beklenirken pati izinin dört parmağını sırayla doldurur.</td><td><a href="spinner.md">spinner.md</a></td><td></td></tr><tr><td><strong>Stepper</strong></td><td>Kısa bir kurulumun adımlarını, bulunulan yeri ve kalanını gösteren sıra.</td><td><a href="stepper.md">stepper.md</a></td><td></td></tr></tbody></table>
