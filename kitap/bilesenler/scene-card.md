---
description: "Konuşmanın geçtiği yer: şehrin sahnesi, konuşan komşu ve dinle butonu."
icon: circle-question
tone: brand
keywords:
  - "SceneCard"
  - "sahne kartı konuşmanın geçtiği yer konuşan komşu"
  - "scene place speaker listening dialogue picture"
  - "Soru"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SceneCard

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Soru](grup-soru.md) | React ve React Native | Çocuk | [Storybook'ta 9 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/scene-card--belge) |

## Ne zaman kullanılır

- Dinleme sorusunun üstünde: çocuk kimi, nerede dinlediğini görür.
- Bir konuşmadan birkaç soru sorulurken. Soru değişir, sahne kalır.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=scene-card--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=scene-card--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Çocuk cevabı resme bakarak bulacaksa: [LearningImage](learning-image.md)
- Nesneler sahnenin içinde aranacaksa: [HiddenObject](hidden-object.md)
- Yalnızca soru cümlesi okunacaksa: [QuestionHeader](question-header.md)
- Sesin süresi ve hızı da görünecekse: [AudioPlayer](audio-player.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scene-card/no-clue-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scene-card/no-clue-yap.png" alt="Doğru: Komşunun elinde cevap yok."></picture></figure>

{% hint style="success" %}
**Doğru.** Komşunun elinde cevap yok.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scene-card/no-clue-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scene-card/no-clue-yapma.png" alt="Yanlış: Soru şemsiyeyi soruyor, komşu şemsiye tutuyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Soru şemsiyeyi soruyor, komşu şemsiye tutuyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Resim cevabı gösterirse çocuk dinlemez, bakar. Konuşanı seçerken eline ve başına bakın.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scene-card/same-place-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scene-card/same-place-yap.png" alt="Doğru: Aynı konuşmanın iki sorusunda sahne aynı."></picture></figure>

{% hint style="success" %}
**Doğru.** Aynı konuşmanın iki sorusunda sahne aynı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scene-card/same-place-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scene-card/same-place-yapma.png" alt="Yanlış: Her soruda başka bir şehir."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Her soruda başka bir şehir.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sahne konuşmanın yeridir. Değişirse çocuk yeni bir konuşma başladı sanır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scene-card/one-button-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scene-card/one-button-yap.png" alt="Doğru: Dinle butonu kartta."></picture></figure>

{% hint style="success" %}
**Doğru.** Dinle butonu kartta.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scene-card/one-button-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scene-card/one-button-yapma.png" alt="Yanlış: Kartta da soruda da dinle butonu var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kartta da soruda da dinle butonu var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İkisi aynı sesi çalar. Çocuk hangisine basacağını düşünmez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scene-card/no-character-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scene-card/no-character-yap.png" alt="Doğru: Kartta yalnızca şehrin komşusu var."></picture></figure>

{% hint style="success" %}
**Doğru.** Kartta yalnızca şehrin komşusu var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scene-card/no-character-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scene-card/no-character-yapma.png" alt="Yanlış: Komşunun yanında Tofy de duruyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Komşunun yanında Tofy de duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Tofy cevaptan önce görünmez. İki yüz olursa çocuk kimi dinleyeceğini bilemez.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/scene-card/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/scene-card/parcalar.png" alt="SceneCard bileşeninin numaralı parçaları: 1 Sahne, 2 Konuşan, 3 Ses, 4 Oyuk, 5 Dinle butonu"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Sahne.** Şehrin çizimi. Yeri çizim gelmeden ayrılır, sayfa zıplamaz.
2. **Konuşan.** Sağda duran komşu. Ses çalarken bir adım öne çıkar.
3. **Ses.** Konuşanın yanındaki dalga. Yalnızca ses çalarken görünür.
4. **Oyuk.** Butonun oturduğu boşluk. Zeminin rengindedir, buton çizimin üstüne binmez.
5. **Dinle butonu.** Konuşmayı baştan çalar. Ses verilmezse oyuğuyla birlikte çizilmez.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Ses** | `audio` dosyanın yeridir, kart kendisi çalar. Telefonda `require` de olur. |
| **Çubukla aynı ses** | Çubuktaki “Listen” aynı sesi çalacaksa `audio` yerine `useAudio` sonucu verilir. Hangi butona basılırsa basılsın komşu konuşur. |
| **Kendi çalıcınız** | Sesi başka bir çalıcı çalıyorsa `onListen` ve `playing` verilir. |
| **Üç boy** | `lg` sahnenin tamamıdır. `md` alçaktır, göğün üstü ve yerin altı kırpılır. `fill` telefon içindir: `Stack grow` içinde sorudan ve şıklardan kalan yeri alır. Uzun telefonda 4:3’e kadar uzar, yanları kırpılır. Yer iyice azalınca resim dinle butonunun yanına geçer. |
| **Yeni soru** | Kartı ScreenTransition’ın dışına koyun. Soru değişirken sahne ve konuşan yerinde kalır. |
| **Dar kap** | Kart 240 px’ten darsa resim çekilir, dinle butonu kalır. Sınır yazıyla büyür: %200 yazıda telefonda yer şıklara kalır. |
| **Uzun metin** | Kartta yazı durmaz. Tek cümlesi ses hatasıdır, o da kartın altında alt satıra iner. |
| **Boş hâl** | Konuşan verilmezse kart yeri ve sesi gösterir. Marka şehri çizmemişse yalnızca buton kalır; ekran bunu `hasScene` ile önceden bilir. |
| **Hata hâli** | Ses gelmezse buton bunu kartın altında söyler ve dokununca yeniden dener. Buton yerinden oynamaz. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Ses başlayınca** | Konuşan ağırca 1,12 katına büyür, ayağı yerden kalkmaz. Dalga yanında belirir. | `motion.lift` `motion.fade` |
| **Ses durunca** | Konuşan hızla eski boyuna iner, dalga silinir. | `motion.press-in` `motion.fade` |
| **Azaltılmış harekette** | Konuşan büyümez. Çaldığını dalga gösterir. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="scene-card.css" %}
```css
/* Ses başlayınca */
.scene-card__picture {
  transition: transform var(--tg-motion-press-in);
}

.scene-card[data-lifted] .scene-card__picture {
  transform: scale(var(--tg-scale-lifted));
  transition: transform var(--tg-motion-lift);
}

.scene-card__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Ses durunca */
.scene-card:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.scene-card__mark[data-closing] {
  animation: tg-fade-out var(--tg-motion-fade) forwards;
}

/* Azaltılmış harekette */
.scene-card {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, fadeOut, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Ses başlayınca
<Animated.View
  style={[
    { transform: [{ scale: lifted ? t.scale.lifted : 1 }] },
    transition(lifted ? t.motion.lift : t.motion.pressIn, 'transform'),
  ]}
/>

<Animated.View style={animate([fade, t.motion.fade])} />

// Ses durunca
<Animated.View
  style={[
    { transform: [{ translateY: pressed ? t.offset.press : 0 }] },
    transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform'),
  ]}
/>

<Animated.View style={animate([fadeOut, t.motion.fade])} />

// Azaltılmış harekette
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- `alt` verirseniz önce yeri, sonra kimin ne yaptığını yazın.
- Konuşmanın konusunu ve cevabını yazmayın.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Cairo: A woman counts coins at the market.* | *A woman talks about a school trip.* |
| Çocuk | *Listen to the talk* | *Play audio* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Cairo: A woman counts coins at the market., image
>
> Listen to the talk, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter ya da Boşluk</kbd> | Dinle butonundayken konuşmayı baştan çalar. |

- Sahne bilgidir: okuyucu kimin nerede olduğunu tek cümlede söyler. Evler, vapur ve dalga ayrıca okunmaz.
- Dar kapta resim çekilir, cümlesi okuyucuya kalır.
- Okuma sırası önce yer, sonra dinle butonu, sonra sorudur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SceneCardExample.tsx" %}
```tsx
import { AnswerGroup, QuestionHeader, SceneCard, Stack } from '@tofygo/react';

export default function Example({ onResult }: { onResult?: (isCorrect: boolean) => void }) {
  return (
    <Stack gap="md" align="stretch">
      <SceneCard city="cairo" speaker="woman-at-market" audio="/audio/at-the-market.mp3" />
      <QuestionHeader>What does she buy?</QuestionHeader>
      <AnswerGroup
        label="What does she buy?"
        options={[
          { value: 'dates', label: 'A bag of dates' },
          { value: 'scarf', label: 'A warm scarf' },
        ]}
        answer="dates"
        onResult={(_attempts, correct) => onResult?.(correct)}
      />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SceneCardExample.tsx" %}
```tsx
import { AnswerGroup, QuestionHeader, SceneCard, Stack } from '@tofygo/react-native';

export default function Example({ onResult }: { onResult?: (isCorrect: boolean) => void }) {
  return (
    <Stack gap="md" align="stretch">
      <SceneCard city="cairo" speaker="woman-at-market" audio={require('./audio/at-the-market.mp3')} />
      <QuestionHeader>What does she buy?</QuestionHeader>
      <AnswerGroup
        label="What does she buy?"
        options={[
          { value: 'dates', label: 'A bag of dates' },
          { value: 'scarf', label: 'A warm scarf' },
        ]}
        answer="dates"
        onResult={(_attempts, correct) => onResult?.(correct)}
      />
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
| `city` (zorunlu) | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo'` |  | Konuşmanın geçtiği şehir. Marka o şehri çizmemişse yalnızca dinle butonu kalır; ekran bunu `hasScene(city)` ile önceden bilir. |
| `speaker` | `'child-on-bicycle' \| 'father-and-child' \| 'girl-with-umbrella' \| 'grandfather-reading' \| 'grandmother-with-flowers' \| 'teen-with-ball' \| 'woman-at-market' \| 'woman-with-bread'` |  | Konuşan komşu. Verilmezse ya da marka onu çizmemişse yalnızca yer görünür. Elindeki ve başındaki cevabı göstermez. |
| `audio` | `AudioSource \| SharedAudio` |  | Konuşmanın sesi: dosyanın yeri ya da `useAudio`'nun verdiği ses. Verilirse dinle butonu çıkar. |
| `onListen` | `() => void` |  | Butona basılınca. Sesi uygulama kendi çalıcısıyla çalıyorsa `playing` ile birlikte verilir. |
| `playing` | `boolean` |  | Uygulama sesi çalarken `true`. |
| `alt` | `string` |  | Kim, nerede: ekran okuyucunun cümlesi. Verilmezse çizimin kendi anlatımı okunur. O cümle cevabı söylüyorsa sizinki verilir. |
| `size` | `'md' \| 'lg' \| 'fill'` | `'lg'` | Boy. `lg` sahnenin tamamını gösterir (16:9). `md` alçaktır (5:2). `fill` telefonda sorudan ve şıklardan kalan yeri alır: yer varsa 4:3'e kadar uzar, yanları kırpılır; en az buton kadardır. Yer iyice azalınca resim butonun yanına geçer. Kabı esnek bir dikey dizidir (`Stack grow`). |

### SharedAudio

`useAudio`'nun verdiği ses. Ekranın kendisi çalar: soru ile çubuktaki "Listen" aynı sesi paylaşır.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `playing` (zorunlu) | `boolean` |  | Şu an çalıyor. |
| `loading` (zorunlu) | `boolean` |  | Ses geliyor. |
| `failed` (zorunlu) | `boolean` |  | Ses gelmedi. |
| `play` (zorunlu) | `() => void` |  | Kaldığı yerden çalar. Bitmişse baştan başlar. |
| `pause` (zorunlu) | `() => void` |  | Durur, yerini unutmaz. |
| `toggle` (zorunlu) | `() => void` |  | Çalıyorsa durur, duruyorsa çalar. |
| `replay` (zorunlu) | `(speed?: 'normal' \| 'slow') => void` |  | Baştan çalar. Hız verilirse o hızla: `replay('slow')`. `SpeakButton`'ın `onSample`'ına olduğu gibi verilir. |
| `setRate` (zorunlu) | `(rate: number) => void` |  | Hızı değiştirir; `audioRates[0]` yavaş dinlemedir. Sesin perdesi değişmez. |
| `position` | `number` |  | Bulunduğu saniye. Hız değişse de kaydın kendi saniyesidir. |
| `duration` | `number \| null` |  | Toplam saniye; daha bilinmiyorsa `null`. |
| `rate` | `number` |  | Çalma hızı: 1 olağan, 0,75 yavaş. |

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

<summary>SceneCard okur: 7 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `audio-button.halo.lg` | 8 px | `ref.size.8` |
| `audio-button.radius.lg` | 28 px | `radius.place.lg` |
| `audio-button.size.lg` | 80 px | `ref.size.80` |
| `image.fill` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `image.radius.card` | 24 px | `radius.card` |
| `scene-card.speaker.height` | 0.84 |  |
| `scene-card.speaker.inset` | 0.05 |  |

</details>

Doğrudan okuduğu anlamsal değerler: `fill.knob` `inner.sm` `motion.fade` `motion.lift` `motion.press-in` `radius.inner` `scale.lifted` `size.content.default` `space.sm` `text.on-accent`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>QuestionHeader</strong></td><td>Soru cümlesi ve onu okuyan dinle butonu.</td><td><a href="question-header.md">question-header.md</a></td><td></td></tr><tr><td><strong>AudioButton</strong></td><td>Bir kelimeyi ya da cümleyi çalan büyük buton.</td><td><a href="audio-button.md">audio-button.md</a></td><td></td></tr><tr><td><strong>Waveform</strong></td><td>Sesin sürdüğünü gösteren çubuklar.</td><td><a href="waveform.md">waveform.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="feedback-bar.md">feedback-bar.md</a></td><td></td></tr><tr><td><strong>LearningImage</strong></td><td>Sorunun ya da metnin büyük görseli ve altındaki tek cümle.</td><td><a href="learning-image.md">learning-image.md</a></td><td></td></tr></tbody></table>
