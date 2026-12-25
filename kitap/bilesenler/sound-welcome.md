---
description: "İlk açılışta sesleri sorar; çocuk önce bir örnek duyar, sonra seçer."
icon: hourglass-half
tone: record
keywords:
  - "SoundWelcome"
  - "ilk açılış ses sorusu"
  - "Durum"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SoundWelcome

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Durum](grup-durum.md) | React ve React Native | Çocuk |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=sound-welcome--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=sound-welcome--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/sound-welcome--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Uygulama ilk kez açılıyorsa, ilk soru ekranından önce.
- Sesler daha önce hiç sorulmadıysa ve çocuk bir sesli oyuna giriyorsa: `size="md"`.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Kişi ayarını sonradan değiştirecekse: [SoundSettings](sound-settings.md)
- Çocuk konuşacaksa: mikrofonun butonu: [SpeakButton](speak-button.md)
- Tek bir ses yeniden dinletilecekse: [AudioButton](audio-button.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-welcome/two-equal-answers-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-welcome/two-equal-answers-yap.png" alt="Yap: İki cevap aynı boyda ve aynı renkte."></picture></figure>

{% hint style="success" %}
**Yap.** İki cevap aynı boyda ve aynı renkte.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-welcome/two-equal-answers-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-welcome/two-equal-answers-yapma.png" alt="Yapma: Sesi açan cevap büyük ve dolu, öbürü küçük."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sesi açan cevap büyük ve dolu, öbürü küçük.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Büyük buton çocuğa hangi cevabın istendiğini söyler. Bu sorunun doğru cevabı yoktur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-welcome/hear-it-first-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-welcome/hear-it-first-yap.png" alt="Yap: Cevaplardan önce bir örnek duyulabiliyor."></picture></figure>

{% hint style="success" %}
**Yap.** Cevaplardan önce bir örnek duyulabiliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-welcome/hear-it-first-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-welcome/hear-it-first-yapma.png" alt="Yapma: Örnek yok, yalnızca iki cevap var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Örnek yok, yalnızca iki cevap var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sekiz yaşındaki çocuk "ses" sözünün neyi anlattığını duymadan bilemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-welcome/ask-once-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-welcome/ask-once-yap.png" alt="Yap: Sonradan değiştirmek için ayarlarda SoundSettings."></picture></figure>

{% hint style="success" %}
**Yap.** Sonradan değiştirmek için ayarlarda SoundSettings.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-welcome/ask-once-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-welcome/ask-once-yapma.png" alt="Yapma: Her açılışta yeniden sorulan soru."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her açılışta yeniden sorulan soru.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Aynı soru her gün gelirse çocuk okumadan bir cevaba basar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-welcome/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-welcome/parcalar.png" alt="SoundWelcome bileşeninin numaralı parçaları: 1 Çizim, 2 Soru, 3 Örnek, 4 İki cevap, 5 Güvence"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Çizim.** Karakter selam verir. Karakteri olmayan markada ses dalgası durur.
2. **Soru.** Bir soru ve ne yapılacağını söyleyen bir cümle.
3. **Örnek.** Bir ses çalar. Seçim yerine geçmez.
4. **İki cevap.** İkisi de aynı boy ve renktedir.
5. **Güvence.** Seçimin sonradan değişebildiğini söyler.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Karakter | Varsayılan |
| --- | --- | --- |
| **md** | 160 px |  |
| **full** | 480 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **İlk hâl** | Üç kanal da kapalıdır. Hiçbir ses kendiliğinden çalmaz; ilk ses çocuğun dokunuşuyladır. |
| **Seçim** | "Turn sounds on" efektleri ve titreşimi açar, müziğe dokunmaz. "Not now" üçünü de kapatır. İkisi de `onDone` çalıştırır. |
| **İlk ses** | Sesi açan çocuk anahtarın açılma sesini duyar. Dosyası o anda iner; bir saniyede gelmezse hiç çalmaz. |
| **Sesi olmayan uygulama** | Oynatıcıda efekt sesi yoksa soru çizilmez, `onDone(false)` hemen çalışır ve geliştirici uyarılır. |
| **Örnek** | Efekt kapalıyken de bir kez çalar ve ayarı değiştirmez. Yeniden basınca baştan başlar. |
| **Dar ekran** | Çizim üstte, cevaplar altta, başparmağın yanında durur. 375 × 667 pikselde hepsi ilk ekrandadır. |
| **Geniş ekran** | 840 pikselden sonra karakter sorunun yanına geçer ve büyür. Kart hâli bunu 600 pikselde yapar. |
| **Yatay telefon** | Ekran 480 pikselden kısaysa soru küçülür, karakter yanına geçer, iki cevap yan yana gelir. Hepsi ilk ekrandadır. |
| **Karaktersiz marka** | Karakterin yerinde ses dalgası durur; örnek çalarken kıpırdar. |
| **Boş hâl** | Yoktur: soru ve iki cevap her zaman durur. |
| **Uzun metin** | Soru ve butonlar satır sayısı kadar büyür, ekran gerekirse kayar. |
| **Hata hâli** | Uygulama oynatıcı vermediyse örnek butonu pasiftir, iki cevap yine çalışır ve geliştirici uyarılır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Ekran açılır** | Karakter bir kez selam verir, sonra nefes alır. |  |
| **Örnek çalar** | Karakter kulağını uzatır. Butonun çevresinde izi açılır, ses bitince silinir. | `motion.fade` `motion.place` |
| **Cevaba basılır** | Buton hafif iner. Sesi açan çocuk açılma sesini duyar. | `motion.press-in` `motion.press-out` |

{% tabs %}

{% tab title="React" %}

{% code title="sound-welcome.css" %}
```css
/* Örnek çalar */
.sound-welcome__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Cevaba basılır */
.sound-welcome {
  transition: transform var(--tg-motion-press-out);
}

.sound-welcome:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.sound-welcome:active .sound-welcome__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, settleFrom, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Örnek çalar
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

// Cevaba basılır
<Animated.View
  style={[
    { transform: [{ translateY: pressed ? t.offset.press : 0 }] },
    transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform'),
  ]}
/>

<Animated.View
  style={[
    { opacity: pressed ? 1 : 0 },
    transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Soru en çok beş kelimedir.
- Cevap ne olacağını söyler: "Yes" değil "Turn sounds on".
- Kapatan cevap bir eksiklik gibi yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Turn sounds on* | *Yes* |
| Çocuk | *Not now* | *No, play without fun* |
| Çocuk | *You can change this later.* | *Go to Settings > Sounds to change your preferences.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Do you want sounds?, heading
>
> Hear a sound, button
>
> Turn sounds on, button
>
> Not now, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Örneği, sonra iki cevabı gezer. |
| <kbd>Enter ya da Boşluk</kbd> | Örneği çalar ya da cevabı seçer. |

- Bölümün adı sorudur; ekran okuyucu ekrana gelince onu söyler.
- Örneğin çaldığı butonun izinden ve karakterin duruşundan da görülür.
- Azaltılmış harekette karakter durur, iz yerinde belirir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SoundWelcomeExample.tsx" %}
```tsx
import { SoundWelcome } from '@tofygo/react';

export default function Example({ onStart = () => {} }: { onStart?: () => void }) {
  // Seçimi oynatıcı saklar. Uygulama yalnızca sorunun sorulduğunu hatırlar.
  return <SoundWelcome onDone={onStart} />;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SoundWelcomeExample.tsx" %}
```tsx
import { SoundWelcome } from '@tofygo/react-native';

export default function Example({ onStart = () => {} }: { onStart?: () => void }) {
  // Seçimi oynatıcı saklar. Uygulama yalnızca sorunun sorulduğunu hatırlar.
  return <SoundWelcome onDone={onStart} />;
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `onDone` (zorunlu) | `(on: boolean) => void` |  | Seçimden sonra çalışır. Açıldıysa `true`. |
| `size` | `'md' \| 'full'` |  | Yer. `full` bütün ekranı kaplar, `md` başka bir ekranın içinde kart olarak durur. Verilmezse `full`. |
| `store` | `SoundSettingsStore` |  | Ayarları tutan yer. Verilmezse `AppProvider`'ın oynatıcısındaki kullanılır. |

### SoundSettingsStore

Kanalların durumu. Üçü de kapalı başlar; kullanıcı açar.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `get` (zorunlu) | `Readonly<Record<SoundChannel, boolean>>` |  |  |
| `set` (zorunlu) | `void` |  |  |
| `subscribe` (zorunlu) | `() => void` |  | Değişikliği haber verir. Dönen işlev dinlemeyi bırakır. |
| `preview` (zorunlu) | `number \| Promise<number>` |  | Kanal kapalıyken de kısa bir örnek verir. "Dene" butonu bunu çağırır. Dönen sayı örneğin süresidir (ms), çalacak bir şey yoksa 0. Dosya yoldaysa söz döner: ses başlayınca süresiyle biter, araya başka bir istek girerse 0 ile. |
| `channels` (zorunlu) | `readonly SoundChannel[]` |  | Burada çalışan kanallar. |
| `missing` | `readonly SoundChannel[]` |  | Uygulamada olup bu cihazın yapamadığı kanallar: Safari titremez. Ayarda adı durur, yanında nedeni yazar. İki listede de olmayan kanalın satırı yoktur. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>SoundWelcome okur: 10 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `character-stage.size.xl` | 480 px | `ref.size.480` |
| `character-stage.tallest.narrow` | 0.6 |  |
| `sound-welcome.answer` | 160 px | `ref.size.160` |
| `sound-welcome.answer-gap` | 16 px | `space.sm` |
| `sound-welcome.column` | 360 px | `ref.size.360` |
| `sound-welcome.column-short` | 480 px | `size.content.narrow` |
| `sound-welcome.gap` | 32 px | `space.lg` |
| `sound-welcome.gap-short` | 24 px | `space.md` |
| `sound-welcome.tallest` | 0.3 |  |
| `sound-welcome.text-gap` | 8 px | `space.xs` |

</details>

Doğrudan okuduğu anlamsal değerler: `type.display.narrow` `type.display.wide` `type.title.narrow` `type.title.wide`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SoundSettings</strong></td><td>Ses efektlerini, titreşimi ve müziği ayrı ayrı açıp kapatır; her biri açılmadan önce denenir.</td><td><a href="sound-settings.md">sound-settings.md</a></td><td></td></tr><tr><td><strong>AudioButton</strong></td><td>Bir kelimeyi ya da cümleyi çalan büyük buton.</td><td><a href="audio-button.md">audio-button.md</a></td><td></td></tr><tr><td><strong>SpeakButton</strong></td><td>Çocuğun konuşmasını dinleyen büyük mikrofon butonu.</td><td><a href="speak-button.md">speak-button.md</a></td><td></td></tr><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="character-stage.md">character-stage.md</a></td><td></td></tr></tbody></table>
