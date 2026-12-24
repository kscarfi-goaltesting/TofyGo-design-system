---
description: "Arayüzün dilini değiştirir; üç dile kadar hepsi görünür, fazlası listededir."
icon: pen-to-square
tone: lilac
keywords:
  - "LanguageSwitch"
  - "dil seçimi dil değiştirme"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# LanguageSwitch

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=language-switch--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=language-switch--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/language-switch--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Uygulama birden çok dilde açılıyorsa.
- Ayarlarda ya da giriş ekranında.
- Yetişkin ekranında.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Öğrenilen dil seçilecekse: [RadioGroup](radio-group.md)
- Uzun bir metnin yalnızca bir parçası başka dildeyse: [Text](text.md)
- Tema değişecekse: [ThemeSwitch](theme-switch.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/language-switch/own-name-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/language-switch/own-name-yap.webp" alt="Yap: Türkçe’nin adı Türkçe yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Türkçe’nin adı Türkçe yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/language-switch/own-name-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/language-switch/own-name-yapma.webp" alt="Yapma: Türkçe’nin adı İngilizce yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Türkçe’nin adı İngilizce yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yanlış dilde açan kişi yalnızca kendi dilini okur. Adı kendi dilinde görünce bulur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/language-switch/no-flags-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/language-switch/no-flags-yap.webp" alt="Yap: Dilin adı yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Dilin adı yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/language-switch/no-flags-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/language-switch/no-flags-yapma.webp" alt="Yapma: Dilin yerine bayrak duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Dilin yerine bayrak duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Bayrak ülkeyi anlatır, dili değil. Bir dil çok ülkede konuşulur, okuyucu da bayrağı adıyla okur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/language-switch/app-language-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/language-switch/app-language-yap.webp" alt="Yap: Uygulamanın dili seçiliyor."></picture></figure>

{% hint style="success" %}
**Yap.** Uygulamanın dili seçiliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/language-switch/app-language-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/language-switch/app-language-yapma.webp" alt="Yapma: Öğrenilen dil aynı parçayla seçiliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Öğrenilen dil aynı parçayla seçiliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İkisi karışırsa ebeveyn arayüzü çocuğun öğrendiği dile çevirir ve geri dönemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/language-switch/show-two-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/language-switch/show-two-yap.webp" alt="Yap: İki dil yan yana."></picture></figure>

{% hint style="success" %}
**Yap.** İki dil yan yana.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/language-switch/show-two-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/language-switch/show-two-yapma.webp" alt="Yapma: İki dil listenin arkasında."></picture></figure>

{% hint style="danger" %}
**Yapma.** İki dil listenin arkasında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Dilini arayan kişi listeyi açacak kadar okuyamayabilir. Adını görmesi yeter.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/language-switch/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/language-switch/parcalar.webp" alt="LanguageSwitch bileşeninin numaralı parçaları: 1 Etiket, 2 Dil, 3 Seçili zemin"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Verilmezse "Language" yazar.
2. **Dil.** Dilin adı, kendi dilinde.
3. **Seçili zemin.** Şu an kullanılan dil.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **sm** | 40 px | 14 px | 16 px | 16 px kalın |  |
| **md** | 48 px | 16 px | 16 px | 18 px kalın | Yetişkin |
| **lg** | 56 px | 20 px | 20 px | 20 px kalın |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Kaç dil** | İki ve üç dil SegmentedControl, dört ve fazlası Select olur. Karar kendiliğinden verilir. |
| **Değer** | Seçimi saklamaz ve uygulamanın dilini kendi değiştirmez. Kodu alıp TofyProvider’a `locale` olarak sen verirsin. |
| **Çocuk ekranı** | Çocuk ekranında ParentGate’in arkasında durur. |
| **Dar kap** | İki ya da üç dil yan yana sığmazsa alt alta iner. Yazı kesilmez. |
| **Uzun metin** | Dilin kendi adı yazılır ve kısadır. Uzun ad alt satıra iner. |
| **Boş hâl** | Yoktur: bir dil her zaman seçilidir. Tek dil varsa bileşen konmaz. |
| **Hata hâli** | Yoktur: görünen her dil geçerlidir. Dil dosyası gelemezse uygulama eski dilde kalır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Dil değişince** | Zemin seçilen dilin altına kayar. | `motion.slide` |
| **Liste açılınca** | Select ile aynıdır. | `motion.open` `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="language-switch.css" %}
```css
/* Dil değişince */
.language-switch__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}

