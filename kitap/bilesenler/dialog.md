---
description: "Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere."
icon: layer-group
tone: dusk
keywords:
  - "Dialog"
  - "pencere açılır pencere onay silme uyarısı"
  - "Açılır katman"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Dialog

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Açılır katman](grup-acilir-katman.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=dialog--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=dialog--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/dialog--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Geri alınamayan bir işten önce yetişkinden karar isteniyorsa.
- Sayfadan ayrılmadan kısa bir form doldurulacaksa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Yalnızca bir şeyin olduğunu söylüyorsan: [Toast](toast.md)
- Uzun bir liste ya da seçim gösterilecekse: [Sheet](sheet.md)
- Çocuk bir ekrandan çıkıyorsa pencere açma, doğrudan çıksın: [IconButton](icon-button.md)
- Ayarlar ya da mağaza çocuk ekranından açılacaksa: [ParentGate](parent-gate.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dialog/say-what-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dialog/say-what-yap.webp" alt="Yap: Başlık ve butonlar işi söylüyor: &quot;Delete Class 4B?&quot;, &quot;Delete class&quot;, &quot;Keep class&quot;."></picture></figure>

{% hint style="success" %}
**Yap.** Başlık ve butonlar işi söylüyor: "Delete Class 4B?", "Delete class", "Keep class".
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dialog/say-what-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dialog/say-what-yapma.webp" alt="Yapma: &quot;Are you sure?&quot; ve altında &quot;Yes&quot;, &quot;No&quot;."></picture></figure>

{% hint style="danger" %}
**Yapma.** "Are you sure?" ve altında "Yes", "No".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çoğu kişi yalnızca butonları okur. "Yes" neye evet dediğini söylemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dialog/two-actions-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dialog/two-actions-yap.webp" alt="Yap: En çok iki buton."></picture></figure>

{% hint style="success" %}
**Yap.** En çok iki buton.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dialog/two-actions-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dialog/two-actions-yapma.webp" alt="Yapma: Yan yana üç dört seçenek."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yan yana üç dört seçenek.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Pencere işi durdurur. Çok seçenek kararı uzatır; seçenek çoksa liste kullan.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dialog/child-leaves-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dialog/child-leaves-yap.webp" alt="Yap: Çocuk çıkınca ekran kapanıyor, yolculuk yerinde duruyor."></picture></figure>

{% hint style="success" %}
**Yap.** Çocuk çıkınca ekran kapanıyor, yolculuk yerinde duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dialog/child-leaves-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dialog/child-leaves-yapma.webp" alt="Yapma: Çocuğa çıkarken &quot;Are you sure?&quot; diye soruluyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Çocuğa çıkarken "Are you sure?" diye soruluyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çıkmak yanlış bir şey değildir. Soru, çocuğa suçluluk hissettirir ve onu ekranda tutmaya çalışır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dialog/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dialog/parcalar.webp" alt="Dialog bileşeninin numaralı parçaları: 1 Başlık, 2 Kapatma, 3 İçerik, 4 Butonlar"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Başlık.** Ne olacağını söyler. Açılınca ekran okuyucu önce bunu okur.
2. **Kapatma.** Her zaman vardır ve çalışır.
3. **İçerik.** Bir iki cümle ya da kısa bir form. Uzarsa kendi içinde kayar.
4. **Butonlar.** En çok iki tanedir. Ana buton sonda durur, uzun içerikte de görünür kalır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Genişlik | Varsayılan |
| --- | --- | --- |
| **sm** | 400 px |  |
| **md** | 560 px | Her ekranda |
| **lg** | 720 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar pencere** | 600 px altında alta yaslanır ve ekranın genişliğini alır. |
| **Dışarı dokunma** | Pencereyi kapatır. Doldurulan bir form kaybolacaksa `closeOnOutsidePress={false}` ver. |
| **Uzun içerik** | İçerik kayar, başlık ve butonlar yerinde kalır. |
| **Ekran klavyesi** | Pencere klavyenin üstüne çıkar, yazılan alan görünür. |
| **Boş hâl** | Başlık zorunludur, açıklama ve butonlar istenirse gelir. Verilmeyenin yeri kalmaz. |
| **Hata hâli** | İş yarıda kalırsa pencere açık kalır. Nedeni içine konan `Alert` söyler, yazılanlar durur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılınca** | Perde koyulaşır, pencere 16 px aşağıdan gelir. | `motion.open` `motion.fade` |
| **Kapanınca** | Daha hızlı gider. Ekrana dokunmak hareketi bitirir. | `motion.close` `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="dialog.css" %}
```css
/* Açılınca */
.dialog__panel {
  animation:
    tg-rise var(--tg-motion-open) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Kapanınca */
.dialog[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, rise, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Açılınca
<Animated.View style={animate([rise(t.offset.enter), t.motion.open], [fade, t.motion.fade])} />

// Kapanınca
<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Başlık, olacak işi ve adını söyler.
- Buton, başlıktaki fiili yineler.
- Açıklama en çok iki cümledir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Delete Class 4B?* | *Are you sure you want to continue?* |
| Çocuk | *Your new stamp is here.* | *Are you sure you want to leave?* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Delete Class 4B?, dialog, Its reports are deleted too.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter</kbd> | Pencereyi açan butondayken açar. Odak pencereye, silme penceresinde zararsız butona geçer. |
| <kbd>Tab</kbd> | Yalnızca pencerenin içinde gezer. |
| <kbd>Escape</kbd> | Pencereyi kapatır. Web’de odak onu açan butona döner. |

- Klavyeyle açılınca odak halkası pencerenin çevresinde görünür.
- Native’de ekran okuyucu önce başlığa gelir.
- Pencere açıkken sayfanın kalanı okunmaz ve kaymaz.
- Android geri tuşu ve iOS’ta iki parmakla Z çizmek pencereyi kapatır.
- Kapanınca telefonda okuyucunun odağını sistem döndürür. Bileşen de açan butonu gösterir; gerçek cihazda elle denenir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="DialogExample.tsx" %}
```tsx
import { useState } from 'react';
import { TrashIcon } from '@tofygo/icons';
import { Button, Dialog, Stack, Text } from '@tofygo/react';

export default function Example() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);
  if (deleted) return <Text>Class 4B is deleted.</Text>;
  return (
    <Stack gap="sm" align="start">
      <Button variant="secondary" icon={TrashIcon} onPress={() => setOpen(true)}>
        Delete class
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        size="sm"
        title="Delete Class 4B?"
        description="Its reports are deleted too. This cannot be undone."
        actions={
          <>
            <Button variant="secondary" size="md" onPress={() => setOpen(false)}>
              Keep class
            </Button>
            <Button variant="critical" size="md" icon={TrashIcon} onPress={() => setDeleted(true)}>
              Delete class
            </Button>
          </>
        }
      />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="DialogExample.tsx" %}
```tsx
import { useState } from 'react';
import { TrashIcon } from '@tofygo/icons';
import { Button, Dialog, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);
  if (deleted) return <Text>Class 4B is deleted.</Text>;
  return (
    <Stack gap="sm" align="start">
      <Button variant="secondary" icon={TrashIcon} onPress={() => setOpen(true)}>
        Delete class
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        size="sm"
        title="Delete Class 4B?"
        description="Its reports are deleted too. This cannot be undone."
        actions={
          <>
            <Button variant="secondary" size="md" onPress={() => setOpen(false)}>
              Keep class
            </Button>
            <Button variant="critical" size="md" icon={TrashIcon} onPress={() => setDeleted(true)}>
              Delete class
            </Button>
          </>
        }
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
| `onOpenChange` (zorunlu) | `(open: boolean) => void` |  | Açılınca `true`, kapanınca `false` ile çalışır. |
| `title` (zorunlu) | `string` |  | Pencerenin adı. Açılınca okunur. |
| `description` | `string` |  | Başlığın altındaki cümle. Ekran okuyucu pencere açılınca okur. |
| `children` | `ReactNode` |  | Pencerenin içeriği: alanlar ya da kısa metin. |
| `actions` | `ReactNode` |  | Alttaki butonlar. Ana buton sonda durur. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Genişlik: 400, 560 ya da 720 px. Dar kapta ekranın altına yaslanır. |
| `closeOnOutsidePress` | `boolean` |  | `false` ise dışarı dokununca kapanmaz. Kapatma butonu ve Esc her zaman çalışır. |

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

<summary>Dialog okur: 3 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `dialog.width.sm` | 400 px |  |
| `dialog.width.md` | 560 px |  |
| `dialog.width.lg` | 720 px |  |

</details>

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Sheet</strong></td><td>Ekranın altından gelen, parmakla aşağı çekilerek kapanan panel.</td><td><a href="sheet.md">sheet.md</a></td><td></td></tr><tr><td><strong>Popover</strong></td><td>Bir butonun yanında açılan, ekranı kapatmayan küçük bilgi paneli.</td><td><a href="popover.md">popover.md</a></td><td></td></tr><tr><td><strong>Toast</strong></td><td>Yapılan işin olduğunu söyleyip kendiliğinden giden kısa haber.</td><td><a href="toast.md">toast.md</a></td><td></td></tr><tr><td><strong>ParentGate</strong></td><td>Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere.</td><td><a href="parent-gate.md">parent-gate.md</a></td><td></td></tr></tbody></table>
