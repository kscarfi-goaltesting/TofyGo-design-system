---
description: "Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar."
icon: face-smile
tone: page
keywords:
  - "CharacterStage"
  - "ayı karakter sahne"
  - "mascot bear character animation lottie"
  - "Tofy"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# CharacterStage

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Tofy](grup-tofy.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 5 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/character-stage--belge) |

## Ne zaman kullanılır

- Karşılamada, boş ekranda, ipucunda ve gün sonunda.
- Cevapta, kutlamada ve çocuk konuşurken: FeedbackBar, Celebration ve SpeakButton onu kendisi getirir.
- Tam ekran anda bir pozla: elinde valiz ya da harita.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=character-stage--hello&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=character-stage--hello&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Bir şey bekleniyorsa: [Spinner](spinner.md)
- Bağlantı koptuysa: haritalı Tofy onun içindedir: [OfflineState](offline-state.md)
- Bir hata ya da silme uyarısı varsa: [Alert](alert.md)
- Tofy bir cümle söyleyecekse, yanına: [SpeechBubble](speech-bubble.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/character-stage/after-the-answer-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/character-stage/after-the-answer-yap.png" alt="Doğru: Tofy cevaptan sonra, çubukta."></picture></figure>

{% hint style="success" %}
**Doğru.** Tofy cevaptan sonra, çubukta.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/character-stage/after-the-answer-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/character-stage/after-the-answer-yapma.png" alt="Yanlış: Tofy şıkların yanında bekliyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Tofy şıkların yanında bekliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk Tofy’nin bakışından cevabı okumaya çalışır ve soruyu unutur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/character-stage/one-character-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/character-stage/one-character-yap.png" alt="Doğru: Ekranda tek Tofy."></picture></figure>

{% hint style="success" %}
**Doğru.** Ekranda tek Tofy.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/character-stage/one-character-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/character-stage/one-character-yapma.png" alt="Yanlış: Yan yana iki Tofy."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yan yana iki Tofy.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Tofy tektir ve yol arkadaşıdır. Kopyası olunca bir süse döner.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/character-stage/big-enough-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/character-stage/big-enough-yap.png" alt="Doğru: Tofy en az 96 px, tam boy."></picture></figure>

{% hint style="success" %}
**Doğru.** Tofy en az 96 px, tam boy.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/character-stage/big-enough-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/character-stage/big-enough-yapma.png" alt="Yanlış: Tofy bir rozet gibi yazının içinde."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Tofy bir rozet gibi yazının içinde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Küçük Tofy’nin yüzü okunmaz. Orada ikon daha çok şey anlatır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/character-stage/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/character-stage/parcalar.png" alt="CharacterStage bileşeninin numaralı parçaları: 1 Duran kare, 2 Hareket"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Duran kare.** Hareket inene kadar onun ilk duruşu, azaltılmış harekette en anlamlı karesi.
2. **Hareket.** Lottie. Bir kez oynar, sonra Tofy sakince nefes alır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Varsayılan |
| --- | --- | --- |
| **sm** | 128 px |  |
| **md** | 200 px | Her ekranda |
| **lg** | 320 px |  |
| **xl** | 640 px |  |
| **fill** | 960 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Tek hareket** | Aynı anda bir Tofy oynar. İkincisi varsa duran karede bekler. |
| **Beklerken** | Çizim inerken ve `delay` süresince Tofy hareketin başladığı duruşta durur. `peek-in` ve `pass-by` kenardan gelir: gelene kadar sahne boştur. |
| **Çocuk konuşurken** | Tofy çocuk konuşurken dinler: yüzü cevabı göstermez. `SpeakButton` onu mikrofonun yanına getirir, söz duyulunca götürür. |
| **Bitince** | Tofy bir tur nefes alır. `stamp`, `jump`, `peek-in` ve `pass-by` son karesinde kalır: basılan iz silinmez, Tofy’nin boyu sıçramaz. |
| **Dokununca** | Süren hareket hemen biter, `onEnd` çağrılır. `interactive` ise Tofy el sallar; ödülü ve sayacı yoktur. |
| **Okurken** | `paused` verilince durur. Ekrandan çıkınca ve sekme arkada kalınca da durur. |
| **Hata hâli** | Hareket inemezse en anlamlı karesi kalır ve `onEnd` yine çağrılır; uygulama beklemez. Yavaş ağda önce 4 KB’lık duran kare çizilir. |
| **Poz** | `pose` verilince Tofy elinde eşyasıyla durur: pasaport, kitap, kalem ya da şehrin simidi. `motion` da varsa önce o oynar. |
| **Boylar** | `sm` 128, `md` 200, `lg` 320, `xl` 640 px. `xl` tam ekran içindir: karenin saydam payı yer tutmaz, kısa ekranda küçülür. Kutlama, veda ve beklemede cümle ile butondan kalan yere sığar. Zıplayan Tofy’nin başı da kutunun içindedir, ekranın kenarında kesilmez. |
| **Kalan yer** | `fill` çizim ile yazının üst üste durduğu ekranda verilir. Tofy yazıdan ve butondan kalan yeri doldurur, onları aşağı itmez. Verilen poz da kabın enine kadar büyür. Kabı esnek bir dikey dizidir. |
| **Kenara basınca** | `grounded` verilince Tofy altındaki kartın ya da çubuğun üst kenarında durur, arada boşluk kalmaz. `xl` ve `fill` hep böyledir. `interactive` de verildiyse dokunma alanı ayaklarından 8 px yukarıda biter: alttaki karta basan parmak ona değmez. |
| **Dar kap** | Kabını aşmaz, oranını koruyarak küçülür. |
| **Uzun metin** | Yoktur: Tofy’nin sözü ayrı bir `SpeechBubble` içindedir. |
| **Boş hâl** | `motion` verilmezse Tofy durduğu yerde nefes alır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Ekran açılınca** | Verilen hareketi bir kez oynar, sonra bir tur nefes alır ve durur. | `delay.breath` |
| **Poz verildiyse, hareket bitince** | Tofy pozuna oturur ve orada kalır. | `motion.place` |
| **`playKey` değişince** | Aynı hareket yeniden oynar. | `delay.breath` |
| **Azaltılmış harekette** | En anlamlı kare belirir. `onEnd` yine çağrılır, uygulama beklemez. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="character-stage.css" %}
```css
/* Poz verildiyse, hareket bitince */
.character-stage__mark {
  animation: tg-settle var(--tg-motion-place) backwards;
}
```
{% endcode %}

