---
description: "Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime."
icon: align-left
tone: record
keywords:
  - "Text"
  - "yazı metin paragraf gövde"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Text

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=text--body&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=text--body&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 7 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/text--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Okunacak her cümle için.
- Öğretilen kelimeyi büyük ve kalın göstermek için: `word`.
- Bir alanın altına kısa bilgi yazmak için: `helper`.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Ekranın ya da kartın adıysa: [Heading](heading.md)
- Dokununca bir yere götürüyorsa: [Link](link.md)
- Ad ve değer eşleşecekse: [DescriptionList](description-list.md)
- Tofy söylüyorsa: [SpeechBubble](speech-bubble.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/text/soft-is-extra-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/text/soft-is-extra-yap.png" alt="Yap: Yapılacak iş koyu, ek bilgi soluk."></picture></figure>

{% hint style="success" %}
**Yap.** Yapılacak iş koyu, ek bilgi soluk.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/text/soft-is-extra-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/text/soft-is-extra-yapma.png" alt="Yapma: Yapılacak iş soluk yazılmış."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yapılacak iş soluk yazılmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Soluk yazı "istersen oku" der. Önemli cümle orada kaybolur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/text/word-stands-out-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/text/word-stands-out-yap.png" alt="Yap: Öğretilen kelime büyük, örneği altında."></picture></figure>

{% hint style="success" %}
**Yap.** Öğretilen kelime büyük, örneği altında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/text/word-stands-out-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/text/word-stands-out-yapma.png" alt="Yapma: Öğretilen kelime cümlenin içinde kaybolmuş."></picture></figure>

{% hint style="danger" %}
**Yapma.** Öğretilen kelime cümlenin içinde kaybolmuş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk o ekranda bir kelime öğrenir. Onu aramadan bulmalı.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/text/one-idea-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/text/one-idea-yap.png" alt="Yap: Her cümlede tek iş."></picture></figure>

{% hint style="success" %}
**Yap.** Her cümlede tek iş.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/text/one-idea-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/text/one-idea-yapma.png" alt="Yapma: Üç iş tek cümlede."></picture></figure>

{% hint style="danger" %}
**Yapma.** Üç iş tek cümlede.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İngilizceyi yeni öğrenen biri uzun cümlenin başını sonuna gelince unutur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/text/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/text/parcalar.png" alt="Text bileşeninin numaralı parçaları: 1 Yazı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Yazı.** Atkinson Hyperlegible Next. Harfleri birbirine benzemez: l, I ve 1 ayırt edilir.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yazı | Varsayılan |
| --- | --- | --- |
| **word** | 36 px kalın |  |
| **question** | 20 px kalın, yetişkinde 18 px kalın |  |
| **body** | 18 px | Her ekranda |
| **label** | 18 px kalın |  |
| **helper** | 15 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Yazı kabına sarılır, harfler küçülmez. Çok uzun kelime gerekirse bölünür. Öğretilen kelime (`word`) bölünmez, küçülür. |
| **Geniş kap** | Satır okunur uzunlukta kalır, ekranın sonuna kadar gitmez. |
| **Büyük yazı ayarı** | Telefonun ya da tarayıcının yazı boyu büyüyünce yazı da büyür, içinde durduğu kutu uzar. |
| **Cümlenin içi** | Vurgulanan parça da `Text`tir ve boyunu cümleden alır. Web’de `as="span"` ister. |
| **Kesilen metin** | `maxLines` fazlasını üç noktayla keser. Tamamı başka bir yerde okunabilmelidir. |
| **Uzun metin** | Alt satıra iner ve kutusu uzar. Yalnızca `maxLines` verilirse kesilir. |
| **Boş hâl** | Yoktur: yazı yoksa bileşen de konmaz. |
| **Hata hâli** | Yoktur: yalnızca okunur. Sonuç rengi gerekiyorsa `Alert` ya da alanın mesajı kullanılır. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Çocuk cümlesi en çok 8, ebeveyn 18, öğretmen 22 kelimedir.
- Önce yapılacak iş, sonra açıklaması gelir.
- Çocuk ekranında en çok bir ünlem bulunur.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Listen and pick the picture.* | *Listen very carefully before you choose your answer!* |
| Yetişkin | *Bu hafta 12 kelime çalışıldı.* | *Kelime ediniminde üstün performans sergilendi.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Listen and pick the picture.

- En küçük yazı 15 px, metin 18 px’tir.
- Türkçe ekrandaki İngilizce kelimeye `lang="en"` ver. Yoksa okuyucu onu Türkçe gibi söyler.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="TextExample.tsx" %}
```tsx
import { Card, Stack, Text } from '@tofygo/react';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs">
        <Text size="word" lang="en">
          suitcase
        </Text>
        <Text lang="en">My suitcase is blue.</Text>
        <Text size="helper" tone="soft" lang="tr">
          bavul
        </Text>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="TextExample.tsx" %}
```tsx
import { Card, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs">
        <Text size="word" lang="en">
          suitcase
        </Text>
        <Text lang="en">My suitcase is blue.</Text>
        <Text size="helper" tone="soft" lang="tr">
          bavul
        </Text>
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
| `children` (zorunlu) | `ReactNode` |  | Metnin kendisi. Başlık için Heading, form alanının adı için alanın `label` değeri kullanılır. |
| `size` | `'word' \| 'question' \| 'body' \| 'label' \| 'helper'` | `'body'` | `word` öğretilen kelime, `question` soru cümlesi, `body` metin, `label` alan adı, `helper` yardımcı metin. Cümlenin içinde verilmezse cümlenin boyunu alır. |
| `strong` | `boolean` |  | Kalın yazar. `word`, `question` ve `label` zaten kalındır. |
| `tone` | `'default' \| 'soft'` | `'default'` | `soft` yardımcı bilgidir. Önemli bilgi `soft` yazılmaz. |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | `start` okunan metin, `center` tek başına duran kısa söz, `end` alt alta duran sayılar içindir. |
| `lang` | `'en' \| 'tr'` |  | Yazının dili sayfanın dilinden farklıysa verilir. Türkçe ekrandaki İngilizce kelimede her zaman verilir. |
| `maxLines` | `number` |  | Bu kadar satırdan sonrası kesilir. Kesilen yazının tamamı başka bir yerde okunabilmelidir. |
| `as` | `'p' \| 'span' \| 'div' \| 'strong' \| 'em'` |  | HTML öğesi. Cümlenin içindeki parça için `span`: boyunu cümleden alır. Yalnızca React. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<TextStyle>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

Doğrudan okuduğu anlamsal değerler: `measure` `text.soft` `type.body` `type.body-strong` `type.helper` `type.helper-strong` `type.label` `type.question` `type.word`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="heading.md">heading.md</a></td><td></td></tr><tr><td><strong>Link</strong></td><td>Başka bir sayfaya ya da belgeye götürür.</td><td><a href="link.md">link.md</a></td><td></td></tr><tr><td><strong>DescriptionList</strong></td><td>Bir kaydın bilgilerini ad ve değer çiftleri olarak dizer.</td><td><a href="description-list.md">description-list.md</a></td><td></td></tr><tr><td><strong>SpeechBubble</strong></td><td>Tofy'nin sözünü taşıyan, kuyruksuz ve sıcak renkli kutu.</td><td><a href="speech-bubble.md">speech-bubble.md</a></td><td></td></tr></tbody></table>
