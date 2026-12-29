---
description: "Çocuğun konuşmasını dinleyen büyük mikrofon butonu."
icon: volume-high
tone: play
keywords:
  - "SpeakButton"
  - "konuş mikrofon söyle"
  - "microphone record voice speaking pronunciation"
  - "Ses ve konuşma"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SpeakButton

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Ses ve konuşma](grup-ses-ve-konusma.md) | React ve React Native | Çocuk | [Storybook'ta 11 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/speak-button--belge) |

## Ne zaman kullanılır

- Çocuk bir kelimeyi ya da cümleyi sesli söyleyecekse.
- Speaking görevinde cevap sesle veriliyorsa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=speak-button--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=speak-button--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Çocuk yalnızca dinleyecekse: [AudioButton](audio-button.md)
- Cevap seçerek verilebiliyorsa: [AnswerGroup](answer-group.md)
- Dinlenen ses yalnızca gösterilecekse: [Waveform](waveform.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speak-button/no-score-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speak-button/no-score-yap.png" alt="Doğru: Duyduğunu söylüyor: &quot;I heard you.&quot;"></picture></figure>

{% hint style="success" %}
**Doğru.** Duyduğunu söylüyor: "I heard you."
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speak-button/no-score-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speak-button/no-score-yapma.png" alt="Yanlış: Yanında söyleyiş puanı yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yanında söyleyiş puanı yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Puan gören çocuk bir daha konuşmak istemez. Konuşmanın kendisi yeterlidir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speak-button/other-way-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speak-button/other-way-yap.png" alt="Doğru: İzin yokken &quot;Listen instead&quot; var."></picture></figure>

{% hint style="success" %}
**Doğru.** İzin yokken "Listen instead" var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speak-button/other-way-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speak-button/other-way-yapma.png" alt="Yanlış: İzin yokken çocuk bu ekranda kalıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İzin yokken çocuk bu ekranda kalıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İzni çoğu zaman çocuk değil bir büyük kapatır. Görev onsuz da sürmeli.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speak-button/sentence-near-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speak-button/sentence-near-yap.png" alt="Doğru: Söylenecek cümle butonun üstünde."></picture></figure>

{% hint style="success" %}
**Doğru.** Söylenecek cümle butonun üstünde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speak-button/sentence-near-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speak-button/sentence-near-yapma.png" alt="Yanlış: Ekranda yalnızca mikrofon var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Ekranda yalnızca mikrofon var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk ne söyleyeceğini aklında tutmak zorunda kalmaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/speak-button/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/speak-button/parcalar.png" alt="SpeakButton bileşeninin numaralı parçaları: 1 Buton, 2 Zemin, 3 Cümle, 4 Yardımcı satır"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Buton.** 96 ya da 120 px. Bir dokunuş başlatır, bir dokunuş bitirir.
2. **Zemin.** Dinlerken görünür, sesle birlikte büyür.
3. **Cümle.** Şu an ne olduğunu söyler.
4. **Yardımcı satır.** Ne zaman dokunulacağını ya da kimin yardım edeceğini söyler. Ekranda WordCard yoksa kelimenin parçaları burada durur.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Varsayılan |
| --- | --- | --- |
| **lg** | 96 px |  |
| **xl** | 120 px | Çocuk |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **İzin** | İlk dokunuşta istenir, daha önce değil. |
| **Sıra** | Çalan kelime susar, “sıra sende” sesi biter, kayıt ancak ondan sonra başlar. Kayıt kapanınca “kayıt bitti” duyulur. |
| **Dinlerken** | Basılı tutmak gerekmez. Yeniden dokununca söz biter. Çocuk düşünürken sessizlikte uzun beklenir. |
| **Tofy** | Tofy çocuk konuşurken dinler: yüzü cevabı göstermez. Ayakları mikrofonun altıyla bir hizadadır, boyu yanında kalan yerdir. Hiçbir yazının üstüne gelmez, mikrofonu oynatmaz. |
| **Tofy yoksa** | 96 px’ten küçük kalacaksa gelmez. Yetişkin ekranında, karakteri olmayan markada ve `character={false}` verilince de yoktur; geri kalan her şey aynıdır. |
| **Birinci kez duyulmazsa** | Örnek kendiliğinden yeniden çalar. Mikrofon kendiliğinden açılmaz. |
| **İkinci kez duyulmazsa** | Örnek yavaş çalar. Kelime WordCard içinde parçalarına ayrılır; ekranda kart yoksa `parts` verilir ve parçalar butonun altında durur. |
| **Üçüncü kez duyulmazsa** | “Listen instead” mikrofonun altında belirir. Mikrofon açık kalır, isteyen yeniden dener. |
| **Hata hâli** | İzin yoksa cümle suçlamaz ve öbür yolu gösterir. Butona dokununca izin yeniden istenir. |
| **Söz bitince** | İşi biten mikrofon için ekran kaymaz. Alttan gelen çubuk onu örterse mikrofon solarak çekilir. |
| **Gürültü** | Ortam gürültülüyse “It’s loud here.” yazar. Yanlış sayılmaz, deneme artmaz. |
| **Bağlantı yoksa** | Cümle internetin olmadığını söyler ve dinleyerek devam ettirir. |
| **Cihaz dinleyemiyorsa** | Buton kapanır, "Listen instead" kalır. |
| **Kaydın saklanması** | Bileşen bunu bilemez ve kendisi yazmaz. Uygulama doğru cümleyi `privacyNote` ile verir. |
| **Efektler** | Dinlerken çalan kelime durur ve bütün efektler susar. |
| **Bağlanış** | `useSpeech` sonucu doğrudan verilir. Mikrofonu dinleyen parçayı uygulama yazar. |
| **Dar kap** | Butonun boyu değişmez. Altındaki söz ve “Listen instead” alt alta iner. |
| **Uzun metin** | Söylenecek söz butonda görünmez, sorunun içindedir. Butonun altındaki söz alt satıra iner. |
| **Boş hâl** | Konuşma başlamadan “Tap and speak” yazar. Ses duyulmazsa “Let’s say it once more.” der. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Dinleme başlayınca** | Mikrofon sönerken yerine çubuklar gelir, arkasında zemin açılır. Butonun içi hiç boş kalmaz. | `motion.check` `motion.fade` |
| **Konuşunca** | Zemin ve çubuklar sesle büyüyüp küçülür. | `motion.state` |
| **Kayıt başlayınca** | Tofy yerinde yükselerek belirir ve dinler. Azaltılmış harekette tek karesi belirir. | `motion.open` `motion.fade` |
| **Söz bitince** | Çubuklar noktalı çizgiye, zemin butonun arkasına iner. | `motion.place` |
| **Söz duyulunca** | Tofy renkle aynı sürede söner. Çubuktaki Tofy ondan sonra gelir. | `motion.state` |
| **Kelime parçalanınca** | Parçalar yerlerinde belirir. Altlarındaki hiçbir şey kaymaz. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="speak-button.css" %}
```css
/* Dinleme başlayınca */
.speak-button__mark {
  animation:
    tg-settle var(--tg-motion-check) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Konuşunca */
.speak-button__bar {
  transform: scaleY(var(--level));
  transition: transform var(--tg-motion-state);
}

/* Kayıt başlayınca */
.speak-button__panel {
  animation:
    tg-rise var(--tg-motion-open) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Söz bitince */
.speak-button__item {
  transform: translateY(var(--y));
  transition: transform var(--tg-motion-place);
}

/* Söz duyulunca */
.speak-button__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.speak-button[data-selected] .speak-button__fill {
  opacity: 1;
}

/* Kelime parçalanınca */
.speak-button {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, rise, settleFrom, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Dinleme başlayınca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check], [fade, t.motion.fade])} />

// Konuşunca
<Animated.View
  style={[
    { transform: [{ scaleY: level }] },
    transition(t.motion.state, 'transform'),
  ]}
/>

// Kayıt başlayınca
<Animated.View style={animate([rise(t.offset.enter), t.motion.open], [fade, t.motion.fade])} />

// Söz bitince
<Animated.View
  style={[
    { transform: [{ translateY: y }] },
    transition(t.motion.place, 'transform'),
  ]}
/>

// Söz duyulunca
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

// Kelime parçalanınca
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Cümleler hazır gelir. Hiçbiri çocuğun yanlış yaptığını söylemez.
- `privacyNote` ebeveyne yazılır ve yalnızca doğruysa yazılır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Let’s say it once more.* | *Wrong. Try again.* |
| Çocuk | *I heard you.* | *Score: 7 / 10* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Tap and say: I like cats, button
>
> Your turn. I’m listening.
>
> Tap when you finish, button
>
> I heard you.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter ya da Boşluk</kbd> | Dinlemeyi başlatır, yeniden basınca bitirir. |

- Odak hep aynı butonda kalır.
- Azaltılmış harekette zemin ve çubuklar durur, cümle aynı kalır.
- Hiçbir durum yalnızca renkle anlatılmaz: ikon ve cümle de değişir.
- Tofy süstür: ekran okuyucu onu okumaz, dokunuşu almaz.
- Butonun adında kelime İngilizce, gerisi arayüzün dilinde okunur. Native’de ad tek dil taşır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SpeakButtonExample.tsx" %}
```tsx
import { AudioButton, SpeakButton, Stack, Text, useAudio, useSpeech, type AudioSource, type CreateSpeech } from '@tofygo/react';

export interface SayItProps {
  /** Söylenecek kelimenin sesi. Duyulmayınca buton onu yeniden çalar, ikincide yavaş. */
  audio?: AudioSource;
  /** Mikrofonu dinleyen parça. İzni o ister. */
  createSpeech: CreateSpeech;
  onHeard?: (text: string) => void;
  /** Konuşmadan devam eden yol. */
  onSkip?: () => void;
}

/** Dinle, sonra söyle. Yardımın basamakları `misses` ile kendiliğinden artar. */
export default function Example({ audio = '/words/umbrella.mp3', createSpeech, onHeard, onSkip }: SayItProps) {
  const sample = useAudio(audio);
  const speech = useSpeech({ createSpeech, onHeard });
  return (
    <Stack gap="lg" align="center">
      <Stack direction="horizontal" gap="sm" align="center">
        <AudioButton text="umbrella" source={sample} />
        <Text size="question">umbrella</Text>
      </Stack>
      <SpeakButton
        text="umbrella"
        parts={['um', 'brel', 'la']}
        phase={speech.phase}
        misses={speech.misses}
        level={speech.level}
        onSample={sample.replay}
        onStart={speech.start}
        onStop={speech.stop}
        onSkip={onSkip}
      />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SpeakButtonExample.tsx" %}
```tsx
import { AudioButton, SpeakButton, Stack, Text, useAudio, useSpeech, type AudioSource, type CreateSpeech } from '@tofygo/react-native';

export interface SayItProps {
  /** Söylenecek kelimenin sesi. Duyulmayınca buton onu yeniden çalar, ikincide yavaş. */
  audio?: AudioSource;
  /** Mikrofonu dinleyen parça. İzni o ister. */
  createSpeech: CreateSpeech;
  onHeard?: (text: string) => void;
  /** Konuşmadan devam eden yol. */
  onSkip?: () => void;
}

/** Dinle, sonra söyle. Yardımın basamakları `misses` ile kendiliğinden artar. */
export default function Example({ audio = require('./words/umbrella.mp3'), createSpeech, onHeard, onSkip }: SayItProps) {
  const sample = useAudio(audio);
  const speech = useSpeech({ createSpeech, onHeard });
  return (
    <Stack gap="lg" align="center">
      <Stack direction="horizontal" gap="sm" align="center">
        <AudioButton text="umbrella" source={sample} />
        <Text size="question">umbrella</Text>
      </Stack>
      <SpeakButton
        text="umbrella"
        parts={['um', 'brel', 'la']}
        phase={speech.phase}
        misses={speech.misses}
        level={speech.level}
        onSample={sample.replay}
        onStart={speech.start}
        onStop={speech.stop}
        onSkip={onSkip}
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
| `text` (zorunlu) | `string` |  | Söylenecek yazı: "I like cats." |
| `phase` (zorunlu) | `'idle' \| 'asking' \| 'listening' \| 'processing' \| 'heard' \| 'not-heard' \| 'denied' \| 'unavailable' \| 'noisy' \| 'offline'` |  | Konuşmanın hâli. İzin, mikrofon, gürültü ve bağlantı ayrı ayrı anlatılır; hiçbiri yanlış cevap değildir. |
| `onStart` (zorunlu) | `() => void` |  | İlk dokunuş: dinlemeye başlar. İzin ancak şimdi istenir. |
| `onStop` (zorunlu) | `() => void` |  | İkinci dokunuş: söz bitti. |
| `misses` | `number` |  | Arka arkaya kaç kez duyulmadı. Yardım bununla artar: örnek yeniden çalar, sonra yavaş çalar ve kelime parçalanır, sonra başka bir yol önerilir. |
| `onSample` | `(speed: 'normal' \| 'slow') => void` |  | Örneği çalar. Duyulmayınca kendiliğinden istenir; ikincide yavaş. |
| `parts` | `readonly string[]` |  | Kelimenin parçaları: `['um', 'brel', 'la']`. İkinci kez duyulmayınca mikrofonun altında ayrı ayrı görünür. Ekranda `WordCard` varsa parçaları o gösterir, burada verilmez. |
| `level` | `SoundLevel` | `0` | Sesin yüksekliği, 0 ile 1 arası. Halka bununla büyür. `useSpeech().level` de verilebilir. |
| `onSkip` | `() => void` |  | Öbür yol. Mikrofon kullanılamıyorken ve üçüncü kez duyulmayınca görünür. |
| `privacyNote` | `string` |  | Kaydın saklanıp saklanmadığını ebeveyne söyleyen cümle. Doğrusunu uygulama bilir; verilmezse hiçbir şey yazılmaz. |
| `character` | `boolean` | `true` | Çocuk konuşurken karakter mikrofonun yanında dinler. Yer baştan ayrılmaz: boyu o an yanında kalan boşluktur, dar kalırsa hiç gelmez. Yetişkin ekranında ve karakteri olmayan markada yoktur. İstenmezse `false`. |
| `size` | `'lg' \| 'xl'` | `'xl'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |

### Store

Değeri tutan, değişince haber veren küçük depo. React dışından da kullanılır; işlevleri tek başına da verilebilir.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `get` (zorunlu) | `() => S` |  |  |
| `set` (zorunlu) | `(next: S) => void` |  |  |
| `subscribe` (zorunlu) | `(listener: () => void) => () => void` |  |  |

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

<summary>SpeakButton okur: 27 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `speak-button.disabled.fill` | açık `#efe8fb`, koyu `#3a2462` | `fill.disabled` |
| `speak-button.disabled.icon` | açık `#5f5180`, koyu `#b596e9` | `icon.disabled` |
| `speak-button.fill` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `speak-button.gap` | 16 px | `space.sm` |
| `speak-button.hint` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |
| `speak-button.icon` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `speak-button.label` | Atkinson Hyperlegible Next 700, 20/1.2 | `type.control.xl` |
| `speak-button.note` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `speak-button.off.fill` | açık `#e3ddfc`, koyu `#5b4386` | `fill.neutral.pressed` |
| `speak-button.off.icon` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-secondary` |
| `speak-button.off.pressed` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `speak-button.part.above` | 12 px | `inner.md` |
| `speak-button.part.fill` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `speak-button.part.gap` | 4 px | `inner.xs` |
| `speak-button.part.height` | 40 px | `size.control.sm` |
| `speak-button.part.padding` | 8 px | `inner.sm` |
| `speak-button.part.radius` | 12 px | `radius.control.xs` |
| `speak-button.part.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `speak-button.part.type` | Atkinson Hyperlegible Next 700, 28/1.2 | `type.number` |
| `speak-button.pressed` | açık `#7345c4`, koyu `#a98ae0` | `fill.primary.pressed` |
| `speak-button.ring` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `speak-button.ring-full` | 1.4 |  |
| `speak-button.ring-rest` | 1.12 |  |
| `speak-button.size.lg` | 96 px | `ref.size.96` |
| `speak-button.size.xl` | 120 px | `ref.size.120` |
| `speak-button.text-gap` | 4 px | `inner.xs` |
| `speak-button.width` | 320 px | `ref.size.320` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `line-width.selected` `motion.check` `motion.close` `motion.fade` `motion.open` `motion.place` `motion.state` `radius.full` `text.default` `text.soft`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Telefonda sesi bağlamak</strong></td><td>React Native’de mikrofonu uygulama verir. Hazır kodu burada.</td><td><a href="../baslangic/ses-ve-video.md">../baslangic/ses-ve-video.md</a></td><td></td></tr><tr><td><strong>AudioButton</strong></td><td>Bir kelimeyi ya da cümleyi çalan büyük buton.</td><td><a href="audio-button.md">audio-button.md</a></td><td></td></tr><tr><td><strong>WordCard</strong></td><td>Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında.</td><td><a href="word-card.md">word-card.md</a></td><td></td></tr><tr><td><strong>Waveform</strong></td><td>Sesin sürdüğünü gösteren çubuklar.</td><td><a href="waveform.md">waveform.md</a></td><td></td></tr><tr><td><strong>AnswerGroup</strong></td><td>Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.</td><td><a href="answer-group.md">answer-group.md</a></td><td></td></tr></tbody></table>
