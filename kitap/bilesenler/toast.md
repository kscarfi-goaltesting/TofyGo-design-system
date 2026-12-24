---
description: "Yapılan işin olduğunu söyleyip kendiliğinden giden kısa haber."
icon: layer-group
tone: dusk
keywords:
  - "Toast"
  - "Açılır katman"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Toast

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Açılır katman](grup-acilir-katman.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=toast--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=toast--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 9 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/toast--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- İş bitti ve ekranda başka bir işareti yok: "Report saved".
- Bir iş geri alınabilir: "Word taken out", "Bring it back".

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Bilgi okunmadan gitmemeliyse: [Alert](alert.md)
- Sayfanın tamamını ilgilendiriyorsa: [Banner](banner.md)
- Yanıt bekleniyorsa: [Dialog](dialog.md)
- Bir cevabın sonucuysa: [FeedbackBar](feedback-bar.md)
- Bir alanın hatasıysa: [TextField](text-field.md)

{% endcolumn %}
{% endcolumns %}

## Yap ve yapma

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toast/short-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toast/short-yap.webp" alt="Yap: Haber bir cümle."></picture></figure>

{% hint style="success" %}
**Yap.** Haber bir cümle.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toast/short-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toast/short-yapma.webp" alt="Yapma: Haber bir paragraf."></picture></figure>

{% hint style="danger" %}
**Yapma.** Haber bir paragraf.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Haber altı saniye durur. Uzun yazı okunmadan gider.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toast/not-an-error-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toast/not-an-error-yap.webp" alt="Yap: Sorun kendi alanında yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Sorun kendi alanında yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toast/not-an-error-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toast/not-an-error-yapma.webp" alt="Yapma: Sorun haberle söyleniyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sorun haberle söyleniyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Haber gidince ne yapılacağı da gider. Sorun çözülene kadar yerinde durmalı.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toast/not-for-answers-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toast/not-for-answers-yap.webp" alt="Yap: Cevabın sonucu alttaki çubukta."></picture></figure>

{% hint style="success" %}
**Yap.** Cevabın sonucu alttaki çubukta.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toast/not-for-answers-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toast/not-for-answers-yapma.webp" alt="Yapma: Cevabın sonucu yukarıdaki haberde."></picture></figure>

{% hint style="danger" %}
**Yapma.** Cevabın sonucu yukarıdaki haberde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk cevap verirken aşağıya bakar. Sonuç, basılan yerin yanında olur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/toast/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/toast/parcalar.webp" alt="Toast bileşeninin numaralı parçaları: 1 Haber, 2 Eylem, 3 Kapat"></picture></figure>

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
| **Kurulum** | `ToastProvider` uygulamanın kökünde bir kez durur. Haber `useToast().show(...)` ile verilir. |
| **Yer** | Ekranın üstünde, ortada durur. Ana buton her zaman alttadır, haber onu örtmez. |
| **Süre** | Altı saniye, içinde iş varsa on saniye. Dokunurken, üstündeyken ya da odaktayken beklenir. |
| **Sıra** | Aynı anda tek haber görünür, öbürleri sırada bekler. Aynı kimlikle verilen haber yerinde yenilenir. |
| **Kapatma** | Kapat butonu, Esc ya da yukarı itmek kapatır. |
| **Pencere açıkken** | Native’de haber açık pencerenin arkasında kalır. Önce pencere kapatılır, sonra haber verilir. |
| **React dışından** | `createToastQueue()` ile açılan sıra `queue` olarak verilir; haber bir servis dosyasından da gösterilir. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Gelince** | Yukarıdan iner ve belirir. | `motion.open` `motion.fade` |
| **Gidince** | Yukarı çıkar ve solar. | `motion.close` `motion.fade` |
| **Parmakla itince** | Parmağı izler. Üçte biri gittiyse kapanır, yoksa yerine döner. | `motion.open` |
| **Azaltılmış harekette** | Kaymaz, yerinde belirir ve solar. | `motion.fade` |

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
- Native’de ekran okuyucu açıkken içinde iş olan haber kendiliğinden kapanmaz.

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

// ToastProvider uygulamanın kökünde, TofyProvider'ın içinde bir kez durur.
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

// ToastProvider uygulamanın kökünde, TofyProvider'ın içinde bir kez durur.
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
| `description` | `string` |  | İkinci cümle: ne yapılacağı. |
| `tone` | `'info' \| 'correct' \| 'not-yet' \| 'neutral'` | `'neutral'` | Anlamı ve rengi. Rengin yanında hep ikon ya da kelime durur. |
| `icon` | `IconData` |  | Verilmezse tonun kendi ikonu kullanılır. |
| `action` | `{ label: string; onPress: () => void }` |  | Haberin içindeki iş. Aynı iş ekranda da bulunur. |

### ToastProvider

Haberlerin çizildiği yer. Uygulamanın kökünde, TofyProvider'ın içinde bir kez durur.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `children` (zorunlu) | `ReactNode` |  | Uygulamanın tamamı. Kökte bir kez, `TofyProvider` içinde durur. |
| `queue` | `ToastQueue<ToastContent>` |  | React dışından da haber göstermek için: `const toasts = createToastQueue<ToastContent>()`. |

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

### ToastEntry

Sıradaki bir haber.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `content` (zorunlu) | `T` |  |  |
| `duration` (zorunlu) | `number \| null` |  | Ekranda kalacağı süre. `null` ise kendiliğinden kapanmaz. |

### ToastShowOptions

Haber gösterirken verilebilecekler.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `duration` | `number \| null` |  |  |
| `hasAction` | `boolean` |  | İçinde iş olan haber daha uzun kalır. Verilmezse haberin kendi `action` alanına bakılır. |

### ToastContent

`useToast().show(...)` ile verilen haber.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `title` (zorunlu) | `string` |  | Ne olduğu, bir cümle: "Report saved". |
| `description` | `string` |  | İkinci cümle: ne yapılacağı. |
| `tone` | `'info' \| 'correct' \| 'not-yet' \| 'neutral'` |  | Anlamı ve rengi. Rengin yanında hep ikon ya da kelime durur. |
| `icon` | `IconData` |  | Verilmezse tonun kendi ikonu kullanılır. |
| `action` | `{ label: string; onPress: () => void }` |  | Haberin içindeki iş. Aynı iş ekranda da bulunur. |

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
| `toast.border` | açık `#8066b4`, koyu `#9c86cc` | `border.overlay` |
| `toast.fill` | açık `#ffffff`, koyu `#3a2462` | `surface.overlay` |
| `toast.margin` | 16 px | `space.sm` |
| `toast.padding` | 16 px | `space.sm` |
| `toast.radius` | 24 px | `radius.card` |
| `toast.width` | 600 px | `breakpoint.md` |

</details>

Doğrudan okuduğu anlamsal değerler: `layer.toast` `line-width.control` `motion.close` `motion.fade` `motion.open`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Alert</strong></td><td>Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır.</td><td><a href="alert.md">alert.md</a></td><td></td></tr><tr><td><strong>Banner</strong></td><td>Ekranın en üstünde, kenardan kenara durur ve bütün ekranı ilgilendiren bir haberi verir.</td><td><a href="banner.md">banner.md</a></td><td></td></tr><tr><td><strong>Dialog</strong></td><td>Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere.</td><td><a href="dialog.md">dialog.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="feedback-bar.md">feedback-bar.md</a></td><td></td></tr></tbody></table>
