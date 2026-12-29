---
description: "Basılacak kâğıdın ilk yüzünü küçük bir resim olarak gösterir."
icon: table
tone: notice
keywords:
  - "PagePreview"
  - "basılacak sayfa kâğıt önizleme yazdırma çalışma kâğıdı"
  - "print preview worksheet page paper thumbnail"
  - "Veri ve içerik"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# PagePreview

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Yetişkin | [Storybook'ta 6 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/page-preview--belge) |

## Ne zaman kullanılır

- Öğretmen ya da ebeveyn bir çalışma kâğıdı basacaksa. Ne çıkacağını basmadan görür.
- Aynı türden birkaç kâğıt arasından seçilecekse. İlk yüzü adından daha hızlı tanınır.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=page-preview--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=page-preview--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Kelimeyi ekranda çocuğa göstermek için: [WordCard](word-card.md)
- Fotoğraf ya da başka bir resim için: [Image](image.md)
- Yüklenen bir dosyanın adını ve boyunu göstermek için: [ListItem](list-item.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/page-preview/real-first-page-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/page-preview/real-first-page-yap.png" alt="Doğru: Kâğıtta basılacak kelimeler var."></picture></figure>

{% hint style="success" %}
**Doğru.** Kâğıtta basılacak kelimeler var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/page-preview/real-first-page-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/page-preview/real-first-page-yapma.png" alt="Yanlış: Kâğıtta boş kartlar var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kâğıtta boş kartlar var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi ne basacağını kâğıttan okur. Örnek bir resim söz verir, yazıcıdan başka şey çıkar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/page-preview/say-the-pages-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/page-preview/say-the-pages-yap.png" alt="Doğru: Altında adı ve sayfa sayısı yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Altında adı ve sayfa sayısı yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/page-preview/say-the-pages-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/page-preview/say-the-pages-yapma.png" alt="Yanlış: Kâğıt tek başına duruyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kâğıt tek başına duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Arkadaki kenar yalnızca birden çok sayfa olduğunu gösterir. Kaç tane olduğunu yazı söyler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/page-preview/button-below-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/page-preview/button-below-yap.png" alt="Doğru: Altında bir yazdırma butonu var."></picture></figure>

{% hint style="success" %}
**Doğru.** Altında bir yazdırma butonu var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/page-preview/button-below-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/page-preview/button-below-yapma.png" alt="Yanlış: Kâğıda dokunulması isteniyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kâğıda dokunulması isteniyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kâğıt basılmaz, yalnızca gösterir. Buton ne olacağını kendi adıyla söyler.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/page-preview/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/page-preview/parcalar.png" alt="PagePreview bileşeninin numaralı parçaları: 1 Kâğıt, 2 Arkadaki kâğıt, 3 Kart, 4 Çizgiler"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Kâğıt.** A4 oranında ve her temada beyaz. Köşesi neredeyse diktir, kart sanılmaz.
2. **Arkadaki kâğıt.** `pages` birden çoksa görünür. Kaç sayfa olduğunu yanındaki yazı söyler.
3. **Kart.** Kesilecek altı yerden biri. Resmi varsa kelime altında, yoksa ortasında durur.
4. **Çizgiler.** Kesik çizgi makasın ya da kalemin izidir. Düz çizginin üstüne yazılır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yazı | Varsayılan |
| --- | --- | --- | --- | --- |
| **sm** | 120 px | 4 px | 18 px kalın |  |
| **md** | 240 px | 4 px | 18 px kalın | Yetişkin |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Üç yüz** | `cards` kesilecek altı kart, `lines` harf yazma çizgileri, `rounds` boyanacak damga yerleridir. |
| **Resimsiz kelime** | Markanın çizimi olan kelime `word` ile resimli gelir. Olmayanda kelime kartın ortasında, daha büyük yazar. |
| **Kaç kâğıt** | `sheetsFor(kart sayısı)` kaç sayfa çıkacağını söyler. Bir kâğıda altı kart sığar. |
| **Renk** | Kâğıt koyu temada da beyazdır, yazıcının kâğıdı da öyledir. Sistemin yüksek karşıtlığında kenarı sistemin yazı rengini alır. |
| **Boylar** | `md` 240 px boyundadır ve kelimeler okunur. `sm` dar ekranda yazının yanına sığar. |
| **Dar kap** | Kâğıt kabına sığacak kadar küçülür, oranı değişmez. İçindeki yazı da onunla küçülür. |
| **Büyük yazı** | Kâğıttaki yazı büyümez: basılan kâğıt da büyümeyecektir. Gereken bilgi yanındaki yazıdadır. |
| **Uzun metin** | Uzun kelime kartına sığacak kadar küçülür, bölünmez. Altıdan çok kart sonraki sayfalara geçer. |
| **Boş hâl** | Kart yoksa altı boş yer durur. Basılacak bir şey yoksa kâğıt hiç gösterilmez. |
| **Hata hâli** | Yoktur: kâğıt cihazda çizilir, beklenecek bir şey yoktur. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- `label` kâğıtta ne olduğunu tek cümleyle söyler.
- “Preview” ve “image” yazılmaz: ekran okuyucu resim olduğunu zaten söyler.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Cards to cut out: ticket, letter and map.* | *Worksheet preview* |
| Yetişkin | *Four empty stamps, each with a line for the city.* | *Page 1* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Cards to cut out: ticket, letter and map, image

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Durmaz. Kâğıt basılmaz, altındaki buton basılır. |

- Kâğıt tek resimdir. İçindeki kelimeler tek tek okunmaz, `label` hepsini söyler.
- Sayfa sayısı resimde kalmaz, yanında yazıyla da verilir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="PagePreviewExample.tsx" %}
```tsx
import { useState } from 'react';
import { PrinterIcon } from '@tofygo/icons';
import { Button, Card, Heading, PagePreview, sheetsFor, Stack, Text, type PageCard } from '@tofygo/react';

const words: PageCard[] = [{ text: 'ticket', word: 'ticket' }, { text: 'suitcase', word: 'suitcase' }, { text: 'harbour' }];

export default function Example() {
  const [isSent, setSent] = useState(false);
  return (
    <Card>
      <Stack gap="md" align="start">
        <PagePreview label="Cards to cut out: ticket, suitcase and harbour." face={{ kind: 'cards', cards: words }} pages={sheetsFor(words.length)} />
        <Heading level={3}>Word cards</Heading>
        <Text>{isSent ? 'Sent to the printer.' : '3 words, 1 page.'}</Text>
        <Button size="md" variant="secondary" icon={PrinterIcon} onPress={() => setSent(true)}>
          {isSent ? 'Print again' : 'Print'}
        </Button>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="PagePreviewExample.tsx" %}
```tsx
import { useState } from 'react';
import { PrinterIcon } from '@tofygo/icons';
import { Button, Card, Heading, PagePreview, sheetsFor, Stack, Text, type PageCard } from '@tofygo/react-native';

const words: PageCard[] = [{ text: 'ticket', word: 'ticket' }, { text: 'suitcase', word: 'suitcase' }, { text: 'harbour' }];

export default function Example() {
  const [isSent, setSent] = useState(false);
  return (
    <Card>
      <Stack gap="md" align="start">
        <PagePreview label="Cards to cut out: ticket, suitcase and harbour." face={{ kind: 'cards', cards: words }} pages={sheetsFor(words.length)} />
        <Heading level={3}>Word cards</Heading>
        <Text>{isSent ? 'Sent to the printer.' : '3 words, 1 page.'}</Text>
        <Button size="md" variant="secondary" icon={PrinterIcon} onPress={() => setSent(true)}>
          {isSent ? 'Print again' : 'Print'}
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
| `label` (zorunlu) | `string` |  | Kâğıtta ne olduğu, bir cümle. Ekran okuyucu yalnızca bunu okur. |
| `face` (zorunlu) | `PageFace` |  | İlk yüzde ne var? |
| `pages` | `number` | `1` | Kaç sayfa? Birden çoksa arkada ikinci kâğıdın kenarı görünür. |
| `size` | `'sm' \| 'md'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

### PageCard

Kesilecek kart.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `text` (zorunlu) | `string` |  | Karttaki kelime. |
| `word` | `'letter' \| 'apple' \| 'backpack' \| 'ball' \| 'bench' \| 'bicycle' \| 'boots' \| 'bottle' \| 'bread' \| 'bus' \| 'camera' \| 'cheese' \| 'clock' \| 'flower' \| 'hat' \| 'ice-cream' \| 'key' \| 'lamp' \| 'map' \| 'orange' \| 'suitcase' \| 'tea' \| 'ticket' \| 'umbrella'` |  | Kelimenin hazır çizimi: `ticket`. Markada bu çizim yoksa kartta yalnızca kelime yazar. |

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

<summary>PagePreview okur: 10 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `page-preview.behind` | 8 px | `ref.size.8` |
| `page-preview.edge` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `page-preview.height.sm` | 120 px | `ref.size.120` |
| `page-preview.height.md` | 240 px | `ref.size.240` |
| `page-preview.ink` | `#3a2462` | `text.on-scan` |
| `page-preview.line` | 2 px | `ref.size.2` |
| `page-preview.paper` | `#ffffff` | `surface.scan` |
| `page-preview.radius` | 4 px | `radius.inline` |
| `page-preview.soft` | 0.4 | `opacity.rest` |
| `page-preview.type` | Atkinson Hyperlegible Next 700, 18/1.5 | `type.body-strong` |

</details>

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr><tr><td><strong>WordCard</strong></td><td>Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında.</td><td><a href="word-card.md">word-card.md</a></td><td></td></tr><tr><td><strong>QRCode</strong></td><td>Telefonun kamerasıyla okunan kare kod: sınıfa katılmak ya da uygulamayı indirmek için.</td><td><a href="qrcode.md">qrcode.md</a></td><td></td></tr><tr><td><strong>Image</strong></td><td>Yerini baştan ayıran, gelmezse yerine ne olduğunu yazan görsel.</td><td><a href="image.md">image.md</a></td><td></td></tr></tbody></table>
