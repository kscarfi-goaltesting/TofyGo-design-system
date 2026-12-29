---
description: "Yapılan işin olduğunu söyleyip kendiliğinden giden kısa haber."
icon: layer-group
tone: welcome
keywords:
  - "Toast"
  - "kısa bildirim geçici mesaj"
  - "snackbar notification saved message"
  - "Açılır katman"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Toast

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Açılır katman](grup-acilir-katman.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 13 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/toast--belge) |

## Ne zaman kullanılır

- İş bitti ve ekranda başka bir işareti yok: "Report saved".
- Bir iş geri alınabilir: "Word taken out", "Bring it back".

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=toast--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=toast--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Bilgi okunmadan gitmemeliyse: [Alert](alert.md)
- Sayfanın tamamını ilgilendiriyorsa: [Banner](banner.md)
- Yanıt bekleniyorsa: [Dialog](dialog.md)
- Bir cevabın sonucuysa: [FeedbackBar](feedback-bar.md)
- Bir alanın hatasıysa: [TextField](text-field.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toast/short-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toast/short-yap.png" alt="Doğru: Haber bir cümle."></picture></figure>

{% hint style="success" %}
**Doğru.** Haber bir cümle.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toast/short-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toast/short-yapma.png" alt="Yanlış: Haber bir paragraf."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Haber bir paragraf.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Haber altı saniye durur. Uzun yazı okunmadan gider.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toast/not-an-error-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toast/not-an-error-yap.png" alt="Doğru: Sorun kendi alanında yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Sorun kendi alanında yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toast/not-an-error-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toast/not-an-error-yapma.png" alt="Yanlış: Sorun haberle söyleniyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sorun haberle söyleniyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Haber gidince ne yapılacağı da gider. Sorun çözülene kadar yerinde durmalı.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toast/not-for-answers-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toast/not-for-answers-yap.png" alt="Doğru: Cevabın sonucu alttaki çubukta."></picture></figure>

{% hint style="success" %}
**Doğru.** Cevabın sonucu alttaki çubukta.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toast/not-for-answers-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toast/not-for-answers-yapma.png" alt="Yanlış: Cevabın sonucu yukarıdaki haberde."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Cevabın sonucu yukarıdaki haberde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk cevap verirken aşağıya bakar. Sonuç, basılan yerin yanında olur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toast/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toast/parcalar.png" alt="Toast bileşeninin numaralı parçaları: 1 Haber, 2 Eylem, 3 Kapat"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Haber.** Ne olduğunu bir cümleyle söyler.
2. **Eylem.** İsteğe bağlı tek iş. Aynı iş ekranda da bulunur.
3. **Kapat.** Süreyi beklemeden kapatır.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Renkli zemin** | `variant: "tinted"` kutuyu tonun rengine boyar. Verilmezse kutu beyazdır, `danger` her zaman renklidir. |
| **Kalan süreyi göstermek** | `showTime: true` kutunun altına kısalan bir çizgi koyar; süre bitince haber gider. Çizgi süreyle birlikte durur ve yalnızca yetişkin ekranında çizilir: çocuk ekranında geri sayım yoktur. |
| **Kurulum** | `ToastProvider` uygulamanın kökünde bir kez durur. Haber `useToast().show(...)` ile verilir. |
| **Yer** | Ekranın üstünde, ortada durur. Telefonda ana buton alttadır, haber onu örtmez. Geniş ekranda da ortadadır: sağ üstte sayfanın ana butonu durur, pencere kapanınca odak ona döner. |
| **Süre** | Altı saniye. Dokunurken, üstündeyken ya da odaktayken beklenir. `duration` verilirse o geçerlidir. |
| **İçinde iş varsa** | Web’de kapatılana kadar durur. Native’de on saniye durur, ekran okuyucu açıkken o da kapanmaz. |
| **Sıra** | Aynı anda tek haber görünür, öbürleri sırada bekler. Aynı kimlikle verilen haber yerinde yenilenir. |
| **Kapatma** | Kapat butonu, Esc ya da yukarı itmek kapatır. |
| **Kitle** | Haber, onu çağıran ekranın kitlesiyle görünür. Yetişkin ekranından gelen büyük yazılmaz, çocuk ekranında kırmızı haber uyarır. |
| **Pencere açıkken** | Haber en üstteki pencerenin üstünde görünür. Pencere kapanınca süresi baştan başlamadan sayfada kalır. |
| **React dışından** | `createToastQueue()` ile açılan sıra `queue` olarak verilir; haber bir servis dosyasından da gösterilir. |
| **Dar kap** | Ekranın iki kenarından içeride durur, iş butonu yazının altına iner. |
| **Uzun metin** | Başlık ve açıklama alt satıra iner, kesilmez. Uzun haber için `Alert` daha uygundur. |
| **Boş hâl** | Yoktur: haber yokken ekranda hiçbir şey durmaz. Okuyucunun dinlediği bölge görünmez. |
| **Hata hâli** | Yarıda kalan iş yetişkin ekranında `danger` tonuyla ve “Send again” gibi bir işle verilir, okunup kapatılana kadar bekler. Düzeltilmesi gereken hata `Alert` ile kalıcı yazılır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Gelince** | Yukarıdan iner ve belirir. | `motion.open` `motion.fade` |
| **`showTime` verilince** | Alttaki çizgi süre boyunca aynı hızla kısalır. Süre durunca o da durur. |  |
| **Gidince** | Yukarı çıkar ve solar. İnerken kapatılırsa bulunduğu yerden döner. | `motion.close` `motion.fade` |
| **Sırada haber varsa** | Öndeki gidince sıradaki yukarıdan iner. İki haber üst üste durmaz. | `motion.open` `motion.fade` |
| **Parmakla itince** | Parmağı izler. Üçte biri gittiyse kapanır, yoksa yerine döner. | `motion.open` |
| **Azaltılmış harekette** | Kaymaz, yerinde belirir ve solar. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="toast.css" %}
```css
/* Gelince */
.toast__panel {
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: translateY(calc(var(--tg-offset-enter) * -1));
  }
}

/* Gidince */
.toast[data-closing] {
  opacity: 0;
  transform: translateY(calc(var(--tg-offset-enter) * -1));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}

/* Sırada haber varsa */
.toast__panel {
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: translateY(calc(var(--tg-offset-enter) * -1));
  }
}

/* Parmakla itince */
.toast__panel {
  transform: translateY(var(--y));
  transition: transform var(--tg-motion-open);
}

/* Azaltılmış harekette */
.toast {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

.toast[data-closing] {
  animation: tg-fade-out var(--tg-motion-fade) forwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, fadeOut, rise, transition, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Gelince
<Animated.View style={animate([rise(-t.offset.enter), t.motion.open], [fade, t.motion.fade])} />

// Gidince
<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : -t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>

// Sırada haber varsa
<Animated.View style={animate([rise(-t.offset.enter), t.motion.open], [fade, t.motion.fade])} />

// Parmakla itince
<Animated.View
  style={[
    { transform: [{ translateY: y }] },
    transition(t.motion.open, 'transform'),
  ]}
/>

// Azaltılmış harekette
<Animated.View style={animate([fade, t.motion.fade])} />

<Animated.View style={animate([fadeOut, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Olanı söyler: "Report saved".
- "Successfully" gibi süsler yazılmaz.
- Eylem bir fiildir ve sonucu söyler: "Bring it back".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Saved to your notebook* | *Your word was saved successfully* |
| Yetişkin | *Rapor kaydedildi* | *İşlem başarıyla tamamlandı* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Done: Report saved
>
> Messages, region

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Haberin butonlarına gelir. Odaktayken haber gitmez. |
| <kbd>Esc</kbd> | Haberi kapatır, odak geldiği yere döner. |

- Haber gelince okunur, odak yerinden oynamaz.
- iOS’ta iki parmakla Z çizmek haberi kapatır.
- İçinde iş olan habere klavyeyle ya da okuyucuyla ulaşmak zaman ister. Bu yüzden web’de kendiliğinden kapanmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ToastExample.tsx" %}
```tsx
import { Button, ToastProvider, useToast } from '@tofygo/react';