{% code title="Bileşenle" %}
```tsx
<CharacterStage motion="hello" playKey={count} />
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { CharacterStage, animate, settleFrom, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Ekran açılınca
<CharacterStage motion="hello" playKey={count} />

// Poz verildiyse, hareket bitince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place])} />

// playKey değişince
<CharacterStage motion="hello" playKey={count} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Tofy kısa konuşur ve suçlamaz.
- Alt metin duruşu tek cümleyle anlatır.
- Tofy çocuğu geri çağırmaz, üzülmez, kıskandırmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Hi! I’m Tofy.* | *Tofy is sad because you left.* |
| Yetişkin | *Tofy gülümseyerek el sallıyor.* | *maskot.json* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Tofy smiles and waves, image
>
> Tofy holds out a purple passport, image
>
> Say hi to Tofy, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | `interactive` ise Tofy’ye selam verdirir. |

- Süs olan yerde `alt=""` verin, okuyucu atlasın.
- Kendiliğinden başlayan hareket beş saniyeyi geçmez.
- Saniyede üçten fazla parlama yoktur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="CharacterStageExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, Stack, Surface, CharacterStage } from '@tofygo/react';

export default function Example() {
  const [greeted, setGreeted] = useState(false);
  return (
    <Surface tone="welcome" rounded>
      <Stack align="center" gap="sm">
        <CharacterStage motion="hello" onEnd={() => setGreeted(true)} />
        <Heading level={2}>Hi! I’m Tofy.</Heading>
        <Button>{greeted ? 'Open it' : 'Hi, Tofy!'}</Button>
      </Stack>
    </Surface>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="CharacterStageExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, Stack, Surface, CharacterStage } from '@tofygo/react-native';

export default function Example() {
  const [greeted, setGreeted] = useState(false);
  return (
    <Surface tone="welcome" rounded>
      <Stack align="center" gap="sm">
        <CharacterStage motion="hello" onEnd={() => setGreeted(true)} />
        <Heading level={2}>Hi! I’m Tofy.</Heading>
        <Button>{greeted ? 'Open it' : 'Hi, Tofy!'}</Button>
      </Stack>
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
| `motion` | `'hello' \| 'peek-in' \| 'breathe' \| 'listen' \| 'speak' \| 'point' \| 'correct' \| 'not-yet' \| 'think' \| 'found' \| 'stamp' \| 'high-five' \| 'jump' \| 'walk' \| 'pass-by' \| 'rest'` |  | On altı hareketten biri. Hangisinin nerede kullanıldığı hareket sayfasında yazar. Yalnızca `pose` verilirse gerekmez. |
| `pose` | `'istanbul' \| 'london' \| 'new-york' \| 'tokyo' \| 'welcome' \| 'loading' \| 'offline' \| 'empty' \| 'reading' \| 'writing' \| 'sign'` |  | Elinde pasaport, valiz ya da haritayla, ya da oturup beklerken. `motion` da verilirse önce hareket oynar, sonra karakter bu pozda kalır. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'fill'` | `'md'` | 128, 200, 320 ya da 640 px'lik kare. `xl` tam ekran içindir: saydam pay yer tutmaz, kısa ekranda küçülür. `fill` alt alta dizide başlık ve butondan kalan yeri alır: figür oraya sığan en büyük boydadır, ayakları alt kenara basar. |
| `grounded` | `boolean` |  | Karakter altındaki kartın ya da çubuğun kenarına basar: karenin saydam payı yer tutmaz. `xl` ve `fill` hep böyledir. |
| `playKey` | `string \| number` |  | Aynı hareketi yeniden oynatmak için değiştirilir. |
| `paused` | `boolean` |  | Çocuk okurken `true`: duran kare görünür. |
| `delay` | `number` |  | Hareketten önce arayüzün bitmesi beklenir, milisaniye. |
| `alt` | `string` |  | Duruşu anlatan bir cümle. Verilmezse hazır cümle okunur. Süsse boş dizgi verilir. |
| `interactive` | `boolean` |  | Karaktere dokununca selam verir. Yalnızca soru ve şık olmayan ekranda. Ödülü ve sayacı yoktur. |
| `onEnd` | `(motion: CharacterMotion) => void` |  | Hareket bitince adıyla çalışır. |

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

