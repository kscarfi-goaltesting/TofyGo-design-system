---
description: "Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir."
icon: circle-question
tone: brand
keywords:
  - "FeedbackBar"
  - "geri bildirim doğru cevap henüz değil"
  - "correct not yet result feedback quiz check"
  - "Soru"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# FeedbackBar

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Soru](grup-soru.md) | React ve React Native | Çocuk | [Storybook'ta 7 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/feedback-bar--belge) |

## Ne zaman kullanılır

- Çocuk bir soruyu cevaplayınca, her seferinde.
- İpucu ya da cevap gösterilecekse.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=feedback-bar--correct&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=feedback-bar--correct&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Görev ya da şehir bittiyse: [Celebration](celebration.md)
- Kısa bir haber verilecekse: [Toast](toast.md)
- Bağlantı koptuysa: [OfflineState](offline-state.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/feedback-bar/say-next-step-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/feedback-bar/say-next-step-yap.png" alt="Doğru: &quot;Not yet. Listen once more.&quot; ve Listen."></picture></figure>

{% hint style="success" %}
**Doğru.** "Not yet. Listen once more." ve Listen.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/feedback-bar/say-next-step-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/feedback-bar/say-next-step-yapma.png" alt="Yanlış: &quot;Wrong!&quot; ve yalnızca Next."></picture></figure>

{% hint style="danger" %}
**Yanlış.** "Wrong!" ve yalnızca Next.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Suçlayan söz çocuğu durdurur. Sıradaki iş yazınca yeniden dener.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/feedback-bar/quiet-hint-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/feedback-bar/quiet-hint-yap.png" alt="Doğru: İpucu kısa ve cevabı söylemiyor."></picture></figure>

{% hint style="success" %}
**Doğru.** İpucu kısa ve cevabı söylemiyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/feedback-bar/quiet-hint-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/feedback-bar/quiet-hint-yapma.png" alt="Yanlış: İpucu cevabın kendisi."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İpucu cevabın kendisi.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İpucu bir kapı açar, içeriyi göstermez. Çocuk kendisi bulunca öğrenir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/feedback-bar/one-praise-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/feedback-bar/one-praise-yap.png" alt="Doğru: Sade bir &quot;Yes!&quot;."></picture></figure>

{% hint style="success" %}
**Doğru.** Sade bir "Yes!".
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/feedback-bar/one-praise-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/feedback-bar/one-praise-yapma.png" alt="Yanlış: Her doğruda büyük övgü."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Her doğruda büyük övgü.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Büyük söz yirmi soruda değerini yitirir. Kutlama görev sonuna saklanır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/feedback-bar/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/feedback-bar/parcalar.png" alt="FeedbackBar bileşeninin numaralı parçaları: 1 Tofy, 2 Sonuç, 3 Açıklama, 4 Ana buton"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Tofy.** Cevaptan önce görünmez. Çubuğun arkasından çıkar, böylece büyür ama çubuğu büyütmez ve sözden yer almaz.
2. **Sonuç.** Bir ikon ve bir cümle. Zemin beyaz kalır, renk ikondadır.
3. **Açıklama.** İsteğe bağlı. Kısa ipucu burada yazar.
4. **Ana buton.** İlk andan çalışır. Odak kendiliğinden buraya gelir.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Sıra** | Önce şıkkın rengi, sonra işareti, sonra bu çubuk, en son Tofy. Hiçbiri çocuğu bekletmez. |
| **Dokununca** | Ekrana dokunmak süren hareketi son hâline getirir. Sonraki soruya yalnızca buton geçirir. |
| **Tofy’nin boyu** | Gövdesi çubuğun arkasındadır, başı ve omuzları üstünde görünür. Ekran yükseldikçe büyür. 640 px’lik kısa telefonda yalnız gözleri görünür: üstündeki şıkkın kelimesini örtmez. 600 pikselden geniş kapta satırın yanındaki boş yere geçer. |
| **Dar kap** | Buton sözün altına iner ve satırı doldurur. Söz satırın tamamını alır. Geniş kapta buton sağda durur. |
| **Yatay telefon** | Ekran 600 pikselden alçaksa çubuk tek satıra iner ve incelir. Basılan şık çubuğun üstünde görünür kalır. |
| **Örtmemek** | Basılan şık görünüyorsa ekran kımıldamaz. Çubuğun ya da Tofy’nin arkasında kalıyorsa üstüne çıkar. Web’de çubuk kayan kaba kendi boyu kadar pay bırakır. Native’de içerik kısalır, `SafeAreaScreen` basılan şıkkı görünür tutar. İşi biten mikrofon için ekran kaymaz, örtülen mikrofon solar. |
| **Büyük yazı** | Söz satırın tamamını kullanır, kelime kelime inmez. Web’de çubuk ekranın yarısını geçerse yapışmaz, sayfanın sonunda durur ve ekran ona kayar. |
| **İpucu** | İki yol var. İpucu tek cümleyse `message` ile çubukta yazar, buton "Try again" olur. `message` verilmezse buton "Show a hint" der ve ekran HintButton’ı açar. |
| **Sesi olmayan soru** | `hasAudio={false}` verilir. Çubuk "Not yet. Look once more." yazar, buton "Try again" olur. |
| **Aynı sonuç** | Art arda iki "henüz değil" gelirse `playKey` değiştirilir. Çubuk ve ses baştan başlar. |
| **Kapanınca** | Aşağı iner. Odak, geldiği şıkka döner. |
| **Uzun metin** | Söz alt satıra iner ve çubuk uzar. İçerik onun kadar yukarı çıkar. |
| **Boş hâl** | `kind={null}` iken çubuk çizilmez ve yer kaplamaz. Şıklar ekranın ortasında duruyorsa ya da kalan yeri dolduruyorsa `keepSpace` verilir: çubuğun boyu baştan ayrılır, gelince hiçbir şey kıpırdamaz. |
| **Hata hâli** | Yanlış cevabın dili budur: “Not yet. Listen once more.” ve bir iş. Suçlayan söz yoktur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Gelirken** | Çubuk alttan kayar. | `delay.answer` `motion.slide` `motion.fade` |
| **Çubuk durunca** | Tofy arkasından yükselir, başını sallar ya da patisini uzatır. Bir kez. | `motion.open` `budget.correct` `budget.not-yet` |
| **Kapanırken** | Belirdiğinden hızlı çekilir. | `motion.close` |
| **Azaltılmış harekette** | Çubuk kaymadan belirir, Tofy tek karede durur. Ses onlarla birlikte başlar. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="feedback-bar.css" %}
```css
/* Gelirken */
.feedback-bar {
  animation:
    tg-slide-up var(--tg-motion-slide) backwards,
    tg-fade var(--tg-motion-fade) backwards;
  animation-delay: var(--tg-delay-answer);
}

/* Çubuk durunca */
.feedback-bar__panel {
  animation: tg-rise var(--tg-motion-open) backwards;
}

/* Kapanırken */
.feedback-bar[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}
```
{% endcode %}

{% code title="Bileşenle" %}
```tsx
<CharacterStage motion="correct" playKey={count} />
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { CharacterStage, animate, fade, rise, slideUp, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Gelirken
<Animated.View style={animate([slideUp, t.motion.slide, { delay: t.delay.answer }], [fade, t.motion.fade, { delay: t.delay.answer }])} />

// Çubuk durunca
<Animated.View style={animate([rise(t.offset.enter), t.motion.open])} />

<CharacterStage motion="correct" playKey={count} />

// Kapanırken
<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Hazır cümleler yeter. Değiştirirseniz en çok sekiz kelime.
- "Wrong", "fail" ve "lost" yazılmaz.
- Ünlem yalnızca doğruda ve bir tanedir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Not yet. Listen once more.* | *Wrong answer! Try harder.* |
| Çocuk | *Yes! That’s the one.* | *Perfect! You are a genius!!!* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Not yet. Listen once more.
>
> Listen, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | Odak butonda olduğu için sıradaki işi başlatır. |
| <kbd>Shift + Tab</kbd> | Şıklara geri döner. |

- Sonuç bir kez duyurulur. Duyuru söylendikten sonra silinir, gezinirken aynı cümle ikinci kez okunmaz.
- Şıkta basılı tutulan Enter çubuğun butonuna basmaz.
- Tofy süstür, okuyucu atlar. Söylediği her şey yazıda da vardır.
- Sesin karşılığı ekranda hep görünür.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="FeedbackBarExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, FeedbackBar, Stack } from '@tofygo/react';

export default function Example() {
  const [answered, setAnswered] = useState(false);
  return (
    <Stack gap="none">
      <Stack padding="md">
        <Button variant="secondary" onPress={() => setAnswered(true)}>
          Answer the question
        </Button>
      </Stack>
      <FeedbackBar kind={answered ? 'correct' : null} message="A cat says “meow”." onAction={() => setAnswered(false)} />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="FeedbackBarExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, FeedbackBar, Stack } from '@tofygo/react-native';

export default function Example() {
  const [answered, setAnswered] = useState(false);
  return (
    <Stack gap="none">
      <Stack padding="md">
        <Button variant="secondary" onPress={() => setAnswered(true)}>
          Answer the question
        </Button>
      </Stack>
      <FeedbackBar kind={answered ? 'correct' : null} message="A cat says “meow”." onAction={() => setAnswered(false)} />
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
| `kind` (zorunlu) | `'correct' \| 'not-yet' \| 'hint' \| 'revealed'` |  | Hangi sonuç. `null` ise çubuk kapalıdır. |
| `onAction` (zorunlu) | `() => void` |  | Buton ilk andan çalışır, hareketin bitmesi beklenmez. |
| `title` | `string` |  | Verilmezse duruma göre gelir: "Yes!", "Not yet. Listen once more." |
| `message` | `string` |  | İpucu ya da kısa açıklama. En fazla sekiz kelime. İpucu `HintButton` içinde açılacaksa verilmez. |
| `actionLabel` | `string` |  | Butonun yazısı. Verilmezse duruma göre "Next", "Listen", "Show a hint" ya da "Try again". |
| `hasAudio` | `boolean` | `true` | Sorunun sesi var mı? `false` ise "Not yet. Look once more." yazar ve buton "Try again" olur. |
| `playKey` | `string \| number` |  | Aynı sonuç arka arkaya gelirse değişir: `flow.attempts`. Çubuk ve ses baştan başlar. |
| `character` | `boolean` | `true` | Karakter görünmesin istenirse `false`. |
| `keepSpace` | `boolean` | `false` | Kapalıyken de yerini tutar. Şıklar ekranın ortasında duruyorsa ya da kalan yeri dolduruyorsa verilir: çubuk gelince yerlerinden oynamazlar. |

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

<summary>FeedbackBar okur: 21 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `character-stage.size.sm` | 128 px | `ref.size.128` |
| `feedback-bar.border` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `feedback-bar.character.free` | 360 px | `ref.size.360` |
| `feedback-bar.character.free-share` | 0.5 |  |
| `feedback-bar.character.peek.behind` | 0.6 |  |
| `feedback-bar.character.peek.beside` | 0.75 |  |
| `feedback-bar.character.peek-from` | 640 px | `ref.size.640` |
| `feedback-bar.character.peek-least` | 48 px | `ref.size.48` |
| `feedback-bar.character.peek-share` | 0.3 |  |
| `feedback-bar.character.rise` | 192 px | `ref.size.192` |
| `feedback-bar.character.room` | 56 px | `size.control.lg` |
| `feedback-bar.character.share.beside` | 0.36 |  |
| `feedback-bar.character.size.beside` | 320 px | `character-stage.size.lg` |
| `feedback-bar.character.size.narrow` | 240 px | `ref.size.240` |
| `feedback-bar.character.size.wide` | 320 px | `character-stage.size.lg` |
| `feedback-bar.fill` | açık `#ffffff`, koyu `#3a2462` | `surface.raised` |
| `feedback-bar.gap` | 16 px | `space.sm` |
| `feedback-bar.padding` | 24 px | `space.md` |
| `feedback-bar.padding-short` | 16 px | `space.sm` |
| `feedback-bar.radius` | 24 px | `radius.card` |
| `feedback-bar.text-width` | 160 px | `ref.size.160` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.answer` `layer.sticky` `line-width.divider` `motion.close` `motion.fade` `motion.open` `motion.slide` `size.content.default` `size.content.narrow` `size.control.lg` `size.icon.md` `space.xs` `space.md` `text.default` `type.body` `type.card.narrow`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="answer-group.md">answer-group.md</a></td><td></td></tr><tr><td><strong>HintButton</strong></td><td>İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu.</td><td><a href="hint-button.md">hint-button.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td></td></tr><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="character-stage.md">character-stage.md</a></td><td></td></tr></tbody></table>
