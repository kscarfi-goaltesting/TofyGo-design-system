---
description: "Geri alınamayan işten önce yetişkine bir kez soran, yalnızca iki çıkışı olan pencere."
icon: layer-group
tone: welcome
keywords:
  - "AlertDialog"
  - "silme onayı uyarı penceresi"
  - "confirm delete destructive alert dialog"
  - "Açılır katman"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# AlertDialog

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Açılır katman](grup-acilir-katman.md) | React ve React Native | Yetişkin | [Storybook'ta 7 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/alert-dialog--belge) |

## Ne zaman kullanılır

- Silinen şey geri gelmeyecekse: sınıf, hesap, kayıt.
- İş hemen başkalarına ulaşacaksa ve geri çekilemeyecekse: raporu göndermek.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=alert-dialog--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=alert-dialog--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- İş geri alınabiliyorsa sormayın: hemen yapın, "Bring it back" butonunu gösterin: [Toast](toast.md)
- Form doldurulacaksa ya da ikiden çok seçenek varsa: [Dialog](dialog.md)
- Çocuk bir ekrandan çıkıyorsa soru sormayın, doğrudan çıksın: [IconButton](icon-button.md)
- Çocuk ayarlara ya da mağazaya gidiyorsa: [ParentGate](parent-gate.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert-dialog/say-what-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert-dialog/say-what-yap.png" alt="Doğru: Başlık ve buton işi adıyla söylüyor: &quot;Delete Class 4B?&quot;, &quot;Delete class&quot;."></picture></figure>

{% hint style="success" %}
**Doğru.** Başlık ve buton işi adıyla söylüyor: "Delete Class 4B?", "Delete class".
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert-dialog/say-what-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert-dialog/say-what-yapma.png" alt="Yanlış: &quot;Are you sure?&quot; ve altında &quot;Yes&quot;, &quot;Cancel&quot;."></picture></figure>

{% hint style="danger" %}
**Yanlış.** "Are you sure?" ve altında "Yes", "Cancel".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çoğu kişi yalnızca butonu okur. "Yes" neyin silineceğini söylemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert-dialog/name-the-loss-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert-dialog/name-the-loss-yap.png" alt="Doğru: Neyin gideceği tek tek yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Neyin gideceği tek tek yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert-dialog/name-the-loss-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert-dialog/name-the-loss-yapma.png" alt="Yanlış: Yalnızca &quot;This action cannot be undone.&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yalnızca "This action cannot be undone." yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Karar, kaybın ne olduğunu bilince verilir. Genel uyarı okunmadan geçilir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert-dialog/red-means-gone-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert-dialog/red-means-gone-yap.png" alt="Doğru: Rapor göndermek mor butonla onaylanıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Rapor göndermek mor butonla onaylanıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert-dialog/red-means-gone-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert-dialog/red-means-gone-yapma.png" alt="Yanlış: Rapor göndermek kırmızı butonla onaylanıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Rapor göndermek kırmızı butonla onaylanıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kırmızı yalnızca silen iştedir. Her onay kırmızı olursa gerçek tehlike ayırt edilmez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert-dialog/undo-first-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert-dialog/undo-first-yap.png" alt="Doğru: Arşivlenen sınıf hemen gidiyor, üstteki haber &quot;Bring it back&quot; sunuyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Arşivlenen sınıf hemen gidiyor, üstteki haber "Bring it back" sunuyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert-dialog/undo-first-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert-dialog/undo-first-yapma.png" alt="Yanlış: Arşivlemeden önce de pencere açılıp soruyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Arşivlemeden önce de pencere açılıp soruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Her işe soran ekranda kişi okumadan basmaya alışır. Soruyu geri alınamayan işe saklayın.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert-dialog/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert-dialog/parcalar.png" alt="AlertDialog bileşeninin numaralı parçaları: 1 Başlık, 2 Açıklama ve ayrıntı, 3 Vazgeç, 4 Onay"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Başlık.** Ne olacağını adıyla sorar. Telefonda ekran okuyucu buradan başlar.
2. **Açıklama ve ayrıntı.** Neyin gideceği ve geri gelip gelmeyeceği. Uzarsa kendi içinde kayar.
3. **Vazgeç.** Zararsız buton. İlk odak buradadır, alt alta inince parmağa en yakın yerde durur.
4. **Onay.** Yapılacak işi söyler. `danger` tonunda kırmızıdır ve ikonu vardır.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Silineceklerin listesi** | `children` olarak verilir: `List` ve birkaç kısa `ListItem`. Satırlar pencerenin açıklamasıdır, cümleyle birlikte okunur. |
| **İş sürerken** | `onConfirm` bir Promise dönerse onay butonu bekler. İkinci basış, vazgeç, Esc ve geri tuşu o sırada çalışmaz. |
| **Hata hâli** | Promise reddedilirse pencere açık kalır, ne olduğu butonların üstünde yazar ve hemen okunur. Onay butonuna yeniden basılabilir. |
| **Dışarı dokunma** | Pencereyi kapatmaz, kapatma butonu da yoktur: iki çıkışı vardır. |
| **Dar pencere** | 600 px altında alta yaslanır. Butonlar sığmazsa alt alta iner, vazgeç en altta kalır. |
| **Uzun metin** | Başlık ve buton yazısı alt satıra iner. Uzun liste kayar; başlık, hata satırı ve butonlar yerinde kalır. |
| **Boş hâl** | Yoktur: başlık, açıklama ve onay yazısı zorunludur. Vazgeçin yazısı verilmezse "Cancel" olur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılınca** | Perde koyulaşır, pencere onu açan butonun yönünden büyür. | `motion.open` `motion.fade` |
| **Kapanınca** | Daha hızlı gider. İçindekiler kapanırken değişmez. | `motion.close` `motion.fade` |
| **İş yapılamayınca** | Hata satırı yerinde belirir. Pencere titremez, kırmızı parlamaz. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="alert-dialog.css" %}
```css
/* Açılınca */
.alert-dialog__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.alert-dialog__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
}

/* Kapanınca */
.alert-dialog[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}

/* İş yapılamayınca */
.alert-dialog {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Açılınca
<Animated.View
  style={[
    { transformOrigin: origin, opacity: open ? 1 : 0, transform: [{ scale: open ? 1 : t.overlay.scale }] },
    transitions([open ? t.motion.open : t.motion.close, 'transform'], [t.motion.fade, 'opacity']),
  ]}
/>

// Kapanınca
<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>

// İş yapılamayınca
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Başlık bir sorudur ve silinenin adını söyler.
- Onay butonu başlıktaki fiili yineler, "Yes" ya da "OK" yazılmaz.
- Sayılan şey listede durur, cümle yalnızca geri gelip gelmeyeceğini söyler.
- Vazgeç butonu kalanı söyleyebilir: "Keep class".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Delete Class 4B?* | *Are you sure?* |
| Yetişkin | *Its reports are deleted too. This cannot be undone.* | *Warning! This is a dangerous action!* |
| Yetişkin | *48 words* | *All your progress* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Delete Class 4B?, alert dialog, Its reports are deleted too. This cannot be undone. Keep class, button.
>
> Delete Deniz’s map?, alert dialog, You cannot get these back. 3 stamps, 48 words, 6 reports. Keep the map, button.
>
> It did not work. Try again.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter</kbd> | Açılır açılmaz basılırsa vazgeçer: ilk odak zararsız butondadır. |
| <kbd>Tab</kbd> | Vazgeç ile onay arasında gezer, pencereden çıkmaz. |
| <kbd>Escape</kbd> | Vazgeçer. Odak pencereyi açan butona döner. |

- Onaydan sonra pencereyi açan buton da silindiyse odak onun durduğu yerde kalır: okuyucu orada yazan sonucu okur, sonraki Tab oradan sürer.
- Onay sürerken okuyucu "Loading" der. İş yapılamazsa hata cümlesi araya girer ve her denemede yeniden okunur.
- Penceredeki listeye verilen `label` okunmaz: tarayıcı adı görünce satırları atlardı.
- Native’de ekran okuyucu başlıktan başlar, sonra cümleyi ve her satırı sırayla okur. Android geri tuşu ve iOS’ta iki parmakla Z çizmek vazgeçer.
- Onayda yetişkinin telefonu kısaca titreyebilir. Ses çıkmaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="AlertDialogExample.tsx" %}
```tsx
import { useState } from 'react';
import { TrashIcon } from '@tofygo/icons';
import { AlertDialog, Button, Stack, Text } from '@tofygo/react';

/** Yerine kendi isteğini koy. Reddedilirse pencere açık kalır ve ne olduğunu yazar. */
const deleteClass = () => new Promise<void>((done) => setTimeout(done, 800));

export default function Example() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);
  if (deleted) return <Text>Class 4B is deleted.</Text>;
  return (
    <Stack gap="sm" align="start">
      <Button variant="secondary" icon={TrashIcon} onPress={() => setOpen(true)}>
        Delete class
      </Button>
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete Class 4B?"
        description="Its reports are deleted too. This cannot be undone."
        confirmLabel="Delete class"
        cancelLabel="Keep class"
        onConfirm={async () => {
          await deleteClass();
          setDeleted(true);
        }}
      />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="AlertDialogExample.tsx" %}