<summary>CharacterStage okur: 9 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `character-stage.share.narrow` | 1 |  |
| `character-stage.share.wide` | 0.87 |  |
| `character-stage.size.fill` | 960 px | `ref.size.960` |
| `character-stage.size.sm` | 128 px | `ref.size.128` |
| `character-stage.size.md` | 200 px | `ref.size.200` |
| `character-stage.size.lg` | 320 px | `ref.size.320` |
| `character-stage.size.xl` | 640 px | `ref.size.640` |
| `character-stage.tallest.narrow` | 0.48 |  |
| `character-stage.tallest.wide` | 0.496 |  |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.focus` `motion.fade` `motion.place` `radius.card` `scale.pressed` `space.xs`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SpeechBubble</strong></td><td>Tofy'nin sözünü taşıyan, kuyruksuz ve sıcak renkli kutu.</td><td><a href="speech-bubble.md">speech-bubble.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="feedback-bar.md">feedback-bar.md</a></td><td></td></tr><tr><td><strong>SpeakButton</strong></td><td>Çocuğun konuşmasını dinleyen büyük mikrofon butonu.</td><td><a href="speak-button.md">speak-button.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td></td></tr><tr><td><strong>HintButton</strong></td><td>İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu.</td><td><a href="hint-button.md">hint-button.md</a></td><td></td></tr></tbody></table>