/* Liste açılınca */
.language-switch__panel {
  animation:
    tg-rise var(--tg-motion-open) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, rise, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Dil değişince
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>

// Liste açılınca
<Animated.View style={animate([rise(t.offset.enter), t.motion.open], [fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Adın ilk harfi büyüktür: "Türkçe", "Español".
- Etiket "Language" kalır; yanlış dilde açılmışsa da tanınır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Türkçe* | *Turkish (TR)* |
| Yetişkin | *App language* | *Change your language here* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Language, English, radio button, 1 of 2, selected
>
> Language, English, pop-up button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Seçili dile gelir. Hepsi tek Tab durağıdır. |
| <kbd>Ok tuşları</kbd> | Yandaki dili seçer. |
| <kbd>Enter</kbd> <kbd>Boşluk ya da aşağı ok</kbd> | Dört ve üstünde listeyi açar. |

- Dil değişince sayfanın dili de değişmelidir: TofyProvider `lang` değerini kendisi yazar.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="LanguageSwitchExample.tsx" %}
```tsx
import { useState } from 'react';
import { LanguageSwitch } from '@tofygo/react';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'tr', name: 'Türkçe' },
];

export default function Example() {
  // Seçilen kodu TofyProvider'a `locale` olarak ver ve sakla: bir sonraki açılışta aynı dil gelsin.
  const [language, setLanguage] = useState('en');
  return <LanguageSwitch languages={languages} value={language} onChange={setLanguage} />;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="LanguageSwitchExample.tsx" %}
```tsx
import { useState } from 'react';
import { LanguageSwitch } from '@tofygo/react-native';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'tr', name: 'Türkçe' },
];

export default function Example() {
  // Seçilen kodu TofyProvider'a `locale` olarak ver ve sakla: bir sonraki açılışta aynı dil gelsin.
  const [language, setLanguage] = useState('en');
  return <LanguageSwitch languages={languages} value={language} onChange={setLanguage} />;
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `languages` (zorunlu) | `readonly { code: string; name: string }[]` |  | Seçilebilen diller. Her dilin adı kendi dilinde yazılır. |
| `value` (zorunlu) | `string` |  | Seçili dilin kodu. |
| `onChange` (zorunlu) | `(code: string) => void` |  | Dil değişince koduyla çalışır. |
| `label` | `string` |  | Verilmezse "Language" yazar. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `name` | `string` |  | Form gönderilince değerin adı. Form sıfırlanınca alan ilk değerine döner. Yalnızca React. |
| `form` | `string` |  | Bağlı olduğu formun kimliği, form dışındaysa. Yalnızca React. |
| `required` | `boolean` |  | Tarayıcının zorunlu alan denetimi. Yalnızca React. |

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

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ThemeSwitch</strong></td><td>Açık, koyu ya da cihazın ayarı; yetişkinin ayarlar ekranında durur.</td><td><a href="theme-switch.md">theme-switch.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="segmented-control.md">segmented-control.md</a></td><td></td></tr><tr><td><strong>Select</strong></td><td>Bir listeden tek seçim; liste ancak dokununca açılır, ekranda az yer kaplar.</td><td><a href="select.md">select.md</a></td><td></td></tr><tr><td><strong>ParentGate</strong></td><td>Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere.</td><td><a href="parent-gate.md">parent-gate.md</a></td><td></td></tr></tbody></table>
