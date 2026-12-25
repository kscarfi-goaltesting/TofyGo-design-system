---
description: "Bir özelliği açar ya da kapatır ve hemen uygular."
icon: pen-to-square
tone: calm
keywords:
  - "Switch"
  - "anahtar aç kapat"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Switch

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=switch--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=switch--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/switch--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Ayar dokunulduğu anda uygulanıyorsa: ses, müzik, hatırlatma.
- İki hâl "açık" ve "kapalı" diye söylenebiliyorsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Seçim ancak kaydedince uygulanıyorsa: [Checkbox](checkbox.md)
- İki hâlin adı "açık" ve "kapalı" değilse: [SegmentedControl](segmented-control.md)
- Bir şey silinecek ya da satın alınacaksa: [Button](button.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/switch/name-the-thing-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/switch/name-the-thing-yap.png" alt="Yap: Ad, açılan şeyi söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Ad, açılan şeyi söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/switch/name-the-thing-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/switch/name-the-thing-yapma.png" alt="Yapma: Ad bir emir."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ad bir emir.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** "Turn on sound" yazan bir anahtar açıkken ne demek? Kişi sesin açık olup olmadığını anlayamaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/switch/works-now-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/switch/works-now-yap.png" alt="Yap: Anahtar dokununca uygulanıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Anahtar dokununca uygulanıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/switch/works-now-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/switch/works-now-yapma.png" alt="Yapma: Anahtarın altında &quot;Save&quot; butonu var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Anahtarın altında "Save" butonu var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Anahtar gerçek hayatta ışığı hemen yakar. Kaydet butonu bu beklentiyi bozar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/switch/no-pressure-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/switch/no-pressure-yap.png" alt="Yap: Hatırlatma kapalı geliyor, ebeveyn açıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Hatırlatma kapalı geliyor, ebeveyn açıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/switch/no-pressure-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/switch/no-pressure-yapma.png" alt="Yapma: Hatırlatma çocuğa açtırılıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Hatırlatma çocuğa açtırılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Bildirim izni çocuğun kararı değildir. Marka çocuğa geri dönmesi için baskı yapmaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/switch/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/switch/parcalar.png" alt="Switch bileşeninin numaralı parçaları: 1 Ad, 2 Açıklama, 3 Anahtar, 4 Topuz"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Ad.** Açılan şeyin adı. Açıkken de kapalıyken de aynıdır.
2. **Açıklama.** İsteğe bağlı. Açınca ne olacağını söyler.
3. **Anahtar.** Kapalıyken yalnızca kenarı var, açıkken dolar.
4. **Topuz.** Açılınca sağa geçer ve içine onay gelir.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Satır yüksekliği | Genişlik | Yükseklik | Topuz | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- | --- |
| **sm** | 48 px | 40 px | 24 px | 16 px | 16 px |  |
| **md** | 48 px | 48 px | 28 px | 20 px | 18 px | Her ekranda |
| **lg** | 56 px | 56 px | 32 px | 24 px | 18 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dokunma** | Satırın tamamı basılır. Anahtar sonda, ad başta durur. |
| **Uzun ad** | Alt satıra iner, anahtar ilk satırın hizasında kalır. |
| **Hata hâli** | İş yarıda kalırsa uygulama değeri geri alır ve nedenini `Toast` ile söyler. |
| **Boy** | Verilmezse `md`. Anahtar 40, 48 ya da 56 px geniştir. |
| **Dar kap** | Ad kalan yere sarılır. Anahtar sonda kalır ve ezilmez. |
| **Boş hâl** | Yoktur: anahtar ya açıktır ya kapalı. Kararsız bir soru için `RadioGroup` kullanılır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılıp kapanınca** | Topuz öbür uca kayar ve oturur. Zemin dolar, onay belirir. | `motion.toggle` `motion.state` `motion.check` |
| **Basınca** | Satır 2 px iner. | `motion.press-in` `motion.press-out` |

{% tabs %}

{% tab title="React" %}

{% code title="switch.css" %}
```css
/* Açılıp kapanınca */
.switch__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.switch[data-selected] .switch__fill {
  opacity: 1;
}

.switch__knob {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-toggle);
}

.switch__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
}

/* Basınca */
.switch {
  transition: transform var(--tg-motion-press-out);
}

.switch:active {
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
import { animate, settleFrom, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Açılıp kapanınca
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

<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check])} />

// Basınca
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

- Ad bir isimdir: "Sound", "Weekly report".
- Açıklama açık hâlini anlatır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Sound* | *Turn on sound* |
| Yetişkin | *Weekly report* | *Enable email notifications* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Sound, switch, on
>
> Reminders, switch, off. One message a day, at 17:30.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Anahtara gelir. Halka bütün satırı çevreler. |
| <kbd>Boşluk</kbd> | Açar ya da kapatır. |

- Renk görmeyen biri de topuzun yerinden ve içindeki onaydan anlar.
- Açılma ve kapanma sesi farklıdır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SwitchExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, Divider, Stack, Switch } from '@tofygo/react';

export default function Example() {
  const [sound, setSound] = useState(true);
  const [music, setMusic] = useState(false);
  return (
    <Card>
      <Stack gap="xs" align="stretch">
        <Switch label="Sound" description="Tofy talks out loud." checked={sound} onChange={setSound} />
        <Divider />
        <Switch label="Music" checked={music} onChange={setMusic} />
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SwitchExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, Divider, Stack, Switch } from '@tofygo/react-native';

export default function Example() {
  const [sound, setSound] = useState(true);
  const [music, setMusic] = useState(false);
  return (
    <Card>
      <Stack gap="xs" align="stretch">
        <Switch label="Sound" description="Tofy talks out loud." checked={sound} onChange={setSound} />
        <Divider />
        <Switch label="Music" checked={music} onChange={setMusic} />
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
| `label` (zorunlu) | `string` |  | Açılan şeyin adı: "Sound". "Turn on" yazılmaz. |
| `description` | `string` |  | Ayarın ne yaptığını anlatan cümle. |
| `checked` | `boolean` |  | Açık mı? Verilirse siz yönetirsiniz. |
| `defaultChecked` | `boolean` | `false` | İlk hâli açık olsun mu? |
| `onChange` | `(checked: boolean) => void` |  | Açılınca `true`, kapanınca `false` ile çalışır. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |
| `value` | `string` |  | Form gönderilince giden değer. Verilmezse tarayıcı "on" gönderir. Yalnızca React. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLInputElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Switch okur: 22 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `switch.border.default` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `switch.border.disabled` | açık `#d7cbf7`, koyu `#5b4386` | `border.disabled` |
| `switch.border.hover` | açık `#7345c4`, koyu `#b596e9` | `border.control-hover` |
| `switch.height.sm` | 24 px | `ref.size.24` |
| `switch.height.md` | 28 px | `ref.size.28` |
| `switch.height.lg` | 32 px | `ref.size.32` |
| `switch.knob.sm` | 16 px | `ref.size.16` |
| `switch.knob.md` | 20 px | `ref.size.20` |
| `switch.knob.lg` | 24 px | `ref.size.24` |
| `switch.knob-fill.disabled` | açık `#5f5180`, koyu `#b596e9` | `text.disabled` |
| `switch.knob-fill.off` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `switch.knob-fill.on` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `switch.mark` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `switch.mark-scale.sm` | 0.5 |  |
| `switch.mark-scale.md` | 0.58 |  |
| `switch.mark-scale.lg` | 0.66 |  |
| `switch.track.disabled` | açık `#efe8fb`, koyu `#3a2462` | `fill.disabled` |
| `switch.track.off` | açık `#ffffff`, koyu `#3a2462` | `surface.raised` |
| `switch.track.on` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `switch.width.sm` | 40 px | `ref.size.40` |
| `switch.width.md` | 48 px | `ref.size.48` |
| `switch.width.lg` | 56 px | `ref.size.56` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.state` `motion.toggle` `radius.full`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Checkbox</strong></td><td>Tek bir evet ya da hayır sorar: kutu işaretliyse evet, boşsa hayır.</td><td><a href="checkbox.md">checkbox.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="segmented-control.md">segmented-control.md</a></td><td></td></tr><tr><td><strong>ThemeSwitch</strong></td><td>Açık, koyu ya da cihazın ayarı; yetişkinin ayarlar ekranında durur.</td><td><a href="theme-switch.md">theme-switch.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr></tbody></table>
