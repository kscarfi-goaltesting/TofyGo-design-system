---
description: "Bir listeden birden çok seçim; seçilenler tek satırda ilk adla ve kalanın sayısıyla özetlenir."
icon: pen-to-square
tone: calm
keywords:
  - "MultiSelect"
  - "çoklu seçim listesi birden çok seçim"
  - "multiple select dropdown checkbox list"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# MultiSelect

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 17 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/multi-select--belge) |

## Ne zaman kullanılır

- Beş ya da daha çok seçenekten birkaçı seçilecekse: sınıflar, günler, iller.
- Seçim bir formun parçasıysa ve yer darsa.
- Aynı iş birden çok yere birden uygulanacaksa: ödevi üç sınıfa vermek.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=multi-select--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=multi-select--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Beşten az seçenek varsa: [CheckboxGroup](checkbox-group.md)
- Yalnızca biri seçilecekse: [Select](select.md)
- Kişi listede olmayan bir kelime ekleyecekse: [TagInput](tag-input.md)
- Seçim bir listeyi hemen süzecekse: [FilterBar](filter-bar.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/multi-select/show-few-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/multi-select/show-few-yap.png" alt="Doğru: Üç seçenek göz önünde duruyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Üç seçenek göz önünde duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/multi-select/show-few-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/multi-select/show-few-yapma.png" alt="Yanlış: Üç seçenek listenin arkasında."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Üç seçenek listenin arkasında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Liste iki dokunuş daha ister ve seçilenleri saklar. Az seçenek açıkta daha çabuk seçilir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/multi-select/say-limit-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/multi-select/say-limit-yap.png" alt="Doğru: Sınır listenin altında baştan yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Sınır listenin altında baştan yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/multi-select/say-limit-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/multi-select/say-limit-yapma.png" alt="Yanlış: Sınır ancak aşıldıktan sonra söyleniyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sınır ancak aşıldıktan sonra söyleniyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi kaç seçim hakkı olduğunu bilerek seçer. Sonradan gelen uyarı seçtiğini geri aldırır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/multi-select/plural-label-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/multi-select/plural-label-yap.png" alt="Doğru: Etiket ve yer tutucu birden çok seçileceğini söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Etiket ve yer tutucu birden çok seçileceğini söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/multi-select/plural-label-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/multi-select/plural-label-yapma.png" alt="Yanlış: Etiket tek bir gün istiyor gibi."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Etiket tek bir gün istiyor gibi.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kapalı alan tek seçimli listeyle aynı görünür. Farkı sözcükler anlatır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/multi-select/no-all-row-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/multi-select/no-all-row-yap.png" alt="Doğru: Bütün okul ayrı bir anahtar."></picture></figure>

{% hint style="success" %}
**Doğru.** Bütün okul ayrı bir anahtar.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/multi-select/no-all-row-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/multi-select/no-all-row-yapma.png" alt="Yanlış: “All classes” satırı ötekilerle birlikte seçili."></picture></figure>

{% hint style="danger" %}
**Yanlış.** “All classes” satırı ötekilerle birlikte seçili.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** “Hepsi” ile bir sınıf birlikte seçilince ne olacağı belirsizdir. Hepsi ayrı bir karardır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/multi-select/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/multi-select/parcalar.png" alt="MultiSelect bileşeninin numaralı parçaları: 1 Etiket, 2 İlk seçim, 3 Kalanın sayısı, 4 Ok"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Neyin seçildiği, çoğul bir ad. Hep görünür.
2. **İlk seçim.** Listedeki sıraya göre ilk seçilenin adı. Yer yetmezse sonu kısalır.
3. **Kalanın sayısı.** Adı yazmayan seçimlerin sayısı. Hep görünür.
4. **Ok.** Bir liste açılacağını anlatır, açıkken yukarı döner.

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
| **Seçim** | Bir satıra basmak listeyi kapatmaz ve seçim hemen uygulanır. Sıra, basılan sıra değil listenin sırasıdır. |
| **Dar kap** | Alan bulunduğu kabı doldurur, ilk ad kısalır, sayı görünür kalır. Pencere 600 pikselden darsa liste alttan gelir ve altında tek “Tamam” butonu durur. |
| **Uzun metin** | Kutuda ilk ad tek satırda kısalır, alan uzamaz. Listede hiçbir ad kesilmez, alt satıra iner. |
| **Arama** | On ikiden çok seçenekte üstte arama alanı gelir; `searchable` bunu açar ya da kapatır. Arama yalnızca listeyi süzer, seçilenlere dokunmaz. |
| **Sınır** | `max` verilince cümle listenin altında baştan yazar. Dolunca kalan satırlar kapanır, cümle okunur; seçilenler yine bırakılabilir. |
| **Salt okunur** | Seçimlerin hepsi yan yana yazılır, sığmayan alt satıra iner. Yazı seçilir ve kopyalanır. Ok kalkar, liste açılmaz. |
| **Listede olmayan seçim** | `value` içindeki bir değer o an listede yoksa atılmaz ve başta kalır. “Temizle” onu da siler. Seçili ama kapalı bir seçenek silinmez. |
| **Boş hâl** | Seçim yokken `placeholder` görünür. Aramadan sonuç çıkmazsa ne yapılacağı yazar. Hiç seçenek yoksa alan açılmaz; nedenini `description` ile söyleyin. |
| **Hata hâli** | Çocuk ekranında `status="not-yet"`, yetişkin ekranında `status="danger"` ile kenar, ikon ve `message` birlikte gelir. Seçim silinmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Liste açılınca** | Alandan büyüyerek açılır, ok yukarı döner. | `motion.open` `motion.fade` |
| **Dar pencerede** | Panel ekranın altından gelir. | `motion.sheet` `motion.fade` |
| **Seçince** | Tik kutuya basılır, liste yerinde kalır. | `motion.check` |
| **Hareket azaltılınca** | Liste ve tik yer değiştirmeden belirir. | `motion.reduced` |

{% tabs %}

{% tab title="React" %}

{% code title="multi-select.css" %}
```css
/* Liste açılınca */
.multi-select__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.multi-select__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
}

.multi-select__arrow {
  transition: transform var(--tg-motion-open);
}

.multi-select[data-open] .multi-select__arrow {
  transform: rotate(180deg);
}

/* Seçince */
.multi-select__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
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

- Etiket çoğul bir addır: "Classes".
- Yer tutucu birden çok seçilebildiğini söyler: "Pick one or more".
- Seçenekler aynı biçimdedir ve ayırt eden kelime baştadır: kutuda sonu kısalır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Listening days* | *Select all that apply* |
| Yetişkin | *Pick a class to send the homework.* | *Invalid selection* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Listening days, Monday, 2 more, pop-up button
>
> Listening days, list, multi-selectable, 3 picked
>
> Wednesday, selected
>
> You can pick up to 3.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Enter</kbd> <kbd>Boşluk ya da aşağı ok</kbd> | Listeyi açar, ilk seçili satırdan başlar. Yukarı ok son satırdan açar. |
| <kbd>Yukarı ve aşağı ok</kbd> <kbd>Home</kbd> <kbd>End</kbd> | Satırlarda gezer, kapalı satırı atlar. |
| <kbd>Boşluk ya da Enter</kbd> | Satırı seçer ya da bırakır, liste açık kalır. Arama alanındayken yalnızca Enter. |
| <kbd>Bir harf</kbd> | Arama yoksa o harfle başlayan satıra gider. "ı" ile "i" ayrılır, "isik" yazan da "Işık" satırını bulur. |
| <kbd>Tab</kbd> | Aramadan listeye, sonra “Temizle” ve “Tamam” butonlarına geçer. |
| <kbd>Esc</kbd> | Önce aranan yazıyı siler, sonra listeyi kapatır. Seçim kalır, odak alana döner. |

- Kutudaki “+2” okunmaz, yerine “2 more” okunur.
- Native’de her satır bir onay kutusudur ve liste alttan gelen paneldedir.
- Web’de `name` verilirse her seçim formla ayrı bir değer olarak gönderilir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="MultiSelectExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Card, MultiSelect, Stack } from '@tofygo/react';

const classes = [
  { value: '3a', label: 'Class 3A' },
  { value: '3b', label: 'Class 3B' },
  { value: '4a', label: 'Class 4A' },
  { value: '4b', label: 'Class 4B' },
  { value: 'club', label: 'Reading club' },
];

export default function Example() {
  const [picked, setPicked] = useState<string[]>([]);
  const [asked, setAsked] = useState(false);
  const missing = asked && picked.length === 0;
  return (
    <Card>
      <Stack>
        <MultiSelect
          label="Classes"
          description="Every class gets the same homework."
          options={classes}
          value={picked}
          onChange={setPicked}
          status={missing ? 'danger' : 'default'}
          message={missing ? 'Pick a class to send the homework.' : undefined}
        />
        <Button onPress={() => setAsked(true)}>Send homework</Button>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="MultiSelectExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Card, MultiSelect, Stack } from '@tofygo/react-native';

const classes = [
  { value: '3a', label: 'Class 3A' },
  { value: '3b', label: 'Class 3B' },
  { value: '4a', label: 'Class 4A' },
  { value: '4b', label: 'Class 4B' },
  { value: 'club', label: 'Reading club' },
];

export default function Example() {
  const [picked, setPicked] = useState<string[]>([]);
  const [asked, setAsked] = useState(false);
  const missing = asked && picked.length === 0;
  return (
    <Card>
      <Stack>
        <MultiSelect
          label="Classes"
          description="Every class gets the same homework."
          options={classes}
          value={picked}
          onChange={setPicked}
          status={missing ? 'danger' : 'default'}
          message={missing ? 'Pick a class to send the homework.' : undefined}
        />
        <Button onPress={() => setAsked(true)}>Send homework</Button>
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
| `options` (zorunlu) | `readonly ChoiceOption[]` |  | Seçenekler. `value` değişmez kimliktir, `label` ekranda görünür. |
| `label` (zorunlu) | `string` |  | Alanın adı. Hep görünür; kaybolan yer tutucu etiketin yerine geçmez. |
| `value` | `readonly string[]` |  | Seçili değerler. Verilirse siz yönetirsiniz. |
| `defaultValue` | `readonly string[]` | `[]` | İlk seçili değerler. |
| `onChange` | `(value: string[]) => void` |  | Seçilenler, listedeki sırayla. Listede olmayan seçim silinmez, başta gelir. |
| `placeholder` | `string` |  | Seçim yokken: "Pick classes". |
| `max` | `number` |  | En çok kaç seçim. Dolunca ötekiler kapanır ve nedeni yazar. |
| `searchable` | `boolean` | `isLong(options)` | Listenin üstünde arama kutusu olsun mu? |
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

<summary>MultiSelect okur: 2 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `option-list.value-padding.xs` | 4 px | `inner.xs` |
| `option-list.value-padding.md` | 8 px | `inner.sm` |

</details>

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Select</strong></td><td>Bir listeden tek seçim; liste ancak dokununca açılır, ekranda az yer kaplar.</td><td><a href="select.md">select.md</a></td><td></td></tr><tr><td><strong>CheckboxGroup</strong></td><td>Aynı soruya birden çok cevap verilebilen kutular.</td><td><a href="checkbox-group.md">checkbox-group.md</a></td><td></td></tr><tr><td><strong>TagInput</strong></td><td>Yazarak eklenen kısa etiketler, yalnızca yetişkin ekranında.</td><td><a href="tag-input.md">tag-input.md</a></td><td></td></tr><tr><td><strong>FilterBar</strong></td><td>Uzun listenin üstünde durur, seçileni hemen uygular ve kalan sayıyı yazar.</td><td><a href="filter-bar.md">filter-bar.md</a></td><td></td></tr></tbody></table>
