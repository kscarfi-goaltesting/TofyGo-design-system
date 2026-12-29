---
description: "Bağlantı olmadığını ya da sayfanın açılmadığını kimseyi suçlamadan söyler ve yeniden denetir."
icon: hourglass-half
tone: record
keywords:
  - "OfflineState"
  - "çevrimdışı internet yok bağlantı yok sayfa açılmadı"
  - "offline no internet connection error retry not loaded"
  - "Durum"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# OfflineState

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Durum](grup-durum.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 8 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/offline-state--belge) |

## Ne zaman kullanılır

- Ekranın içeriği internetten gelecekken bağlantı yoksa.
- Kartın içeriği gelmediyse ama ekranın kalanı çalışıyorsa.
- Bağlantı varken çocuğun sayfası açılmadıysa, `reason="not-loaded"` ile.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=offline-state--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=offline-state--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Ekran çalışıyor, yalnızca bağlantı zayıfsa: [Banner](banner.md)
- Yetişkin ekranında kayıtlar bağlantı varken gelmediyse: [Alert](alert.md)
- İçerik henüz hiç yoksa: [EmptyState](empty-state.md)
- Cevap hâlâ bekleniyorsa: [LoadingState](loading-state.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/offline-state/no-blame-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/offline-state/no-blame-yap.png" alt="Doğru: &quot;No internet right now.&quot; yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** "No internet right now." yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/offline-state/no-blame-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/offline-state/no-blame-yapma.png" alt="Yanlış: &quot;Connection error 503&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** "Connection error 503" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kod çocuğa bir şey anlatmaz, bir şeyi bozduğunu düşündürür. "Right now" bunun geçeceğini söyler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/offline-state/what-stays-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/offline-state/what-stays-yap.png" alt="Doğru: Damgaların durduğu yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Damgaların durduğu yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/offline-state/what-stays-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/offline-state/what-stays-yapma.png" alt="Yanlış: Neyin kaybolabileceği yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Neyin kaybolabileceği yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuğun ilk korkusu yaptığının silinmesidir. Cümle bu korkuyu giderir, büyütmez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/offline-state/one-button-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/offline-state/one-button-yap.png" alt="Doğru: Denerken aynı buton bekliyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Denerken aynı buton bekliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/offline-state/one-button-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/offline-state/one-button-yapma.png" alt="Yanlış: Denerken buton kapanıyor, yanına dönen bir gösterge geliyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Denerken buton kapanıyor, yanına dönen bir gösterge geliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Bastığı yer cevap verirse çocuk ikinci kez basmaz. Odak da kaybolmaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/offline-state/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/offline-state/parcalar.png" alt="OfflineState bileşeninin numaralı parçaları: 1 Tofy, 2 Cümle, 3 Buton"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Tofy.** Haritasına bakar, kıpırdamaz. Kartta ve yetişkin ekranında yerine bir ikon durur.
2. **Cümle.** Ne olduğu ve bağlantısız neyin hâlâ durduğu.
3. **Buton.** "Try again". Denerken bekler ve ne yaptığını yazar.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boylar** | `md` kartın içindir. `full` ekranın yerine geçer ve kendi zeminini getirir. Ekranın alt menüsü varsa `SafeAreaScreen` içine konur, menü yerinde kalır. |
| **Açılmayan sayfa** | `reason="not-loaded"` bağlantı varken gelmeyen sayfadır. "This page did not open." yazar, çocuğa damgalarının durduğunu söyler. Tam ekranda pasaportun kâğıdında boş bir bank durur, Tofy görünmez. |
| **Kendi başlığı** | Gelmeyenin adı belliyse `title` onu söyler: "This game did not open." `icon` da o işi gösterir. |
| **Denerken** | `retrying` verilince buton bekler, ikinci dokunuş sayılmaz. Ekranda başka hiçbir şey yerinden oynamaz. |
| **Bağlantı gelince** | Ekranı uygulama değiştirir. Çocuğun butona basmasını beklemeden içerik açılmalı. |
| **Kitle** | Bağlantısız çocukta sıcak sarı bir yüzey ve haritalı Tofy vardır. Yetişkinde uygulamanın sakin zemininde bir ikon durur. |
| **Çizim** | Web’de sayfa yüklenince, bağlantı varken iner. İnmeden bağlantı kesildiyse yerinde bir ikon durur. Çizimi olmayan markada da öyledir. |
| **Dar kap** | Kabı doldurur. `full` boyda buton altta, başparmağın yanındadır. |
| **Yatay telefon** | `full` boyda ekran 480 pikselden kısaysa çizim cümlenin yanına geçer. Buton ilk ekranda kalır. |
| **Uzun metin** | Başlık ve açıklama alt satıra iner, alan içeriğiyle uzar. |
| **Boş hâl** | Yoktur: içerik geldiyse bileşen çizilmez. Başlık verilmezse hazır cümlesi yazar. |
| **Hata hâli** | Bileşenin işi budur. Yeniden denemek yine olmazsa aynı ekran sessizce kalır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Bağlantı kesilince** | Çizim ve yazı alttan tek parça gelir. Tofy pozunda durur. | `motion.open` `motion.fade` |
| **Yeniden denenirken** | Yalnızca buton bekler; ekran yerinden oynamaz. |  |
| **Bağlantı dönünce** | Web’de içerik, hâlin yerinde belirir. Native’de bu geçişi ScreenTransition yapar. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="offline-state.css" %}
```css
/* Bağlantı kesilince */
.offline-state__panel {
  animation:
    tg-rise var(--tg-motion-open) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Bağlantı dönünce */
.offline-state {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, rise, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Bağlantı kesilince
<Animated.View style={animate([rise(t.offset.enter), t.motion.open], [fade, t.motion.fade])} />

// Bağlantı dönünce
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Suçlu, özür ve teknik kelime yok: "server", "error", "timeout" yazılmaz.
- `description` bağlantı olmadan ne yapılabileceğini ya da neyin durduğunu söyler.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *No internet right now.* | *Oops! Something went wrong.* |
| Çocuk | *Your stamps are still here.* | *You may lose your progress.* |
| Yetişkin | *The last report is still here.* | *Network request failed (503)* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> No internet right now.
>
> This page did not open.
>
> Try again, button
>
> Looking…

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Butona gelir. Denerken de odak butonda kalır. |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | Yeniden dener. |

- Ekran belirince cümle kendiliğinden söylenir.
- Deneme sonuç vermezse ekran değişmez; cümle bu yüzden yeniden söylenir.
- Bağlantı dönünce odağı gelen içeriğin başlığına ScreenTransition götürür. Kullanmıyorsanız uygulama taşır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="OfflineStateExample.tsx" %}
```tsx
import { useState } from 'react';
import { Heading, OfflineState } from '@tofygo/react';