function SaveReport() {
  const toast = useToast();

  return (
    <Button variant="secondary" onPress={() => toast.show({ title: 'Report saved', tone: 'correct' })}>
      Save the report
    </Button>
  );
}

// ToastProvider uygulamanın kökünde, AppProvider'ın içinde bir kez durur.
export default function Example() {
  return (
    <ToastProvider>
      <SaveReport />
    </ToastProvider>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ToastExample.tsx" %}
```tsx
import { Button, ToastProvider, useToast } from '@tofygo/react-native';

function SaveReport() {
  const toast = useToast();

  return (
    <Button variant="secondary" onPress={() => toast.show({ title: 'Report saved', tone: 'correct' })}>
      Save the report
    </Button>
  );
}

// ToastProvider uygulamanın kökünde, AppProvider'ın içinde bir kez durur.
export default function Example() {
  return (
    <ToastProvider>
      <SaveReport />
    </ToastProvider>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

### Toast

Kısa haber. Aynı anda bir tane görünür; dokunulurken kapanmaz.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `title` (zorunlu) | `string` |  | Ne olduğu, bir cümle: "Report saved". |
| `onClose` | `() => void` |  | Kapatma butonuna basılınca. |
| `icon` | `IconData` |  | Verilmezse tonun kendi ikonu kullanılır. |
| `description` | `string` |  | İkinci cümle: ne yapılacağı. |
| `tone` | `'correct' \| 'not-yet' \| 'danger' \| 'info' \| 'neutral'` | `'neutral'` | Anlamı ve rengi. Rengin yanında hep ikon ya da kelime durur. `danger` kendiliğinden kapanmaz ve yalnızca yetişkin ekranında görünür. |
| `variant` | `'neutral' \| 'tinted'` | `'neutral'` | Zemin. `neutral` her tonda aynı sakin zemindir, `tinted` zemini ve kenarı tonun rengine boyar. `danger` her zaman renklidir. |
| `showTime` | `boolean` |  | Kalan süreyi altta kısalan çizgi gösterir. Yalnızca yetişkin ekranında çizilir: çocuk ekranında geri sayım yoktur. |
| `action` | `{ label: string; onPress: () => void; }` |  | Haberin içindeki iş. Aynı iş ekranda da bulunur. |

### ToastProvider

Haberlerin çizildiği yer. Uygulamanın kökünde, AppProvider'ın içinde bir kez durur.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `children` (zorunlu) | `ReactNode` |  | Uygulamanın tamamı. Kökte bir kez, `AppProvider` içinde durur. |
| `queue` | `ToastQueue<ToastContent>` |  | React dışından da haber göstermek için: `const toasts = createToastQueue<ToastContent>()`. |

### ToastContent

`useToast().show(...)` ile verilen haber.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `title` (zorunlu) | `string` |  | Ne olduğu, bir cümle: "Report saved". |
| `description` | `string` |  | İkinci cümle: ne yapılacağı. |
| `tone` | `'info' \| 'correct' \| 'not-yet' \| 'danger' \| 'neutral'` |  | Anlamı ve rengi. Rengin yanında hep ikon ya da kelime durur. `danger` kendiliğinden kapanmaz ve yalnızca yetişkin ekranında görünür. |
| `variant` | `'neutral' \| 'tinted'` | `'neutral'` | Zemin. `neutral` her tonda aynı sakin zemindir, `tinted` zemini ve kenarı tonun rengine boyar. `danger` her zaman renklidir. |
| `icon` | `IconData` |  | Verilmezse tonun kendi ikonu kullanılır. |
| `showTime` | `boolean` |  | Kalan süreyi altta kısalan çizgi gösterir. Yalnızca yetişkin ekranında çizilir: çocuk ekranında geri sayım yoktur. |
| `action` | `{ label: string; onPress: () => void }` |  | Haberin içindeki iş. Aynı iş ekranda da bulunur. |
| `audience` | `'child' \| 'adult'` |  | Kime söyleniyor? `useToast`, onu çağıran ekranın kitlesini kendi yazar. React dışından gösterilen haberde uygulamanınki geçerlidir. |

### ToastQueue

Haber sırası. React dışından da çağrılır.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `show` (zorunlu) | `string` |  |  |
| `dismiss` (zorunlu) | `void` |  | Kimlik verilmezse ekrandaki haberi kapatır. |
| `clear` (zorunlu) | `void` |  |  |
| `pause` (zorunlu) | `void` |  |  |
| `resume` (zorunlu) | `void` |  |  |
| `get` (zorunlu) | `() => ToastQueueState<T>` |  |  |
| `subscribe` (zorunlu) | `(listener: () => void) => () => void` |  |  |

### Store

Değeri tutan, değişince haber veren küçük depo. React dışından da kullanılır; işlevleri tek başına da verilebilir.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `get` (zorunlu) | `() => S` |  |  |
| `set` (zorunlu) | `(next: S) => void` |  |  |
| `subscribe` (zorunlu) | `(listener: () => void) => () => void` |  |  |

### ToastQueueState

Haberlerin durumu.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `current` (zorunlu) | `ToastEntry<T> \| null` |  | Ekrandaki tek haber. |
| `waiting` (zorunlu) | `readonly ToastEntry<T>[]` |  |  |
| `paused` (zorunlu) | `boolean` |  | Dokunuluyor ya da odakta; süre durdu. |
| `left` (zorunlu) | `number \| null` |  | Son başladığı ya da durduğu anda kalan milisaniye. `null`: haber süresizdir. |

### ToastEntry

Sıradaki bir haber.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `content` (zorunlu) | `T` |  |  |
| `duration` (zorunlu) | `number \| null` |  | Ekranda kalacağı süre. `null` ise kendiliğinden kapanmaz. |
| `isTimed` (zorunlu) | `boolean` |  | Süreyi uygulama verdi. Vermediyse içinde iş olan haber web'de kapatılana kadar durur. |

### ToastShowOptions

Haber gösterirken verilebilecekler.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `duration` | `number \| null` |  |  |
| `hasAction` | `boolean` |  | İçinde iş olan haber daha uzun kalır. Verilmezse haberin kendi `action` alanına bakılır. |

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

<summary>Toast okur: 6 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `toast.border` | açık `#d7cbf7`, koyu `#5b4386` | `border.overlay` |
| `toast.fill` | açık `#ffffff`, koyu `#3a2462` | `surface.overlay` |
| `toast.margin` | 16 px | `space.sm` |
| `toast.padding` | 16 px | `space.sm` |
| `toast.radius` | 24 px | `radius.card` |
| `toast.width` | 600 px | `breakpoint.md` |

</details>

Doğrudan okuduğu anlamsal değerler: `layer.toast` `line-width.control` `motion.close` `motion.fade` `motion.open`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Alert</strong></td><td>Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır.</td><td><a href="alert.md">alert.md</a></td><td></td></tr><tr><td><strong>Banner</strong></td><td>Ekranın en üstünde, kenardan kenara durur ve bütün ekranı ilgilendiren bir haberi verir.</td><td><a href="banner.md">banner.md</a></td><td></td></tr><tr><td><strong>Dialog</strong></td><td>Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere.</td><td><a href="dialog.md">dialog.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="feedback-bar.md">feedback-bar.md</a></td><td></td></tr></tbody></table>
