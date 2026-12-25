---
description: "Ses efektlerini, titreşimi ve müziği ayrı ayrı açıp kapatır; her biri açılmadan önce denenir."
icon: pen-to-square
tone: calm
keywords:
  - "SoundSettings"
  - "ses ayarları titreşim müzik efekt"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SoundSettings

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=sound-settings--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=sound-settings--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 7 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/sound-settings--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Ayarlar ekranında, `ParentGate` arkasında ya da çocuğun kendi ayarlarında.
- Uygulamanın efekti, titreşimi ya da müziği varsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Uygulama ilk kez açılıyorsa: tek soru yeter: [SoundWelcome](sound-welcome.md)
- Açılacak şey ses değilse: hatırlatma, haftalık rapor: [Switch](switch.md)
- Öğretilen kelimenin sesi susturulacaksa: o ses yalnızca dokununca çalar, ayarı yoktur: [AudioButton](audio-button.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-settings/three-channels-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-settings/three-channels-yap.png" alt="Yap: Ses, titreşim ve müzik ayrı ayrı açılıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Ses, titreşim ve müzik ayrı ayrı açılıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-settings/three-channels-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-settings/three-channels-yapma.png" alt="Yapma: Üçü tek anahtara bağlı."></picture></figure>

{% hint style="danger" %}
**Yapma.** Üçü tek anahtara bağlı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Otobüste ses kapanır, titreşim kalır. Tek anahtarda çocuk ikisinden birden vazgeçer.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-settings/hear-first-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-settings/hear-first-yap.png" alt="Yap: Her satırda deneme butonu var."></picture></figure>

{% hint style="success" %}
**Yap.** Her satırda deneme butonu var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-settings/hear-first-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-settings/hear-first-yapma.png" alt="Yapma: Satırda yalnızca anahtar var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Satırda yalnızca anahtar var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** "Sound effects" sözünü okuyan çocuk ne açacağını bilemez. Bir kez duyunca bilir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-settings/say-why-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-settings/say-why-yap.png" alt="Yap: Çalışmayan kanalın satırı duruyor, nedeni yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Çalışmayan kanalın satırı duruyor, nedeni yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-settings/say-why-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-settings/say-why-yapma.png" alt="Yapma: Çalışmayan kanal listeden silinmiş."></picture></figure>

{% hint style="danger" %}
**Yapma.** Çalışmayan kanal listeden silinmiş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Satır yoksa ebeveyn titreşimi öbür ekranlarda arar. Kısa bir söz aramayı bitirir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-settings/starts-off-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-settings/starts-off-yap.png" alt="Yap: Üç kanal da kapalı geliyor."></picture></figure>

{% hint style="success" %}
**Yap.** Üç kanal da kapalı geliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-settings/starts-off-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-settings/starts-off-yapma.png" alt="Yapma: Üç kanal da açık geliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Üç kanal da açık geliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Uygulama sınıfta ya da gece açılabilir. İlk sesi çocuk ister, uygulama kendiliğinden ses çıkarmaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/sound-settings/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/sound-settings/parcalar.png" alt="SoundSettings bileşeninin numaralı parçaları: 1 Dene, 2 Anahtar, 3 Olmayan kanal, 4 Kelimenin sözü"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Dene.** Kanaldan kısa bir örnek verir. Kanal kapalıyken de çalar ve ayarı değiştirmez.
2. **Anahtar.** Kanalın adı, ne olduğu ve açık olup olmadığı. `Switch` bileşenidir.
3. **Olmayan kanal.** Bu cihazda çalışmayan kanal. Satırı durur, anahtarın yerinde nedeni yazar.
4. **Kelimenin sözü.** Dinle butonunun hep çalıştığını söyler. İkonu o butonun ikonudur.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | 480 pikselden dar kapta buton satırın altına iner. Yazıyla aynı hizada başlar. |
| **Uzun metin** | Ad ve cümle alt satıra iner, anahtar ilk satırın yanında kalır. Buton yazısı kadar uzar. |
| **Denemek** | Buton kapalı kanaldan da örnek verir. Örnek ayarı açmaz, sonra kanal yine kapalıdır. |
| **Olmayan kanal** | Tablet titremez, bazı tarayıcılar da titremez. Satır gizlenmez, "Not on this device." yazar. |
| **Kelimenin sesi** | Bu ayarlara bağlı değildir. Üç kanal kapalıyken de `AudioButton` çalışır. |
| **Oynatıcı** | Ayarları `AppProvider`'a verilen `player` tutar. Uygulama seçimi `onSettingsChange` içinde saklar. |
| **Müzik** | Uygulama `createMusic` çağırınca satırı gelir. Çağırmazsa satır hiç çizilmez: açılacak bir müzik yoktur. |
| **Boş hâl** | Markanın sesi, titreşimi ya da müziği yoksa o satır da çizilmez. Üçü de yoksa yalnızca kelimenin sözü kalır. |
| **Hata hâli** | Oynatıcı verilmediyse anahtarlar kapalıdır ve basılmaz. Konsol geliştiriciye ne vereceğini söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Örnek çalınca** | Butonun çevresinde izi açılır, sonra silinir. Sesi kısık telefonda da dokunuşun alındığı görünür. | `motion.fade` `motion.place` |
| **Anahtar açılıp kapanınca** | Topuz öbür uca kayar ve oturur. | `motion.toggle` `motion.state` |
| **Butona basınca** | 2 px iner, bırakınca döner. | `motion.press-in` `motion.press-out` |

{% tabs %}

{% tab title="React" %}

{% code title="sound-settings.css" %}
```css
/* Örnek çalınca */
.sound-settings__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Anahtar açılıp kapanınca */
.sound-settings__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.sound-settings[data-selected] .sound-settings__fill {
  opacity: 1;
}

.sound-settings__knob {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-toggle);
}

/* Butona basınca */
.sound-settings {
  transition: transform var(--tg-motion-press-out);
}

.sound-settings:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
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

// Örnek çalınca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

// Anahtar açılıp kapanınca
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.toggle, 'transform'),
  ]}
/>

// Butona basınca
<Animated.View
  style={[
    { transform: [{ translateY: pressed ? t.offset.press : 0 }] },
    transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Metinler bileşenle gelir; uygulama yalnızca bölümün başlığını yazar.
- Kanalın adı bir isimdir, emir değildir.
- Olmayan kanalda teknik neden yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Words always play when you tap Listen.* | *Word audio is not affected by these settings.* |
| Çocuk | *Small taps you can feel.* | *Haptic feedback* |
| Yetişkin | *Not on this device.* | *Vibration API is not supported.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Try: Sound effects, button
>
> Sound effects, switch, off. Short sounds for taps and answers.
>
> Vibration. Not on this device.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Geniş kapta önce deneme butonuna, sonra anahtara gelir. |
| <kbd>Boşluk</kbd> | Butonda örneği çalar, anahtarda kanalı açar ya da kapatır. |

- Üç butonda da "Try" yazar. Okuyucu hangisi olduğunu kanalın adıyla söyler.
- Duymayan çocuk titreşimi, titreşimi sevmeyen çocuk sesi tek başına kullanabilir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SoundSettingsExample.tsx" %}
```tsx
import { Card, Heading, SoundSettings, Stack } from '@tofygo/react';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs" align="stretch">
        <Heading level={2} size="card">
          Sounds
        </Heading>
        <SoundSettings />
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SoundSettingsExample.tsx" %}
```tsx
import { Card, Heading, SoundSettings, Stack } from '@tofygo/react-native';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs" align="stretch">
        <Heading level={2} size="card">
          Sounds
        </Heading>
        <SoundSettings />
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
| `ref` | `Ref<HTMLDivElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>SoundSettings okur: 10 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `choice.padding-block` | 8 px | `inner.sm` |
| `choice.text-gap` | 2 px | `ref.size.2` |
| `choice.type.md` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |
| `divider.fill` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `divider.radius` | 9999 px | `radius.bar` |
| `divider.thickness` | 2 px | `line-width.divider` |
| `sound-settings.column-gap` | 24 px | `space.md` |
| `sound-settings.gap` | 8 px | `space.xs` |
| `sound-settings.max-width` | 680 px | `size.content.default` |
| `sound-settings.row-gap` | 16 px | `space.sm` |

</details>

Doğrudan okuduğu anlamsal değerler: `size.content.narrow` `text.soft` `type.helper`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>SoundWelcome</strong></td><td>İlk açılışta sesleri sorar; çocuk önce bir örnek duyar, sonra seçer.</td><td><a href="sound-welcome.md">sound-welcome.md</a></td><td></td></tr><tr><td><strong>Switch</strong></td><td>Bir özelliği açar ya da kapatır ve hemen uygular.</td><td><a href="switch.md">switch.md</a></td><td></td></tr><tr><td><strong>AudioButton</strong></td><td>Bir kelimeyi ya da cümleyi çalan büyük buton.</td><td><a href="audio-button.md">audio-button.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr></tbody></table>
