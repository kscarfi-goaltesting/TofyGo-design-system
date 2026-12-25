---
description: "Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir."
icon: hand-pointer
tone: accent
keywords:
  - "Button"
  - "düğme buton ana buton gönder kaydet"
  - "Eylem"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Button

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Eylem](grup-eylem.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=button--primary&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=button--primary&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 11 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/button--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Ekrandaki ana işi başlatmak için.
- Ana işin yanında ikinci bir yol sunmak için.
- Bir formu göndermek için.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Yalnızca başka bir sayfaya götürüyorsa: [Link](link.md)
- Yazıya yer yoksa ve ikon tek başına anlaşılıyorsa: [IconButton](icon-button.md)
- Sorunun cevabıysa: [AnswerOption](answer-option.md)
- Birkaç seçenekten biri seçiliyorsa: [SegmentedControl](segmented-control.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button/one-primary-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button/one-primary-yap.png" alt="Yap: Ekranda tek ana buton var."></picture></figure>

{% hint style="success" %}
**Yap.** Ekranda tek ana buton var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button/one-primary-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button/one-primary-yapma.png" alt="Yapma: İki ana buton yan yana duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** İki ana buton yan yana duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk nereye basacağını iki saniyede görmeli. İki dolu mor buton onu seçim yapmaya zorlar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button/verb-first-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button/verb-first-yap.png" alt="Yap: Yazı ne olacağını söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Yazı ne olacağını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button/verb-first-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button/verb-first-yapma.png" alt="Yapma: Yazı yalnızca onay veriyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yazı yalnızca onay veriyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** "Yes" ya da "OK" tek başına okununca anlamsızdır. Ekran okuyucu butonu çevresinden ayrı okur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button/keep-enabled-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button/keep-enabled-yap.png" alt="Yap: Buton açık, eksik olan alanın altında yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Buton açık, eksik olan alanın altında yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button/keep-enabled-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button/keep-enabled-yapma.png" alt="Yapma: Buton kapalı, nedeni yazmıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Buton kapalı, nedeni yazmıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kapalı buton neyin beklendiğini söylemez. Çocuk ekranın bozulduğunu sanır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button/accent-on-dark-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button/accent-on-dark-yap.png" alt="Yap: Sarı buton koyu yüzeyde."></picture></figure>

{% hint style="success" %}
**Yap.** Sarı buton koyu yüzeyde.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button/accent-on-dark-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button/accent-on-dark-yapma.png" alt="Yapma: Sarı buton açık yüzeyde."></picture></figure>

{% hint style="danger" %}
**Yapma.** Sarı buton açık yüzeyde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Street Light gece ışığıdır. Açık zeminde hem kaybolur hem ana butonla yarışır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/button/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/button/parcalar.png" alt="Button bileşeninin numaralı parçaları: 1 Zemin, 2 İkon, 3 Yazı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Zemin.** Rengi önemi anlatır. Köşesi yüksekliğin üçte biri kadardır.
2. **İkon.** İsteğe bağlı. Yazıyı destekler, yerine geçmez.
3. **Yazı.** Fiille başlar. En fazla üç kelime.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **xs** | 32 px | 12 px | 12 px | 15 px kalın |  |
| **sm** | 40 px | 14 px | 16 px | 16 px kalın |  |
| **md** | 48 px | 16 px | 20 px | 18 px kalın | Yetişkin |
| **lg** | 56 px | 20 px | 28 px | 20 px kalın | Çocuk |
| **xl** | 64 px | 24 px | 32 px | 20 px kalın |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Genişliği yazısı kadardır ve kabını aşmaz. `fullWidth` verilirse kabı doldurur. |
| **Uzun metin** | Yazı ikinci satıra iner, kesilmez. Buton yüksekliği birlikte uzar. Yan yana iki butonun dizisine `wrap` verin: büyük yazıda alt alta geçerler. |
| **İş sürerken** | Yazının yerine dört parmak gelir. Butonun eni ve boyu değişmez, ikinci dokunuş sayılmaz, odak kaybolmaz. |
| **Kapalıyken** | Yazı okunur kalır. Klavyeyle gelinir ama basılmaz. |
| **Boy** | Verilmezse kitle belirler: çocukta 56 px, yetişkinde 48 px. Dokunma alanı her boyda en az 48 px. `xs` ve `danger` çocuk ekranında geliştiriciyi uyarır. |
| **Boş hâl** | Yoktur: yazısız buton olmaz. Yalnızca ikon görünecekse `IconButton` kullanılır. |
| **Hata hâli** | Buton hatayı göstermez, iş yarıda kalınca yeniden basılır hâle döner. Nedenini `Alert` ya da `Toast` söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Basınca** | 2 px iner, zemin bir ton koyulaşır. | `motion.press-in` `offset.press` |
| **Bırakınca** | Yerine döner. Koyu ton biraz geç silinir, iz bırakır. | `motion.press-out` `motion.trace` |
| **İş başlayınca** | Yazı yerini dört parmağa bırakır, parmaklar sırayla dolar. | `motion.fade` `motion.loading` |

{% tabs %}

{% tab title="React" %}

{% code title="button.css" %}
```css
/* Basınca */
.button:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.button:active .button__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

/* Bırakınca */
.button {
  transition: transform var(--tg-motion-press-out);
}

.button__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

/* İş başlayınca */
.button__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% code title="Bileşenle" %}
```tsx
<Spinner label="Loading" />
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { Spinner, animate, fade, transition, useTokens } from '@tofygo/react-native';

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

// Bırakınca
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

// İş başlayınca
<Spinner label="Loading" />

<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Fiille başlar, en fazla üç kelime.
- Ne olacağını söyler: "Continue", "Pick a city".
- Sonunda nokta ya da ünlem olmaz.
- Çocuğu acele ettirmez, suçlamaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Listen again* | *Try harder!* |
| Çocuk | *Pick a city* | *OK* |
| Yetişkin | *Save changes* | *Submit* |
| Yetişkin | *Delete account* | *Yes, I am sure* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Continue, button
>
> Continue, button, dimmed
>
> Saving…, button, busy

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Butona gelir. Kapalı butona da gelir, nedeni okunabilsin diye. |
| <kbd>Enter</kbd> <kbd>Boşluk</kbd> | Basar. Dokunuşla aynı hareket ve aynı ses. |

- Sadece `icon` ile çizilen buton yoktur, onun için IconButton kullanılır.
- Görünen yazı yetmiyorsa `accessibilityLabel` ver. Görünen yazı bu adın içinde geçmeli.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ButtonExample.tsx" %}
```tsx
import { useState } from 'react';
import { ArrowRightIcon, ListenIcon } from '@tofygo/icons';
import { Button, Stack, Text } from '@tofygo/react';

export default function Example() {
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    await new Promise<void>((resolve) => setTimeout(resolve, 2000));
    setSaving(false);
  }

  return (
    <Stack gap="sm">
      <Text>Listen first, then go on.</Text>
      <Button variant="secondary" icon={ListenIcon} fullWidth>
        Listen again
      </Button>
      <Button icon={ArrowRightIcon} iconPosition="end" loading={saving} loadingLabel="Saving…" onPress={save} fullWidth>
        Continue
      </Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ButtonExample.tsx" %}
```tsx
import { useState } from 'react';
import { ArrowRightIcon, ListenIcon } from '@tofygo/icons';
import { Button, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    await new Promise<void>((resolve) => setTimeout(resolve, 2000));
    setSaving(false);
  }

  return (
    <Stack gap="sm">
      <Text>Listen first, then go on.</Text>
      <Button variant="secondary" icon={ListenIcon} fullWidth>
        Listen again
      </Button>
      <Button icon={ArrowRightIcon} iconPosition="end" loading={saving} loadingLabel="Saving…" onPress={save} fullWidth>
        Continue
      </Button>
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
| `children` (zorunlu) | `TextContent` |  | Fiille başlar, en fazla üç kelime: "Continue", "Pick a city". |
| `onPress` | `() => void` |  | Dokununca, Enter ya da boşlukla çalışır. Kapalıyken ve yüklenirken çalışmaz. |
| `variant` | `'primary' \| 'secondary' \| 'quiet' \| 'accent' \| 'danger'` | `'primary'` | `primary` ekranda bir tane. `accent` yalnızca `brand` ve `finale` yüzeyinde. `danger` silme içindir ve yalnızca `adult`. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `child 'lg', adult 'md'` | Yükseklik: 32, 40, 48, 56, 64 px. `xs` yalnızca yetişkin ekranında. |
| `icon` | `IconData` |  | `@tofygo/icons` içinden bir ikon: `icon={ListenIcon}`. |
| `iconPosition` | `'start' \| 'end'` | `'start'` | İkon yazının başında mı, sonunda mı? Sonda yalnızca yön gösteren ok durur. |
| `loading` | `boolean` |  | İş sürerken `true`. Eni ve boyu değişmez, ikinci dokunuş sayılmaz, odak kaybolmaz. |
| `loadingLabel` | `string` |  | Sürerken okunan yazı. Verilmezse butonun kendi yazısı kalır. |
| `moment` | `'tap' \| 'press' \| 'select' \| 'back' \| 'switch-on' \| 'switch-off' \| 'step' \| 'hold' \| 'listen' \| 'danger' \| 'screen-change' \| 'notice' \| 'correct' \| 'not-yet' \| 'hint' \| 'your-turn' \| 'recorded' \| 'skill-reading' \| 'skill-listening' \| 'skill-speaking' \| 'skill-writing' \| 'ink' \| 'stamp' \| 'task-done' \| 'city-done' \| 'passport-open' \| 'card-flip' \| 'match' \| 'letter' \| 'object-found' \| 'character-hello' \| 'character-correct' \| 'character-not-yet' \| 'character-found' \| 'character-think' \| 'character-rest' \| 'character-jump' \| 'character-high-five' \| 'character-walk' \| 'app-open' \| 'signature' \| 'signature-short'` |  | Basınca duyulan ve hissedilen an. Verilmezse ana buton `press`, ötekiler `tap` ister. Geri alınamayan işin onayında `danger`: tek net vuruş, ses yok. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |
| `fullWidth` | `boolean` |  | Kabın bütün genişliğini kaplar. |
| `submit` | `boolean` |  | Formu gönderir. `Form` kaydederken kendiliğinden bekler. |
| `shape` | `'rounded' \| 'pill'` | `markanın seçtiği biçim` | Köşe biçimi. `pill` iki ucu tam yuvarlak olan haptır. Bir ekranda tek biçim kullanılır, grubun içinde hep grubunki geçerlidir. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `accessibilityLabel` | `string` |  | Ekran okuyucunun söylediği ad. Verilmezse görünen yazı okunur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLButtonElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Button okur: 49 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `button.accent.fill` | `#ffd966` | `fill.accent.default` |
| `button.accent.pressed` | `#f5c94a` | `fill.accent.pressed` |
| `button.accent.text` | `#3a2462` | `text.on-accent` |
| `button.danger.fill` | açık `#c62838`, koyu `#ff8e93` | `fill.danger.default` |
| `button.danger.pressed` | açık `#a31c2f`, koyu `#ffb3b6` | `fill.danger.pressed` |
| `button.danger.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-danger` |
| `button.disabled.fill` | açık `#efe8fb`, koyu `#3a2462` | `fill.disabled` |
| `button.disabled.text` | açık `#5f5180`, koyu `#b596e9` | `text.disabled` |
| `button.gap` | 8 px | `space.xs` |
| `button.height.default` | çocuk 56 px, yetişkin 48 px | `button.height.lg` |
| `button.height.xs` | 32 px | `size.control.xs` |
| `button.height.sm` | 40 px | `size.control.sm` |
| `button.height.md` | 48 px | `size.control.md` |
| `button.height.lg` | 56 px | `size.control.lg` |
| `button.height.xl` | 64 px | `size.control.xl` |
| `button.padding.default` | çocuk 28 px, yetişkin 20 px | `button.padding.lg` |
| `button.padding.xs` | 12 px | `inner.md` |
| `button.padding.sm` | 16 px | `inner.lg` |
| `button.padding.md` | 20 px | `inner.xl` |
| `button.padding.lg` | 28 px | `ref.size.28` |
| `button.padding.xl` | 32 px | `space.lg` |
| `button.padding-block.default` | 8 px | `button.padding-block.lg` |
| `button.padding-block.xs` | 4 px | `inner.xs` |
| `button.padding-block.sm` | 8 px | `inner.sm` |
| `button.padding-block.md` | 8 px | `inner.sm` |
| `button.padding-block.lg` | 8 px | `inner.sm` |
| `button.padding-block.xl` | 8 px | `inner.sm` |
| `button.primary.fill` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `button.primary.pressed` | açık `#7345c4`, koyu `#a98ae0` | `fill.primary.pressed` |
| `button.primary.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `button.quiet.border` | açık `#8066b4`, koyu `#9c86cc` | `border.control` |
| `button.quiet.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `button.quiet.text` | açık `#7345c4`, koyu `#d7cbf7` | `text.link` |
| `button.radius.default` | çocuk 20 px, yetişkin 16 px | `button.radius.lg` |
| `button.radius.xs` | 12 px | `radius.control.xs` |
| `button.radius.sm` | 14 px | `radius.control.sm` |
| `button.radius.md` | 16 px | `radius.control.md` |
| `button.radius.lg` | 20 px | `radius.control.lg` |
| `button.radius.xl` | 24 px | `radius.control.xl` |
| `button.secondary.fill` | açık `#e3ddfc`, koyu `#5b4386` | `fill.secondary.default` |
| `button.secondary.pressed` | açık `#d7cbf7`, koyu `#6b529b` | `fill.secondary.pressed` |
| `button.secondary.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-secondary` |
| `button.type.default` | çocuk Atkinson Hyperlegible Next 700, 20/1.2, yetişkin Atkinson Hyperlegible Next 700, 18/1.2 | `button.type.lg` |
| `button.type.xs` | Atkinson Hyperlegible Next 700, 15/1.2 | `type.control.xs` |
| `button.type.sm` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `button.type.md` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |
| `button.type.lg` | Atkinson Hyperlegible Next 700, 20/1.2 | `type.control.lg` |
| `button.type.xl` | Atkinson Hyperlegible Next 700, 20/1.2 | `type.control.xl` |
| `spinner.size.sm` | 24 px | `size.icon.sm` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.fade` `motion.open`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>IconButton</strong></td><td>Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.</td><td><a href="icon-button.md">icon-button.md</a></td><td></td></tr><tr><td><strong>Link</strong></td><td>Başka bir sayfaya ya da belgeye götürür.</td><td><a href="link.md">link.md</a></td><td></td></tr><tr><td><strong>ActionBar</strong></td><td>Ekranın altındaki tek ana iş; içerik kayarken yerinde kalır.</td><td><a href="action-bar.md">action-bar.md</a></td><td></td></tr><tr><td><strong>AnswerOption</strong></td><td>Sorunun bir şıkkı; dokunmak cevap vermektir.</td><td><a href="answer-option.md">answer-option.md</a></td><td></td></tr></tbody></table>
