---
description: "Tofy'nin sözünü taşıyan, kuyruksuz ve sıcak renkli kutu."
icon: emblem
tone: page
keywords:
  - "SpeechBubble"
  - "konuşma balonu"
  - "Tofy"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SpeechBubble

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Tofy](grup-tofy.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=speech-bubble--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=speech-bubble--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 6 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/speech-bubble--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Tofy çocuğa bir şey söylerken: karşılama, ipucu, sıradaki adım.
- Ailenin ilk kurulum ekranında Tofy ile tanışırken.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Cevabın sonucu söylenecekse: [FeedbackBar](feedback-bar.md)
- Bir haber ya da uyarı verilecekse: [Banner](banner.md)
- Sözü Tofy söylemiyorsa: [Text](text.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speech-bubble/two-sentences-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speech-bubble/two-sentences-yap.png" alt="Yap: İki kısa cümle."></picture></figure>

{% hint style="success" %}
**Yap.** İki kısa cümle.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speech-bubble/two-sentences-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speech-bubble/two-sentences-yapma.png" alt="Yapma: Dört cümlelik açıklama."></picture></figure>

{% hint style="danger" %}
**Yapma.** Dört cümlelik açıklama.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Tofy uzun konuşursa çocuk sözü değil resmi izler. Uzun bilgi metinde durur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speech-bubble/next-to-character-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speech-bubble/next-to-character-yap.png" alt="Yap: Balon Tofy'nin hemen yanında."></picture></figure>

{% hint style="success" %}
**Yap.** Balon Tofy'nin hemen yanında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speech-bubble/next-to-character-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speech-bubble/next-to-character-yapma.png" alt="Yapma: Balon Tofy'den uzakta."></picture></figure>

{% hint style="danger" %}
**Yapma.** Balon Tofy'den uzakta.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kuyruk olmadığı için sözün sahibini yalnızca yakınlık anlatır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speech-bubble/only-character-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speech-bubble/only-character-yap.png" alt="Yap: Rapor bilgisi düz yazıyla."></picture></figure>

{% hint style="success" %}
**Yap.** Rapor bilgisi düz yazıyla.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speech-bubble/only-character-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speech-bubble/only-character-yapma.png" alt="Yapma: Rapor bilgisi balonda."></picture></figure>

{% hint style="danger" %}
**Yapma.** Rapor bilgisi balonda.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Balon bir karakterin sesidir. Bilgi balona girince kimin söylediği belirsizleşir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speech-bubble/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speech-bubble/parcalar.png" alt="SpeechBubble bileşeninin numaralı parçaları: 1 Söz"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Söz.** Paper renginde kutu. Kuyruğu yoktur, Tofy'nin 16 px yanında durduğu için sahibi bellidir.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Genişlik | Köşe | İç boşluk | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- | --- |
| **md** | 280 px | 20 px | 16 px | 20 px | 18 px kalın | Her ekranda |
| **lg** | 360 px | 20 px | 20 px | 24 px | 20 px kalın, yetişkinde 18 px kalın |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boylar** | `md` en çok 280 px, `lg` en çok 360 px. Kısa sözde kutu yazı kadar kalır. |
| **Tofy'nin yeri** | `side` Tofy'nin durduğu yandır: solda, sağda ya da altta. Balon o yandan çıkar. |
| **Aradaki boşluk** | `CharacterStage` karesinin yanlarında saydam pay vardır. `sm` Tofy yanında `Stack` boşluksuz yazılır, göze 16 px kalır. |
| **Dar kap** | Söz alt satıra iner. Tofy küçülmez, balon daralır. |
| **Yetişkin ekranı** | Yalnızca karşılama ve kurulumda kullanılır. Ayarlarda ve raporda kullanılmaz. |
| **Uzun metin** | Söz alt satıra iner ve balon uzar. Tofy en fazla iki kısa cümle söyler. |
| **Boş hâl** | Yoktur: söyleyecek sözü yoksa balon çizilmez. |
| **Hata hâli** | Tofy suçlamaz: yanlışta “Not yet” der ve yolu gösterir. Teknik hatayı Tofy anlatmaz. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Söz gelince** | Balon Tofy'nin yanından kısa bir yol kayarak belirir. | `motion.appear` `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="speech-bubble.css" %}
```css
/* Söz gelince */
.speech-bubble {
  transition:
    transform var(--tg-motion-appear),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: translateX(var(--tg-offset-enter));
  }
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

// Söz gelince
<Animated.View style={animate([{ from: { transform: [{ translateX: t.offset.enter }] }, to: { transform: [{ translateX: 0 }] } }, t.motion.appear], [fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- En fazla iki cümle, cümle başına sekiz kelime.
- Tofy emir vermez, birlikte yapmayı önerir.
- Dil ekranınkinden farklıysa `lang` verilir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Ready for Istanbul?* | *You must finish this city now!* |
| Yetişkin | *Hi! I travel with your child.* | *Welcome to our learning platform* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Tofy says: Ready for Istanbul?

- "Tofy says" yazısı görünmez, okuyucu sözün sahibini bununla öğrenir.
- Yanındaki Tofy'ye boş `alt` verilir, aynı şey iki kez anlatılmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SpeechBubbleExample.tsx" %}
```tsx
import { Button, SpeechBubble, Stack, CharacterStage } from '@tofygo/react';

export default function Example({ onStart }: { onStart?: () => void }) {
  return (
    <Stack gap="lg" align="stretch">
      <Stack direction="horizontal" gap="none" align="center">
        <CharacterStage motion="hello" size="sm" alt="" />
        <SpeechBubble size="lg">Ready for Istanbul?</SpeechBubble>
      </Stack>
      <Button onPress={onStart}>Continue</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SpeechBubbleExample.tsx" %}
```tsx
import { Button, SpeechBubble, Stack, CharacterStage } from '@tofygo/react-native';

export default function Example({ onStart }: { onStart?: () => void }) {
  return (
    <Stack gap="lg" align="stretch">
      <Stack direction="horizontal" gap="none" align="center">
        <CharacterStage motion="hello" size="sm" alt="" />
        <SpeechBubble size="lg">Ready for Istanbul?</SpeechBubble>
      </Stack>
      <Button onPress={onStart}>Continue</Button>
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
| `children` (zorunlu) | `string` |  | En fazla iki cümle, cümle başına sekiz kelime. |
| `side` | `'start' \| 'end' \| 'bottom'` | `'start'` | Karakterin durduğu taraf. Balon o yandan belirir. |
| `lang` | `'en' \| 'tr'` |  | Cümlenin dili. Ekran okuyucu doğru sesle okur. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLParagraphElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>SpeechBubble okur: 11 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `speech-bubble.fill` | açık `#fff4e0`, koyu `#3a2462` | `surface.record` |
| `speech-bubble.padding.md` | 16 px | `inner.lg` |
| `speech-bubble.padding.lg` | 20 px | `inner.xl` |
| `speech-bubble.padding-inline.md` | 20 px | `inner.xl` |
| `speech-bubble.padding-inline.lg` | 24 px | `space.md` |
| `speech-bubble.radius` | 20 px | `radius.control.lg` |
| `speech-bubble.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `speech-bubble.type.md` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `speech-bubble.type.lg` | çocuk Atkinson Hyperlegible Next 700, 20/1.3, yetişkin Atkinson Hyperlegible Next 700, 18/1.3 | `type.question` |
| `speech-bubble.width.md` | 280 px | `ref.size.280` |
| `speech-bubble.width.lg` | 360 px | `ref.size.360` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.appear` `motion.fade` `offset.enter`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="character-stage.md">character-stage.md</a></td><td></td></tr><tr><td><strong>HintButton</strong></td><td>İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu.</td><td><a href="hint-button.md">hint-button.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="feedback-bar.md">feedback-bar.md</a></td><td></td></tr></tbody></table>
