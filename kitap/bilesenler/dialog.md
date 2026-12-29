---
description: "Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere."
icon: layer-group
tone: welcome
keywords:
  - "Dialog"
  - "pencere açılır pencere onay silme uyarısı"
  - "modal popup confirm alert delete"
  - "Açılır katman"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Dialog

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Açılır katman](grup-acilir-katman.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 4 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/dialog--belge) |

## Ne zaman kullanılır

- Sayfadan ayrılmadan kısa bir form doldurulacaksa: sınıfın adını değiştirmek.
- Yetişkine kısa bir bilgi gösterilecek ve tek işle kapanacaksa: sınıfın kodu.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=dialog--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=dialog--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Geri alınamayan bir iş onaylanacaksa: [AlertDialog](alert-dialog.md)
- Yalnızca bir şeyin olduğunu söylüyorsanız: [Toast](toast.md)
- Uzun bir liste ya da seçim gösterilecekse: [Sheet](sheet.md)
- Çocuk bir ekrandan çıkıyorsa pencere açmayın, doğrudan çıksın: [IconButton](icon-button.md)
- Ayarlar ya da mağaza çocuk ekranından açılacaksa: [ParentGate](parent-gate.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dialog/say-what-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dialog/say-what-yap.png" alt="Doğru: Başlık ve buton işi söylüyor: &quot;New name for Class 4B&quot;, &quot;Save name&quot;."></picture></figure>

{% hint style="success" %}
**Doğru.** Başlık ve buton işi söylüyor: "New name for Class 4B", "Save name".
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dialog/say-what-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dialog/say-what-yapma.png" alt="Yanlış: &quot;Edit&quot; ve altında &quot;OK&quot;."></picture></figure>

{% hint style="danger" %}
**Yanlış.** "Edit" ve altında "OK".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çoğu kişi yalnızca butonu okur. "OK" neyin değişeceğini söylemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dialog/two-actions-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dialog/two-actions-yap.png" alt="Doğru: En çok iki buton."></picture></figure>

{% hint style="success" %}
**Doğru.** En çok iki buton.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dialog/two-actions-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dialog/two-actions-yapma.png" alt="Yanlış: Yan yana üç dört seçenek."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yan yana üç dört seçenek.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Pencere işi durdurur. Çok seçenek kararı uzatır; seçenek çoksa liste kullanın.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dialog/child-leaves-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dialog/child-leaves-yap.png" alt="Doğru: Çocuk çıkınca ekran kapanıyor, yolculuk yerinde duruyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Çocuk çıkınca ekran kapanıyor, yolculuk yerinde duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dialog/child-leaves-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dialog/child-leaves-yapma.png" alt="Yanlış: Çocuğa çıkarken &quot;Are you sure?&quot; diye soruluyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Çocuğa çıkarken "Are you sure?" diye soruluyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çıkmak yanlış bir şey değildir. Soru, çocuğa suçluluk hissettirir ve onu ekranda tutmaya çalışır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/dialog/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/dialog/parcalar.png" alt="Dialog bileşeninin numaralı parçaları: 1 Başlık, 2 Kapatma, 3 İçerik, 4 Butonlar"></picture></figure>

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
| **Dışarı dokunma** | Pencereyi kapatır. Doldurulan bir form kaybolacaksa `closeOnOutsidePress={false}` verin. |
| **Uzun içerik** | İçerik kayar, başlık ve butonlar yerinde kalır. |
| **Kapanırken** | Son göründüğü hâliyle gider. Seçim aynı anda temizlense de başlık ve içerik gözün önünde değişmez. |
| **Ekran klavyesi** | Pencere klavyenin üstüne çıkar, yazılan alan görünür. |
| **Boş hâl** | Başlık zorunludur, açıklama ve butonlar istenirse gelir. Verilmeyenin yeri kalmaz. |
| **Hata hâli** | İş yarıda kalırsa pencere açık kalır. Nedeni içine konan `Alert` söyler, yazılanlar durur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılınca** | Perde koyulaşır, pencere onu açan butonun yönünden büyür. | `motion.open` `motion.fade` |
| **Kapanınca** | Geldiği yöne daha hızlı küçülür. Açılırken kapatılırsa başa sarmaz, bulunduğu yerden döner. | `motion.close` `motion.fade` |
| **Açılırken içine basılınca** | Hareket biter, pencere yerine oturur ve basış işini görür. |  |

{% tabs %}

{% tab title="React" %}

{% code title="dialog.css" %}
```css
/* Açılınca */
.dialog__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.dialog__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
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
import { transitions, useTokens } from '@tofygo/react-native';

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
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Başlık, olacak işi ve neyin değişeceğini söyler.
- Buton yaptığı işin adını taşır: "Save name".
- Açıklama en çok iki cümledir.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *New name for Class 4B* | *Edit* |
| Çocuk | *Your new stamp is here.* | *Are you sure you want to leave?* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> New name for Class 4B, dialog, Children see the new name.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter</kbd> | Pencereyi açan butondayken açar. Odak pencereye geçer. |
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
import { Button, Dialog, Stack, TextField } from '@tofygo/react';

export default function Example() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Class 4B');
  const [draft, setDraft] = useState(name);
  const start = () => {
    setDraft(name);
    setOpen(true);
  };
  const save = () => {
    setName(draft.trim());
    setOpen(false);
  };
  return (
    <Stack gap="sm" align="start">
      <Button variant="secondary" onPress={start}>
        Rename class
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title={`New name for ${name}`}
        description="Children see the new name."
        actions={
          <>
            <Button variant="secondary" size="md" onPress={() => setOpen(false)}>
              Cancel
            </Button>
            <Button size="md" disabled={!draft.trim()} onPress={save}>
              Save name
            </Button>
          </>
        }
      >
        <TextField label="Class name" value={draft} onChange={setDraft} />
      </Dialog>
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
import { Button, Dialog, Stack, TextField } from '@tofygo/react-native';

export default function Example() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Class 4B');
  const [draft, setDraft] = useState(name);
  const start = () => {
    setDraft(name);
    setOpen(true);
  };
  const save = () => {
    setName(draft.trim());
    setOpen(false);
  };
  return (
    <Stack gap="sm" align="start">
      <Button variant="secondary" onPress={start}>
        Rename class
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title={`New name for ${name}`}
        description="Children see the new name."
        actions={
          <>
            <Button variant="secondary" size="md" onPress={() => setOpen(false)}>
              Cancel
            </Button>
            <Button size="md" disabled={!draft.trim()} onPress={save}>
              Save name
            </Button>
          </>
        }
      >
        <TextField label="Class name" value={draft} onChange={setDraft} />
      </Dialog>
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
| `dialog.width.sm` | 400 px | `ref.size.400` |
| `dialog.width.md` | 560 px | `ref.size.560` |
| `dialog.width.lg` | 720 px | `ref.size.720` |

</details>

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>AlertDialog</strong></td><td>Geri alınamayan işten önce yetişkine bir kez soran, yalnızca iki çıkışı olan pencere.</td><td><a href="alert-dialog.md">alert-dialog.md</a></td><td></td></tr><tr><td><strong>Sheet</strong></td><td>Ekranın altından gelen, parmakla aşağı çekilerek kapanan panel.</td><td><a href="sheet.md">sheet.md</a></td><td></td></tr><tr><td><strong>Popover</strong></td><td>Bir butonun yanında açılan, ekranı kapatmayan küçük bilgi paneli.</td><td><a href="popover.md">popover.md</a></td><td></td></tr><tr><td><strong>ParentGate</strong></td><td>Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere.</td><td><a href="parent-gate.md">parent-gate.md</a></td><td></td></tr></tbody></table>
