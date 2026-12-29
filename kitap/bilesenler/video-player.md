---
description: "Kısa bir anlatım videosunu altyazısıyla oynatır."
icon: table
tone: notice
keywords:
  - "VideoPlayer"
  - "video oynatıcı"
  - "video movie captions play"
  - "Veri ve içerik"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# VideoPlayer

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 4 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/video-player--belge) |

## Ne zaman kullanılır

- Bir şeyin nasıl olduğu hareketle daha iyi anlaşılıyorsa.
- Ebeveyne ya da öğretmene kısa bir tanıtım gösterilecekse.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=video-player--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=video-player--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Yalnızca ses varsa: [AudioPlayer](audio-player.md)
- Tek kare yetiyorsa: [LearningImage](learning-image.md)
- Tofy bir şeye tepki verecekse: [CharacterStage](character-stage.md)
- Ekran boş kalmasın diye, süs olarak

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/video-player/poster-says-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/video-player/poster-says-yap.png" alt="Doğru: Kapak videonun konusunu gösterir."></picture></figure>

{% hint style="success" %}
**Doğru.** Kapak videonun konusunu gösterir.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/video-player/poster-says-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/video-player/poster-says-yapma.png" alt="Yanlış: Kapaksız, yalnızca süslü bir zemin."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kapaksız, yalnızca süslü bir zemin.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Okumayı yeni öğrenen çocuk videoyu görselinden seçer.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/video-player/one-video-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/video-player/one-video-yap.png" alt="Doğru: Ekranda tek video."></picture></figure>

{% hint style="success" %}
**Doğru.** Ekranda tek video.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/video-player/one-video-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/video-player/one-video-yapma.png" alt="Yanlış: Yan yana iki video."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yan yana iki video.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İki sarı buton çocuğa iki ayrı ilk adım gösterir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/video-player/title-names-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/video-player/title-names-yap.png" alt="Doğru: Başlık neyi izleyeceğini söyler."></picture></figure>

