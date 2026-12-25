---
description: "Uygulama açılırken bir kez oynar: amblem basar, markanın adı harf harf yerine oturur."
icon: hourglass-half
tone: record
keywords:
  - "AppOpening"
  - "açılış ekranı uygulama açılışı"
  - "Durum"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# AppOpening

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Durum](grup-durum.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=app-opening--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=app-opening--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/app-opening--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Uygulama soğuk açılıyorsa: sistemin açılış görüntüsünden hemen sonra.
- Web uygulaması ilk ekranını hazırlıyorsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Uygulama arka plandan dönüyorsa: doğrudan kalınan ekran gelir
- Bir ekran yükleniyorsa: [LoadingState](loading-state.md)
- Bir ekrandan öbürüne geçiliyorsa: [ScreenTransition](screen-transition.md)
- Yalnızca logo gösterilecekse: [Logo](logo.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/app-opening/once-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/app-opening/once-yap.png" alt="Yap: Açılış bir kez oynar, sonra ilk ekran gelir."></picture></figure>

{% hint style="success" %}
**Yap.** Açılış bir kez oynar, sonra ilk ekran gelir.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/app-opening/once-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/app-opening/once-yapma.png" alt="Yapma: Her ekran değişiminde logo yeniden oynar."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her ekran değişiminde logo yeniden oynar.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk uygulamayı günde birkaç kez açar. Aynı animasyonu her adımda beklemek dersi yavaşlatır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/app-opening/nothing-else-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/app-opening/nothing-else-yap.png" alt="Yap: Ekranda yalnızca amblem ve ad var."></picture></figure>

{% hint style="success" %}
**Yap.** Ekranda yalnızca amblem ve ad var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/app-opening/nothing-else-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/app-opening/nothing-else-yapma.png" alt="Yapma: Açılışın üstünde slogan, sürüm ya da buton var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Açılışın üstünde slogan, sürüm ya da buton var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Açılış 1,2 saniye sürer. Okunacak bir şey konursa ya okunamaz ya da açılış uzar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/app-opening/tap-anywhere-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/app-opening/tap-anywhere-yap.png" alt="Yap: Atlamak için ekranın herhangi bir yerine dokunulur."></picture></figure>

{% hint style="success" %}
**Yap.** Atlamak için ekranın herhangi bir yerine dokunulur.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/app-opening/tap-anywhere-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/app-opening/tap-anywhere-yapma.png" alt="Yapma: Köşede küçük bir &quot;Skip&quot; butonu."></picture></figure>

{% hint style="danger" %}
**Yapma.** Köşede küçük bir "Skip" butonu.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Buton çocuğa bir seçim yapması gerektiğini söyler. Açılış o butonu bulup basmaktan kısadır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/app-opening/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/app-opening/parcalar.png" alt="AppOpening bileşeninin numaralı parçaları: 1 Zemin, 2 Dev iz, 3 Ad"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Zemin.** Markanın rengi, sistemin açılış görüntüsüyle aynıdır.
2. **Dev iz.** Basan amblemin bıraktığı iz. Amblemi olmayan markada yoktur.
3. **Ad.** Logonun harfleri, markanın dosyasından.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Bitiş** | 1200 ms sonra uygulama hazırsa `onFinish` bir kez çalışır. Uygulama o anda ilk ekranını çizer. |
| **Atlama** | Dokunuş ya da herhangi bir tuş son kareye geçirir. Çocuk beklemek zorunda kalmaz. |
| **Bekleme** | `ready={false}` iken son karede durur. Bir saniyeyi geçerse adın altında bekleme işareti belirir, ad kıpırdamaz. |
| **Dar ekran** | Ad, ekranın eninin yüzde sekseninde kalır. Dev iz kenarlardan taşar, sayfayı kaydırmaz. |
| **Geniş ekran** | Ad 280 pikselde kalır, dev izin tamamı görünür. |
| **Amblemsiz marka** | İlk harf amblemin yerine 200 ms'de iner. Boş bir an kalmaz. |
| **Boş hâl** | Yoktur: ad her zaman çizilir. |
| **Uzun metin** | Yazı yoktur, ad bir çizimdir. Metin boyu ayarı onu büyütmez. |
| **Hata hâli** | Uygulama açılamıyorsa hatayı `ErrorState` gösterir. Açılış kendi başına hata söylemez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **0 ile 200 ms** | Amblem ağır kalkar, hızlı basar. Açılış sesinin ilk vuruşu basış anındadır. | `motion.emblem-lift` `motion.emblem-press` `beat.launch` |
| **200 ile 480 ms** | Amblem erir, aynı yerden dev izi büyür. | `motion.launch-print` |
| **400 ile 860 ms** | Harfler soldan sağa yerine iner. Sonuncusu sesin son notasında değer. | `motion.launch-letter` `beat.launch-word` `beat.launch-end` |
| **1200 ms** | Son kare durur, uygulama ilk ekranını gösterir. | `budget.launch` |

{% tabs %}

{% tab title="React" %}

{% code title="Bileşenle" %}
```tsx
<CharacterStage motion="correct" playKey={count} />
```
{% endcode %}

{% code title="Sırayla gelme" %}
```css
.segments {
  display: flex;
  gap: var(--tg-space-xs);
}

.segment {
  inline-size: var(--tg-size-icon-md);
  aspect-ratio: 3 / 4;
  border-radius: 50%;
  background-color: var(--tg-fill-progress-full);
  animation: segment-land var(--tg-motion-place) both;

  /* Her parmak bir öncekinden biraz sonra basar. */
  animation-delay: calc(var(--segment) * var(--tg-delay-segment));
}

@keyframes segment-land {
  from {
    opacity: 0;
    transform: translateY(calc(var(--tg-offset-enter) * -1)) scale(var(--tg-scale-lifted));
  }
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import { CharacterStage } from '@tofygo/react-native';

// 1200 ms
<CharacterStage motion="correct" playKey={count} />
```
{% endcode %}

{% code title="Sırayla gelme" %}
```tsx
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { animate, fade, useTokens, type Keyframes } from '@tofygo/react-native';

export default function Toes() {
  const t = useTokens();
  const land: Keyframes = {
    from: { transform: [{ translateY: -t.offset.enter }, { scale: t.scale.lifted }] },
    to: { transform: [{ translateY: 0 }, { scale: 1 }] },
  };

  return (
    <View style={{ flexDirection: 'row', gap: t.space.xs }}>
      {[0, 1, 2, 3].map((segment) => {
        // Her parmak bir öncekinden biraz sonra basar.
        const delay = segment * t.delay.segment;
        return (
          <Animated.View
            key={segment}
            style={[
              { width: t.size.icon.md, aspectRatio: 3 / 4, borderRadius: t.radius.full, backgroundColor: t.fill.progress.full },
              animate([land, t.motion.place, { delay }], [fade, t.motion.fade, { delay }]),
            ]}
          />
        );
      })}
    </View>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Açılışta yazı yoktur, yalnızca markanın adı durur.
- Bekleme sözü ekran okuyucu içindir: "Loading".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *TofyGo* | *Welcome back! We missed you* |
| Yetişkin | *Loading* | *Please wait while we load your content* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> TofyGo, image

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Herhangi bir tuş</kbd> | Son kareye geçer. |

- Odak almaz. Açılış bitince odağı ilk ekranın başlığına uygulama verir.
- Azaltılmış harekette parçalar oynamaz: son kare 150 ms'de belirir ve uygulama hazırsa hemen biter.
- Ses kapalı başlar. Açık olsa da telefon sessizdeyse duyulmaz. Web'de tarayıcı, sayfaya ilk dokunuştan önce ses çalmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="AppOpeningExample.tsx" %}
```tsx
import { useState, type ReactNode } from 'react';
import { AppOpening } from '@tofygo/react';

export default function Example({ ready = true, children }: { ready?: boolean; children?: ReactNode }) {
  const [opened, setOpened] = useState(false);
  return opened ? children : <AppOpening ready={ready} onFinish={() => setOpened(true)} />;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="AppOpeningExample.tsx" %}
```tsx
import { useState, type ReactNode } from 'react';
import { AppOpening } from '@tofygo/react-native';

export default function Example({ ready = true, children }: { ready?: boolean; children?: ReactNode }) {
  const [opened, setOpened] = useState(false);
  return opened ? children : <AppOpening ready={ready} onFinish={() => setOpened(true)} />;
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `onFinish` (zorunlu) | `() => void` |  | Açılış bitince ve uygulama hazır olunca bir kez çalışır. Azaltılmış harekette hemen çalışır. |
| `ready` | `boolean` |  | Uygulama hazır mı? Hazır değilse açılış son karesinde bekler; bir saniyeden uzun sürerse bekleme işareti gelir. |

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

<summary>AppOpening okur: 5 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `app-opening.emblem` | 160 px | `ref.size.160` |
| `app-opening.print` | 720 px | `ref.size.720` |
| `app-opening.print-from` | 0.24 |  |
| `app-opening.wait-gap` | 48 px | `space.xl` |
| `app-opening.word` | 280 px | `ref.size.280` |

</details>

Doğrudan okuduğu anlamsal değerler: `logo.first` `logo.second` `motion.emblem-lift` `motion.emblem-press` `motion.launch-letter` `motion.launch-print` `motion.reduced` `scale.lifted` `scale.pressed` `scale.stamp` `tilt.emblem` `tone.brand.emblem`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Logo</strong></td><td>TofyGo logosu: biçimi marka dosyasından, rengi bulunduğu yüzeyden gelir.</td><td><a href="logo.md">logo.md</a></td><td></td></tr><tr><td><strong>LoadingState</strong></td><td>Ekran gelene kadar sırayla dolan dört parmakla beklendiğini söyler.</td><td><a href="loading-state.md">loading-state.md</a></td><td></td></tr><tr><td><strong>ScreenTransition</strong></td><td>Yeni ekranı pasaport sayfası gibi yana kaydırarak getirir, eskisini gönderir.</td><td><a href="screen-transition.md">screen-transition.md</a></td><td></td></tr><tr><td><strong>SoundWelcome</strong></td><td>İlk açılışta sesleri sorar; çocuk önce bir örnek duyar, sonra seçer.</td><td><a href="sound-welcome.md">sound-welcome.md</a></td><td></td></tr></tbody></table>