/** `load` şehri getirir; bağlantı yoksa `false` döner. */
export default function Example({ load = () => new Promise<boolean>((done) => setTimeout(() => done(true), 1500)) }: { load?: () => Promise<boolean> }) {
  const [state, setState] = useState<'offline' | 'retrying' | 'ready'>('offline');
  const retry = async () => {
    setState('retrying');
    setState((await load()) ? 'ready' : 'offline');
  };
  if (state === 'ready') return <Heading level={1}>London</Heading>;
  return <OfflineState size="full" description="Your stamps are still here." retrying={state === 'retrying'} onRetry={retry} />;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="OfflineStateExample.tsx" %}
```tsx
import { useState } from 'react';
import { Heading, OfflineState } from '@tofygo/react-native';

/** `load` şehri getirir; bağlantı yoksa `false` döner. */
export default function Example({ load = () => new Promise<boolean>((done) => setTimeout(() => done(true), 1500)) }: { load?: () => Promise<boolean> }) {
  const [state, setState] = useState<'offline' | 'retrying' | 'ready'>('offline');
  const retry = async () => {
    setState('retrying');
    setState((await load()) ? 'ready' : 'offline');
  };
  if (state === 'ready') return <Heading level={1}>London</Heading>;
  return <OfflineState size="full" description="Your stamps are still here." retrying={state === 'retrying'} onRetry={retry} />;
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `onRetry` (zorunlu) | `() => void` |  | “Try again” butonuna basılınca çalışır. |
| `reason` | `'offline' \| 'not-loaded'` | `'offline'` | Neden: `offline` bağlantı yok, `not-loaded` bağlantı var ama sayfa açılmadı. Çizim, zemin ve hazır cümleler buna göre gelir. |
| `title` | `string` |  | Verilmezse nedenin cümlesi yazar: "No internet right now." ya da "This page did not open." |
| `description` | `string` |  | Bağlantı olmadan yapılabilecek şey: "Your stamps are still here." Açılmayan sayfada verilmezse "Your stamps are safe." yazar. |
| `icon` | `IconData` | `reason === 'offline' ? WifiOffIcon : RetryIcon` | Gelmeyen içeriğin ikonu: oyunda `GamepadIcon`. Verilmezse kopuk bağlantı, açılmayan sayfada yeniden deneme ikonu durur. |
| `retrying` | `boolean` | `false` | Yeniden denenirken `true`. |
| `size` | `'md' \| 'full'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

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

<summary>OfflineState okur: 3 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `offline-state.drawing.ratio` | 1.5 |  |
| `offline-state.drawing.width.narrow` | 280 px | `ref.size.280` |
| `offline-state.drawing.width.wide` | 360 px | `ref.size.360` |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.fade` `motion.open` `offset.enter`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>EmptyState</strong></td><td>Henüz içerik yokken ne olacağını ve ilk adımı gösteren boş ekran.</td><td><a href="empty-state.md">empty-state.md</a></td><td></td></tr><tr><td><strong>LoadingState</strong></td><td>Ekran gelene kadar sırayla dolan dört parmakla beklendiğini söyler.</td><td><a href="loading-state.md">loading-state.md</a></td><td></td></tr><tr><td><strong>Banner</strong></td><td>Ekranın en üstünde, kenardan kenara durur ve bütün ekranı ilgilendiren bir haberi verir.</td><td><a href="banner.md">banner.md</a></td><td></td></tr><tr><td><strong>Toast</strong></td><td>Yapılan işin olduğunu söyleyip kendiliğinden giden kısa haber.</td><td><a href="toast.md">toast.md</a></td><td></td></tr></tbody></table>