```tsx
import { useState } from 'react';
import { TrashIcon } from '@tofygo/icons';
import { AlertDialog, Button, Stack, Text } from '@tofygo/react-native';

/** Yerine kendi isteğini koy. Reddedilirse pencere açık kalır ve ne olduğunu yazar. */
const deleteClass = () => new Promise<void>((done) => setTimeout(done, 800));

export default function Example() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);
  if (deleted) return <Text>Class 4B is deleted.</Text>;
  return (
    <Stack gap="sm" align="start">
      <Button variant="secondary" icon={TrashIcon} onPress={() => setOpen(true)}>
        Delete class
      </Button>
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete Class 4B?"
        description="Its reports are deleted too. This cannot be undone."
        confirmLabel="Delete class"
        cancelLabel="Keep class"
        onConfirm={async () => {
          await deleteClass();
          setDeleted(true);
        }}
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
| `open` (zorunlu) | `boolean` |  | Açık mı? Verilirse siz yönetirsiniz. |
| `onOpenChange` (zorunlu) | `(open: boolean) => void` |  | Vazgeçilince ya da iş bitince `false` ile çalışır. |
| `title` (zorunlu) | `string` |  | Ne olacağı, adıyla: "Delete class 4A?" |
| `description` (zorunlu) | `string` |  | Neyin gideceği ve geri gelip gelmeyeceği. Pencere açılınca okunur. |
| `confirmLabel` (zorunlu) | `string` |  | Onay butonu ne yapacağını söyler: "Delete class". "Yes" ya da "OK" yazılmaz. |
| `onConfirm` (zorunlu) | `() => void \| Promise<void>` |  | İşi yapar. Promise dönerse bitene kadar buton bekler ve pencere kapanmaz; reddedilirse pencere açık kalır, ne olduğu yazar. |
| `children` | `ReactNode` |  | Ek ayrıntı: silineceklerin listesi. Açıklamayla birlikte okunur, birkaç kısa satırdır. |
| `confirmIcon` | `IconData` |  | Onay butonunun ikonu. `danger` tonunda verilmezse çöp kutusudur. |
| `cancelLabel` | `string` |  | Zararsız butonun yazısı. Verilmezse "Cancel". |
| `failedMessage` | `string` |  | İş yapılamayınca pencerede görünen cümle. Verilmezse hazır metin. |
| `tone` | `'danger' \| 'default'` | `'danger'` | `danger` geri alınamayan iş, `default` geri alınamayan ama zararsız iş: "Send the report". |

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

<summary>AlertDialog okur: 3 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `alert-dialog.gap` | 8 px | `inner.sm` |
| `alert-dialog.width` | 400 px | `ref.size.400` |
| `overlay.gap` | 16 px | `space.sm` |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.fade` `text.danger`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Dialog</strong></td><td>Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere.</td><td><a href="dialog.md">dialog.md</a></td><td></td></tr><tr><td><strong>Toast</strong></td><td>Yapılan işin olduğunu söyleyip kendiliğinden giden kısa haber.</td><td><a href="toast.md">toast.md</a></td><td></td></tr><tr><td><strong>ParentGate</strong></td><td>Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere.</td><td><a href="parent-gate.md">parent-gate.md</a></td><td></td></tr><tr><td><strong>Alert</strong></td><td>Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır.</td><td><a href="alert.md">alert.md</a></td><td></td></tr></tbody></table>
