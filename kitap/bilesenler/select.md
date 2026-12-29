---
description: "Bir listeden tek seçim; liste ancak dokununca açılır, ekranda az yer kaplar."
icon: pen-to-square
tone: calm
keywords:
  - "Select"
  - "açılır liste seçim kutusu"
  - "dropdown picker options menu"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Select

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 14 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/select--belge) |

## Ne zaman kullanılır

- Altı ile yirmi arasında seçenek varsa ve hepsi birden görünmek zorunda değilse.
- Seçim bir formun parçasıysa: şehir, sınıf, seviye.
- Çoğu kişi hazır gelen değeri değiştirmeyecekse.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=select--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=select--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Beş ya da daha az seçenek varsa: [RadioGroup](radio-group.md)
- Liste uzunsa ve aranan ad biliniyorsa: [Combobox](combobox.md)
- Butona basınca bir iş yapılacaksa: [DropdownMenu](dropdown-menu.md)
- Çocuk bir soruyu cevaplayacaksa: [AnswerGroup](answer-group.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/select/show-few-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/select/show-few-yap.png" alt="Doğru: İki seçenek göz önünde duruyor."></picture></figure>

{% hint style="success" %}
**Doğru.** İki seçenek göz önünde duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/select/show-few-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/select/show-few-yapma.png" alt="Yanlış: İki seçenek listenin arkasında."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İki seçenek listenin arkasında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Liste bir dokunuş daha ister ve seçenekleri saklar. Az seçenek açıkta daha çabuk seçilir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/select/order-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/select/order-yap.png" alt="Doğru: Sınıflar bilinen sırada."></picture></figure>

{% hint style="success" %}
**Doğru.** Sınıflar bilinen sırada.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/select/order-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/select/order-yapma.png" alt="Yanlış: Sınıflar eklendikleri sırada."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sınıflar eklendikleri sırada.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi listeyi okumaz, aradığının yerine bakar. Sıra bilinmiyorsa her satırı okumak zorunda kalır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/select/say-next-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/select/say-next-yap.png" alt="Doğru: Yer tutucu ve mesaj ne yapılacağını söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Yer tutucu ve mesaj ne yapılacağını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/select/say-next-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/select/say-next-yapma.png" alt="Yanlış: Yer tutucu etiketi yineliyor, mesaj yalnızca eksiği söylüyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yer tutucu etiketi yineliyor, mesaj yalnızca eksiği söylüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Boş alan bir hata değil, sıradaki adımdır. Cümle o adımı söylemeli.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/select/not-for-answers-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/select/not-for-answers-yap.png" alt="Doğru: Şıklar soruyla birlikte görünüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Şıklar soruyla birlikte görünüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/select/not-for-answers-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/select/not-for-answers-yapma.png" alt="Yanlış: Şıklar açılan listede."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Şıklar açılan listede.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk şıkları karşılaştırarak düşünür. Liste kapanınca hepsi gözden kaybolur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/select/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/select/parcalar.png" alt="Select bileşeninin numaralı parçaları: 1 Etiket, 2 Değer, 3 Ok"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Neyin seçildiği. Hep görünür.
2. **Değer.** Seçili olan ya da ne yapılacağını söyleyen yer tutucu.
3. **Ok.** Bir liste açılacağını anlatır, açıkken yukarı döner.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **xs** | 32 px | 12 px | 8 px | 16 px |  |
| **sm** | 40 px | 14 px | 12 px | 16 px |  |
| **md** | 48 px | 16 px | 16 px | 18 px | Her ekranda |
| **lg** | 56 px | 16 px | 16 px | 18 px |  |
| **xl** | 64 px | 16 px | 20 px | 20 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar pencere** | Liste ekranın altından gelir. Başlığı ve kapatma butonu vardır, aşağı çekince kapanır. |
| **Uzun liste** | Liste kayar ve seçili satır görünür açılır. Elliden çok seçenek `Combobox` ister; geliştirme sırasında konsol bunu söyler. |
| **Uzun ad** | Kesilmez: hem kutuda hem listede alt satıra iner, kutu da onunla uzar. |
| **Salt okunur** | Değer bir yazı olur: seçilir ve kopyalanır. Ok kalkar, liste açılmaz. |
| **Geri alma** | Seçim boşaltılamaz. Boş kalabilecekse "No class" gibi bir seçenek ekleyin. |
| **Boş hâl** | Seçim yokken `placeholder` görünür, verilmezse “Pick one” yazar. Seçenek yoksa alan konmaz. |
| **Hata hâli** | Çocuk ekranında `status="not-yet"`, yetişkin ekranında `status="danger"` ile kenar, ikon ve `message` birlikte gelir. Seçim silinmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Liste açılınca** | Alandan büyüyerek açılır, ok yukarı döner. | `motion.open` `motion.fade` |
| **Dar pencerede** | Panel ekranın altından gelir. | `motion.sheet` `motion.fade` |
| **Seçince** | Tik satıra basılır, liste geri çekilir. | `motion.check` `motion.close` |

{% tabs %}

{% tab title="React" %}

{% code title="select.css" %}
```css
/* Liste açılınca */
.select__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.select__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
}

.select__arrow {
  transition: transform var(--tg-motion-open);
}

.select[data-open] .select__arrow {
  transform: rotate(180deg);
}

/* Seçince */
.select__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
}

.select[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}
```
{% endcode %}

{% code title="Alttan gelen panel" %}
```css
.panel {
  inset-block: auto 0;
  inline-size: 100%;
  max-inline-size: none;
  margin: 0;
  padding: var(--tg-space-lg) var(--tg-space-md);
  border: 0;
  border-radius: var(--tg-radius-card) var(--tg-radius-card) 0 0;
  background-color: var(--tg-surface-overlay);
  color: var(--tg-text-default);
  opacity: 0;
  transform: translateY(100%);

  /* Kapanırken: yerinden kalkar gibi hızla iner. */
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close),
    display var(--tg-motion-close) allow-discrete,
    overlay var(--tg-motion-close) allow-discrete;
}

.panel[open] {
  opacity: 1;
  transform: none;

  /* Açılırken: alttan akar. */
  transition:
    transform var(--tg-motion-sheet),
    opacity var(--tg-motion-fade),
    display var(--tg-motion-sheet) allow-discrete,
    overlay var(--tg-motion-sheet) allow-discrete;

  @starting-style {
    opacity: 0;
    transform: translateY(100%);
  }
}

.panel::backdrop {
  background-color: var(--tg-scrim);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, settleFrom, transition, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Liste açılınca
<Animated.View
  style={[
    { transformOrigin: origin, opacity: open ? 1 : 0, transform: [{ scale: open ? 1 : t.overlay.scale }] },
    transitions([open ? t.motion.open : t.motion.close, 'transform'], [t.motion.fade, 'opacity']),
  ]}
/>

<Animated.View
  style={[
    { transform: [{ rotate: open ? '180deg' : '0deg' }] },
    transition(t.motion.open, 'transform'),
  ]}
/>

// Seçince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check])} />

<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>
```
{% endcode %}

{% code title="Alttan gelen panel" %}
```tsx
import { useState } from 'react';
import { Modal, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Button, Stack, Text, animate, slideUp, useTokens } from '@tofygo/react-native';

export default function Panel() {
  const t = useTokens();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="secondary" onPress={() => setOpen(true)}>
        Open
      </Button>
      <Modal visible={open} transparent onRequestClose={() => setOpen(false)}>
        <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: t.scrim }}>
          <Animated.View
            style={[
              { padding: t.space.lg, borderTopLeftRadius: t.radius.card, borderTopRightRadius: t.radius.card, backgroundColor: t.surface.overlay },
              // Alttan akar.
              animate([slideUp, t.motion.sheet]),
            ]}
          >
            <Stack gap="md">
              <Text size="question">Next stop: London</Text>
              <Button onPress={() => setOpen(false)}>Close</Button>
            </Stack>
          </Animated.View>
        </View>
      </Modal>
    </>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Etiket bir addır: "City".
- Yer tutucu eylemi söyler: "Pick a city".
- Seçenekler aynı biçimdedir: hepsi ad ya da hepsi cümle.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Pick a city* | *Please select an option* |
| Yetişkin | *Class 4B* | *Class 4B (selected)* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> City, Istanbul, pop-up button
>
> City, list, London, 2 of 6
>
> Istanbul, selected

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter</kbd> <kbd>Boşluk ya da aşağı ok</kbd> | Listeyi açar, seçili satırdan başlar. |
| <kbd>Yukarı ve aşağı ok</kbd> | Satırlarda gezer, kapalı satırı atlar. |
| <kbd>Bir harf</kbd> | O harfle başlayan satıra gider. "ı" ile "i" ayrılır, "isik" yazan da "Işık" satırını bulur. |
| <kbd>Enter</kbd> | Satırı seçer ve kapatır. |
| <kbd>Esc</kbd> | Değiştirmeden kapatır. |

- Liste açıkken arkadaki sayfa okunmaz. Kapanınca imleç alana döner.
- Native’de ok tuşu yoktur: okuyucu satırları sırayla gezer, çift dokununca seçer.
- Web’de `name` verilirse değer formla birlikte gönderilir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SelectExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Select, Stack } from '@tofygo/react';

const cities = [
  { value: 'istanbul', label: 'Istanbul' },
  { value: 'london', label: 'London' },
  { value: 'tokyo', label: 'Tokyo' },
  { value: 'cairo', label: 'Cairo' },
  { value: 'lisbon', label: 'Lisbon' },
];

export default function Example() {
  const [city, setCity] = useState<string | null>(null);
  const [asked, setAsked] = useState(false);
  const missing = asked && city === null;
  return (
    <Stack>
      <Select label="Next city" placeholder="Pick a city" options={cities} value={city} onChange={setCity} status={missing ? 'not-yet' : 'default'} message={missing ? 'Pick a city to go on.' : undefined} />
      <Button onPress={() => setAsked(true)}>Pack my bag</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SelectExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Select, Stack } from '@tofygo/react-native';

const cities = [
  { value: 'istanbul', label: 'Istanbul' },
  { value: 'london', label: 'London' },
  { value: 'tokyo', label: 'Tokyo' },
  { value: 'cairo', label: 'Cairo' },
  { value: 'lisbon', label: 'Lisbon' },
];

export default function Example() {
  const [city, setCity] = useState<string | null>(null);
  const [asked, setAsked] = useState(false);
  const missing = asked && city === null;
  return (
    <Stack>
      <Select label="Next city" placeholder="Pick a city" options={cities} value={city} onChange={setCity} status={missing ? 'not-yet' : 'default'} message={missing ? 'Pick a city to go on.' : undefined} />
      <Button onPress={() => setAsked(true)}>Pack my bag</Button>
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
| `options` (zorunlu) | `readonly ChoiceOption[]` |  | Seçenekler. `value` değişmez kimliktir, `label` ekranda görünür. Elliden çoksa Combobox kullanılır. |
| `label` (zorunlu) | `string` |  | Alanın adı. Hep görünür; kaybolan yer tutucu etiketin yerine geçmez. |
| `value` | `string \| null` |  | Seçili değer. Seçim yoksa `null`. |
| `defaultValue` | `string \| null` | `null` | İlk seçili değer. |
| `onChange` | `(value: string) => void` |  | Değer değişince yeni değerle çalışır. Boş başlayan seçim web'de form sıfırlanınca boşalır ama burada haber verilmez. Değeri uygulama tutuyorsa onu formun `onReset` olayında boşalt. |
| `placeholder` | `string` |  | Seçim yokken: "Pick a city". |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `name` | `string` |  | Formdaki adı. `Form` hatayı bu ada göre alana götürür; web'de gönderilen değerin de adıdır. |
| `hideLabel` | `boolean` |  | Etiketi görünmez yapar, ekran okuyucuya bırakır. Yalnızca anlamı çevresinden belli olan alanda. |
| `description` | `string` |  | Etiketin altındaki kısa açıklama. Yazmaya başlamadan önce okunur. |
| `message` | `string` |  | Alanın altındaki cümle. `status` ile birlikte sonucu ve ne yapılacağını söyler. |
| `status` | `'default' \| 'correct' \| 'not-yet' \| 'danger'` | `'default'` | Alanın sonucu. Kenar rengiyle birlikte ikon da değişir. Hata yetişkinde `danger`, çocukta `not-yet` olur. |
| `optional` | `boolean` |  | Boş bırakılabiliyorsa etiketin yanına "optional" yazar. Zorunlu alan yıldızla işaretlenmez. |
| `disabled` | `boolean` |  | Şu an kullanılamıyor. Yazısı okunur kalır. |
| `readOnly` | `boolean` |  | Değer okunur ve kopyalanır, değiştirilmez. |
| `shape` | `'rounded' \| 'pill'` | `markanın seçtiği biçim` | Köşe biçimi. `pill` iki ucu tam yuvarlak olan haptır. Bir ekranda tek biçim kullanılır, grubun içinde hep grubunki geçerlidir. |
| `name` | `string` |  | Form gönderilince değerin adı. Form sıfırlanınca alan ilk değerine döner. Yalnızca React. |
| `form` | `string` |  | Bağlı olduğu formun kimliği, form dışındaysa. Yalnızca React. |
| `required` | `boolean` |  | Boşken form gönderilmez: `Form` bizim cümlemizi yazar, düz `form` tarayıcının uyarısını gösterir. Yalnızca React. |

### ChoiceOption

Seçenekli alanlarda bir seçenek.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `value` (zorunlu) | `string` |  | Seçilince `onChange` ile gelen değer. |
| `label` (zorunlu) | `string` |  | Ekranda görünen ad. |
| `description` | `string` |  | Adın altındaki kısa açıklama. |
| `icon` | `IconData` |  | Adın yanındaki ikon. |
| `lang` | `string` |  | Etiket ekranın dilinden başka dildeyse o dil: "tr", "de". Ekran okuyucu onu o dilde söyler. |
| `disabled` | `boolean` |  | Şimdilik seçilemez. |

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

<summary>Select okur: 1 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `field.gap` | 8 px | `space.xs` |

</details>

Doğrudan okuduğu anlamsal değerler: `icon.soft` `line-width.control` `motion.open` `size.icon.sm`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Combobox</strong></td><td>Uzun bir listede yazarak seçim, yalnızca yetişkin ekranında.</td><td><a href="combobox.md">combobox.md</a></td><td></td></tr><tr><td><strong>RadioGroup</strong></td><td>Birkaç seçenekten yalnızca birini seçtirir.</td><td><a href="radio-group.md">radio-group.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="segmented-control.md">segmented-control.md</a></td><td></td></tr><tr><td><strong>DropdownMenu</strong></td><td>Bir butondan açılan işler listesi.</td><td><a href="dropdown-menu.md">dropdown-menu.md</a></td><td></td></tr></tbody></table>
