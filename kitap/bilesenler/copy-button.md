---
description: "Kısa bir yazıyı panoya alan buton: sınıf kodu, davet bağlantısı."
icon: hand-pointer
tone: accent
keywords:
  - "CopyButton"
  - "kopyala panoya kopyalama"
  - "Eylem"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# CopyButton

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Eylem](grup-eylem.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=copy-button--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=copy-button--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 9 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/copy-button--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Yetişkin bir kodu ya da bağlantıyı başka bir yere yapıştıracaksa.
- Yazı elle yazılamayacak kadar uzun ya da karışıksa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Bağlantı başka bir telefonda açılacaksa: [QRCode](qrcode.md)
- Bağlantı buradan bir kişiye gönderilecekse: [Button](button.md)
- Yazı değiştirilebiliyorsa: [TextField](text-field.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/copy-button/says-what-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/copy-button/says-what-yap.png" alt="Yap: Yazı neyi kopyaladığını söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Yazı neyi kopyaladığını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/copy-button/says-what-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/copy-button/says-what-yapma.png" alt="Yapma: İki butonda da yalnızca &quot;Copy&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** İki butonda da yalnızca "Copy" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Hangisi kodu, hangisi bağlantıyı alıyor belli değil. Ekran okuyucu da ikisine aynı adı söyler.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/copy-button/icon-by-value-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/copy-button/icon-by-value-yap.png" alt="Yap: İkon, kopyaladığı kodun yanında."></picture></figure>

{% hint style="success" %}
**Yap.** İkon, kopyaladığı kodun yanında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/copy-button/icon-by-value-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/copy-button/icon-by-value-yapma.png" alt="Yapma: İkon tek başına."></picture></figure>

{% hint style="danger" %}
**Yapma.** İkon tek başına.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İkon neyi kopyaladığını söylemez. Kod hemen yanında yazınca anlaşılır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/copy-button/no-toast-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/copy-button/no-toast-yap.png" alt="Yap: Sonucu butonun kendisi söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Sonucu butonun kendisi söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/copy-button/no-toast-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/copy-button/no-toast-yapma.png" alt="Yapma: Aynı sonucu bir de Toast söylüyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Aynı sonucu bir de Toast söylüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Göz zaten butonda. Ekran okuyucu da aynı sözü iki kez okur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/copy-button/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/copy-button/parcalar.png" alt="CopyButton bileşeninin numaralı parçaları: 1 Buton, 2 Yazı, 3 Cümle, 4 Metin"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Buton.** Ölçüsü ve görünüşü aynı boydaki Button ile aynıdır.
2. **Yazı.** Neyin kopyalandığı. Kopyalanınca yerini 1,5 saniye "Copied" alır.
3. **Cümle.** Yalnızca kopyalanamayınca gelir. Uyarı ikonuyla ve kırmızı yazar: ne olduğunu ve ne yapılacağını söyler.
4. **Metin.** Kopyalanamayan yazı. Bir dokunuş hepsini seçer.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | İkon | Varsayılan |
| --- | --- | --- | --- | --- | --- | --- |
| **xs** | 32 px | 12 px | 12 px | 15 px kalın | 24 px |  |
| **sm** | 40 px | 14 px | 16 px | 16 px kalın | 24 px |  |
| **md** | 48 px | 16 px | 20 px | 18 px kalın | 24 px | Yetişkin |
| **lg** | 56 px | 20 px | 28 px | 20 px kalın | 24 px |  |
| **xl** | 64 px | 24 px | 32 px | 20 px kalın | 24 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Kopyalanınca** | İkon onay işaretine, yazı "Copied" sözüne döner. 1,5 saniye sonra eski hâline gelir. Toast gerekmez. |
| **Genişlik** | İki sözün uzun olanına göre baştan ayrılır. Söz değişince buton da komşuları da kaymaz. |
| **Dar kap** | Genişliği yazısı kadardır ve kabını aşmaz. Yazısız butonda cümle ikonun yanına sığmazsa altına iner, yandaki kod bölünmez. |
| **Uzun metin** | Yazı ikinci satıra iner, kesilmez. Kopyalanamayan uzun bağlantı kutusunda satırlara bölünür. |
| **Boş hâl** | Yoktur. Kod daha gelmediyse butonu `disabled` yap. |
| **Hata hâli** | Pano kapalıysa cümle ve metin altta durur, yeniden basılana kadar kalkmaz. Metin web'de seçili gelir, telefonda uzun basınca seçilir. `iconOnly` verilmişse metin zaten yanındadır: yalnızca cümle, ikonun yanına gelir. |
| **Pano** | Web'de tarayıcının panosu kullanılır. Telefonda `expo-clipboard` kurulur ve `AppProvider clipboard={Clipboard.setStringAsync}` ile verilir. |
| **Kitle** | Yalnızca yetişkin ekranında durur. Çocuk ekranında geliştiriciyi uyarır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Basınca** | 2 px iner ve bir ton koyulaşır, bırakınca döner. | `motion.press-in` `motion.press-out` `motion.trace` |
| **Kopyalanınca** | Yazı silinir, "Copied" belirir, onay işareti yerine oturur. | `motion.fade` `motion.check` |
| **1,5 saniye sonra** | Aynı yoldan ilk yazıya döner. | `motion.fade` |
| **Kopyalanamayınca** | Cümle ve metin yukarıdan yerine iner. | `motion.place` `motion.fade` |
| **Yeniden basınca** | Cümle ve metin geldiği yere döner. | `motion.close` |

{% tabs %}

{% tab title="React" %}

{% code title="copy-button.css" %}
```css
/* Basınca */
.copy-button {
  transition: transform var(--tg-motion-press-out);
}

.copy-button:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.copy-button__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.copy-button:active .copy-button__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

/* Kopyalanınca */
.copy-button__mark {
  animation:
    tg-settle var(--tg-motion-check) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* 1,5 saniye sonra */
.copy-button {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Kopyalanamayınca */
.copy-button__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Yeniden basınca */
.copy-button[data-closing] {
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
import { animate, fade, settleFrom, transition, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Basınca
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

// Kopyalanınca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check], [fade, t.motion.fade])} />

// 1,5 saniye sonra
<Animated.View style={animate([fade, t.motion.fade])} />

// Kopyalanamayınca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

// Yeniden basınca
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

- "Copy" ile başlar, ne kopyalandığıyla biter: "Copy class code".
- "Click" ve "tap" yazılmaz, buton zaten basılır.
- Sonunda nokta olmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Copy class code* | *Copy* |
| Yetişkin | *Copy invite link* | *Click here to copy the link* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Copy class code, button
>
> Copied
>
> It did not copy. Select the text and copy it.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Butona gelir. Kapalı butona da gelir. |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | Kopyalar. |

- "Copied" görünürken butonun adı değişmez, sonuç ayrıca duyurulur. Adıyla aranan buton hep bulunur.
- Yazısız hâlinde ad `label` değerinden gelir.
- Sonuç renkle değil ikon ve kelimeyle anlatılır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="CopyButtonExample.tsx" %}
```tsx
import { CopyButton, Stack, Text } from '@tofygo/react';

export default function Example() {
  const code = 'RIVER 27';

  return (
    <Stack gap="md">
      <Stack gap="xs">
        <Text tone="soft">Class code</Text>
        <Stack direction="horizontal" gap="xs" align="center">
          <Text size="question">{code}</Text>
          <CopyButton iconOnly value={code} label="Copy class code" />
        </Stack>
      </Stack>
      <CopyButton value="https://example.com/join/4A" label="Copy invite link" />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="CopyButtonExample.tsx" %}
```tsx
import { CopyButton, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const code = 'RIVER 27';

  return (
    <Stack gap="md">
      <Stack gap="xs">
        <Text tone="soft">Class code</Text>
        <Stack direction="horizontal" gap="xs" align="center">
          <Text size="question">{code}</Text>
          <CopyButton iconOnly value={code} label="Copy class code" />
        </Stack>
      </Stack>
      <CopyButton value="https://example.com/join/4A" label="Copy invite link" />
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
| `value` (zorunlu) | `string` |  | Panoya yazılan metin. |
| `label` (zorunlu) | `string` |  | Neyin kopyalandığı: "Copy class code". Yazısız hâlinde ekran okuyucu söyler. |
| `iconOnly` | `boolean` |  | Yazı görünmesin, yalnızca ikon kalsın. Kopyalanan şey hemen yanında yazıyorsa. |
| `variant` | `'secondary' \| 'quiet'` | `iconOnly ? 'quiet' : 'secondary'` | `secondary` çerçeveli durur. `quiet` kopyalanan şeyin satırında, zeminsiz. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Yükseklik: 32, 40, 48, 56, 64 px. |
| `onCopied` | `() => void` |  | Metin panoya geçince çalışır. Panoya yazılamazsa çalışmaz. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |
| `shape` | `'rounded' \| 'pill'` | `markanın seçtiği biçim` | Köşe biçimi. `pill` iki ucu tam yuvarlak olan haptır. Bir ekranda tek biçim kullanılır, grubun içinde hep grubunki geçerlidir. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLButtonElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>CopyButton okur: 9 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `copy-button.message` | 120 px | `ref.size.120` |
| `copy-button.selection.fill` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `copy-button.selection.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `copy-button.value.fill` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `copy-button.value.padding` | 8 px | `inner.sm` |
| `copy-button.value.radius` | 8 px | `radius.mark` |
| `copy-button.value.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `copy-button.value.type` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `field.gap` | 8 px | `space.xs` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.fade` `opacity.hidden` `type.helper`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="button.md">button.md</a></td><td></td></tr><tr><td><strong>IconButton</strong></td><td>Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.</td><td><a href="icon-button.md">icon-button.md</a></td><td></td></tr><tr><td><strong>QRCode</strong></td><td>Telefonun kamerasıyla okunan kare kod: sınıfa katılmak ya da uygulamayı indirmek için.</td><td><a href="qrcode.md">qrcode.md</a></td><td></td></tr><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr><tr><td><strong>Toast</strong></td><td>Yapılan işin olduğunu söyleyip kendiliğinden giden kısa haber.</td><td><a href="toast.md">toast.md</a></td><td></td></tr></tbody></table>