{% hint style="success" %}
**Doğru.** Başlık neyi izleyeceğini söyler.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/video-player/title-names-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/video-player/title-names-yapma.png" alt="Yanlış: Başlık yalnızca bir sıra numarası."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Başlık yalnızca bir sıra numarası.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Numara, izlemeye değer olup olmadığını anlatmaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/video-player/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/video-player/parcalar.png" alt="VideoPlayer bileşeninin numaralı parçaları: 1 Görüntü, 2 Oynat, 3 Şerit"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Görüntü.** Oran 16:9. Oynarken hiçbir kenarı kesilmez.
2. **Oynat.** Koyu zeminde tek sarı alan. Video yalnızca buna basınca başlar.
3. **Şerit.** Önce başlık, video başlayınca altyazı. Görüntüyü hiç örtmez.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Başlangıç** | Hiçbir zaman kendiliğinden başlamaz ve önceden indirilmez. |
| **Kontroller** | Durunca hep görünür. Oynarken üç saniye dokunulmazsa çekilir; dokununca ya da fare oynayınca döner. |
| **Altyazı** | En az bir dil zorunludur ve açık gelir. Buton sırayla dilleri, en sonda kapalıyı seçer. |
| **Altyazı dosyası** | WebVTT biçimindedir ve sayfayla aynı adresten gelir. Yer ve renk bilgisi kullanılmaz. |
| **Hata hâli** | Video gelmezse şeritte ne olduğu yazar. Oynat butonu yeniden dener. |
| **`full`** | Kabını doldurur. Kabın yüksekliğini siz verirsiniz. |
| **Tam ekran** | Web'de çerçevenin tamamı büyür, altyazı bizim kalır. iPhone'daki Safari buna izin vermez; orada buton görünmez. |
| **Native** | Videoyu uygulama oynatır: `AppProvider`’a `createVideo` verilir. Uygulamanın içindeki film `require('./film.mp4')` ile, sunucudaki adresiyle yazılır. |
| **Tam ekran, native** | Buton yalnızca uygulamanın bağdaştırıcısı `fullScreen` verirse görünür. |
| **Dar kap** | Çerçeve oranını koruyarak küçülür. Butonların dokunma alanı küçülmez. |
| **Uzun metin** | Altyazı kutusunda alt satıra iner, kesilmez. Başlığın kelimesi bölünmez, sığana kadar küçülür. Uzun sözü altyazı dosyasında kısa parçalara bölün. |
| **Boş hâl** | Oynatılana kadar `poster` görünür. Verilmezse gece renginde bir zemin durur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Kontroller gelip giderken** | Yalnızca belirir ya da silinir, yer değiştirmez. | `motion.fade` |
| **Oynat ve durdur** | Yeni ikon küçükten gelip yerine oturur. | `motion.check` `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="video-player.css" %}
```css
/* Kontroller gelip giderken */
.video-player {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

.video-player[data-closing] {
  animation: tg-fade-out var(--tg-motion-fade) forwards;
}

/* Oynat ve durdur */
.video-player__mark {
  animation:
    tg-settle var(--tg-motion-check) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, fadeOut, settleFrom, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Kontroller gelip giderken
<Animated.View style={animate([fade, t.motion.fade])} />

<Animated.View style={animate([fadeOut, t.motion.fade])} />

// Oynat ve durdur
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check], [fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Altyazı satırı en çok 32 karakterdir ve söylenenin aynısıdır.
- Önemli sesler köşeli ayraçla yazılır: "[a dog barks]".
- Başlık en çok 8 kelimedir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *How do ants carry food?* | *Video 3* |
| Yetişkin | *How Tofy teaches a new word, 1 minute* | *You must watch this first* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> A morning in Istanbul, group
>
> Play, button
>
> Position, slider, 0:04 of 0:12
>
> Captions: English, button
>
> Turn the sound off, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Kontrolleri gezer. Çekilmiş kontroller odak gelince görünür. |
| <kbd>Enter ya da Boşluk</kbd> | Üstünde durulan butona basar. |
| <kbd>Ok tuşları</kbd> | Çubuktayken 5 saniye geri ya da ileri gider. |
| <kbd>Esc</kbd> | Tam ekrandan çıkar. |

- Web’de başlığın sırası `level` ile sayfaya uyar, varsayılanı 3’tür. Boyu değişmez.
- Altyazı duyurulmaz, okuyucu videonun sesiyle yarışmaz.
- Native'de VoiceOver ya da TalkBack açıksa kontroller hiç çekilmez.
- Görüntüde olup da söylenmeyen önemli bir şey varsa onu ekrandaki metinde de anlatın.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="VideoPlayerExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Stack, VideoPlayer } from '@tofygo/react';

const captions = [
  { source: '/videos/ants.en.vtt', lang: 'en', label: 'English' },
  { source: '/videos/ants.tr.vtt', lang: 'tr', label: 'Türkçe' },
] as const;

export default function Example({ onNext }: { onNext?: () => void }) {
  const [watched, setWatched] = useState(false);
  return (
    <Stack gap="md" align="stretch">
      <VideoPlayer title="How do ants carry food?" source="/videos/ants.mp4" poster="/videos/ants.webp" captions={captions} onEnd={() => setWatched(true)} />
      <Button onPress={onNext} variant={watched ? 'primary' : 'secondary'}>
        {watched ? 'Continue' : 'Skip the video'}
      </Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="VideoPlayerExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Stack, VideoPlayer } from '@tofygo/react-native';

const captions = [
  { source: 'https://example.com/videos/ants.en.vtt', lang: 'en', label: 'English' },
  { source: 'https://example.com/videos/ants.tr.vtt', lang: 'tr', label: 'Türkçe' },
] as const;

export default function Example({ onNext }: { onNext?: () => void }) {
  const [watched, setWatched] = useState(false);
  return (
    <Stack gap="md" align="stretch">
      <VideoPlayer title="How do ants carry food?" source={require('./videos/ants.mp4')} poster={require('./videos/ants.webp')} captions={captions} onEnd={() => setWatched(true)} />
      <Button onPress={onNext} variant={watched ? 'primary' : 'secondary'}>
        {watched ? 'Continue' : 'Skip the video'}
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
| `title` (zorunlu) | `string` |  | Neyi anlattığı: "How do ants carry food?" Görüntünün altında başlık olarak durur. |
| `source` (zorunlu) | `VideoSource` |  | Videonun yeri: adres ya da native'de `require('./film.mp4')`. |
| `captions` (zorunlu) | `readonly { source: string; lang: ContentLanguage; label: string }[]` |  | Altyazı dosyaları (WebVTT). En az biri zorunludur. |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `3` | Yalnızca web'de etkilidir: başlığın sayfadaki sırası. Telefonda başlığın düzeyi yoktur. |
| `poster` | `ImageSource` |  | Başlamadan önce görünen kare. |
| `onEnd` | `() => void` |  | Video sonuna gelince çalışır. |
| `size` | `'md' \| 'full'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

<summary>VideoPlayer okur: 12 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `surface.radius` | 24 px | `radius.card` |
| `video-player.bar.fill` | `#241640` | `surface.media` |
| `video-player.bar.padding` | 16 px | `inner.lg` |
| `video-player.bar.radius` | 20 px | `radius.control.lg` |
| `video-player.gap` | 8 px | `inner.sm` |
| `video-player.max-width` | 640 px | `ref.size.640` |
| `video-player.media` | `#241640` | `surface.media` |
| `video-player.min-height` | 192 px | `ref.size.192` |
| `video-player.ring` | 4 px | `ref.size.4` |
| `video-player.scrim` | açık `#241640a3`, koyu `#241640cc` | `scrim` |
| `video-player.words.padding` | 16 px | `inner.lg` |
| `video-player.words.type` | Atkinson Hyperlegible Next 700, 18/1.5 | `type.body-strong` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.fade` `radius.full` `space.sm`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Telefonda sesi bağlamak</strong></td><td>React Native’de oynatıcıyı uygulama verir. Hazır kodu burada.</td><td><a href="../baslangic/ses-ve-video.md">../baslangic/ses-ve-video.md</a></td><td></td></tr><tr><td><strong>AudioPlayer</strong></td><td>Hikâye gibi uzun bir sesi çalar ve yazılı hâlini gösterir.</td><td><a href="audio-player.md">audio-player.md</a></td><td></td></tr><tr><td><strong>LearningImage</strong></td><td>Sorunun ya da metnin büyük görseli ve altındaki tek cümle.</td><td><a href="learning-image.md">learning-image.md</a></td><td></td></tr><tr><td><strong>Image</strong></td><td>Yerini baştan ayıran, gelmezse yerine ne olduğunu yazan görsel.</td><td><a href="image.md">image.md</a></td><td></td></tr><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="character-stage.md">character-stage.md</a></td><td></td></tr></tbody></table>
