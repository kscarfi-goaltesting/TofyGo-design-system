---
description: "Bir listede ad ya da kelime aratır; yazdıkça sonuç gelir."
icon: pen-to-square
tone: calm
keywords:
  - "SearchField"
  - "arama kutusu arama alanı ara"
  - "search find query filter input"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SearchField

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 9 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/search-field--belge) |

## Ne zaman kullanılır

- Liste bir ekrana sığmıyorsa ve aranan şeyin adı biliniyorsa.
- Çocuk not defterinde bir kelimeyi yeniden bulacaksa.
- Öğretmen kalabalık bir sınıfta öğrenci arayacaksa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=search-field--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=search-field--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Aranan şey seçilip forma yazılacaksa: [Combobox](combobox.md)
- Birkaç seçenek hep göz önünde durabiliyorsa: [SegmentedControl](segmented-control.md)
- Kısa bir bilgi yazılacaksa: [TextField](text-field.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/search-field/say-what-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/search-field/say-what-yap.png" alt="Doğru: Etiket neyin arandığını söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Etiket neyin arandığını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/search-field/say-what-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/search-field/say-what-yapma.png" alt="Yanlış: Etiket yalnızca &quot;ara&quot; diyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Etiket yalnızca "ara" diyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu alanı çevresinden ayrı okur. "Search" tek başına neyin arandığını anlatmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/search-field/next-step-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/search-field/next-step-yap.png" alt="Doğru: Sonuç yokken ne yapılacağı yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Sonuç yokken ne yapılacağı yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/search-field/next-step-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/search-field/next-step-yapma.png" alt="Yanlış: Yalnızca sonuç olmadığı yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yalnızca sonuç olmadığı yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Boş liste çıkmaz sokaktır. Bir sonraki adım kişiyi aramaya döndürür.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/search-field/search-to-find-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/search-field/search-to-find-yap.png" alt="Doğru: Bilgi TextField ile alınıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Bilgi TextField ile alınıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/search-field/search-to-find-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/search-field/search-to-find-yapma.png" alt="Yanlış: Bilgi arama alanıyla alınıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Bilgi arama alanıyla alınıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Büyüteç "burada bul" der. Kişi yazınca sonuç bekler, kaydedildiğini anlamaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/search-field/calm-loading-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/search-field/calm-loading-yap.png" alt="Doğru: Bekleme alanın içinde, küçük bir patiyle."></picture></figure>

{% hint style="success" %}
**Doğru.** Bekleme alanın içinde, küçük bir patiyle.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/search-field/calm-loading-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/search-field/calm-loading-yapma.png" alt="Yanlış: Her harfte bütün liste yerine büyük pati geliyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Her harfte bütün liste yerine büyük pati geliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kısa aramada ekran göz kırpar. Eski sonuçlar yenisi gelene kadar yerinde kalmalı.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/search-field/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/search-field/parcalar.png" alt="SearchField bileşeninin numaralı parçaları: 1 Etiket, 2 Büyüteç, 3 Yazı, 4 Sil"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Neyin arandığını söyler. Yeri belliyse `hideLabel` ile gizlenir.
2. **Büyüteç.** Alanın arama olduğunu anlatır. Uzun aramada yerine pati gelir.
3. **Yazı.** Yazıldıkça `onChange` haber verir.
4. **Sil.** Yalnızca yazı varken durur. Basınca imleç alanda kalır.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **xs** | 32 px | 12 px | 8 px | 16 px |  |
| **sm** | 40 px | 14 px | 12 px | 16 px |  |
| **md** | 48 px | 16 px | 16 px | 18 px | Her ekranda |
| **lg** | 56 px | 16 px | 16 px | 18 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Boş hâl** | `resultCount` sıfırsa `emptyMessage` alanın altında yazar ve okunur. Alan boşsa hiçbir şey yazmaz. |
| **Ararken** | İlk bir saniye büyüteç kalır. Daha uzun sürerse yerine pati gelir ve "Searching…" söylenir. |
| **Türkçe harfler** | Süzmek için `searchItems` kullanın. "canak" yazan "Çanakkale"yi, "istanbul" yazan "İstanbul"u bulur. |
| **Uzun yazı** | Tek satırda kalır, yazdıkça kayar. Silme butonu hep görünür. |
| **Klavyedeki Ara tuşu** | `onSubmit` ile gelen iş yapılır. Yazdıkça sonuç geliyorsa vermek gerekmez. |
| **Dar kap** | Kabının genişliğini doldurur. Büyüteç ve silme butonu yerinde kalır, yazıya kalan yer daralır. |
| **Hata hâli** | Alanın hata hâli yoktur, çünkü arama yanlış olmaz. Liste gelemezse nedeni sonuçların yerinde yazar. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Yazı gelince** | Sil butonu küçükten büyüyüp yerine oturur. | `motion.place` `motion.fade` |
| **Yazı kalmayınca** | Sil butonu küçülür ve solar. Yazılan yer kıpırdamaz. | `motion.close` |
| **Sil butonuna basınca** | 2 px iner, altında yumuşak bir zemin belirir. | `motion.press-in` `motion.press-out` `motion.trace` |

{% tabs %}

{% tab title="React" %}

{% code title="search-field.css" %}
```css
/* Yazı gelince */
.search-field__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Yazı kalmayınca */
.search-field[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}

/* Sil butonuna basınca */
.search-field {
  transition: transform var(--tg-motion-press-out);
}

.search-field:active {
  transform: translateY(var(--tg-offset-press));
  transition: transform var(--tg-motion-press-in);
}

.search-field__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.search-field:active .search-field__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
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

// Yazı gelince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

// Yazı kalmayınca
<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>

// Sil butonuna basınca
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
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Etiket "Search" ile başlar, aranan şeyle biter.
- Yer tutucu örnek verir, kuralı anlatmaz.
- Boş sonuç cümlesi önce durumu, sonra adımı söyler.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Search words* | *Search* |
| Çocuk | *No match. Try a shorter word.* | *Oops! Nothing here!* |
| Yetişkin | *No match. Try the first three letters.* | *No results found* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Search words, search field
>
> Clear search, button
>
> 2 results
>
> No match. Try a shorter word.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Alana, doluysa ardından silme butonuna gelir. |
| <kbd>Esc</kbd> | Yazıyı siler. Alan bir pencerenin içindeyse pencere ancak ikinci Esc ile kapanır. |
| <kbd>Enter</kbd> | `onSubmit` verildiyse aratır. |

- `resultCount` verilmezse ekran okuyucu listenin değiştiğini bilmez. Liste her değiştiğinde verin.
- Tarayıcı ve klavye aranan adı düzeltmez.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SearchFieldExample.tsx" %}
```tsx
import { useState } from 'react';
import { SearchField, Stack, Text, searchItems } from '@tofygo/react';

const cities = ['Amsterdam', 'Çanakkale', 'İstanbul', 'İzmir', 'London', 'Muğla', 'Paris', 'Şanlıurfa'];

export default function Example() {
  const [query, setQuery] = useState('');
  const found = searchItems(cities, query, (city) => city);

  return (
    <Stack gap="md">
      <SearchField label="Search cities" value={query} onChange={setQuery} resultCount={found.length} emptyMessage="No match. Try the first letter." />
      <Stack gap="xs">
        {found.map((city) => (
          <Text key={city}>{city}</Text>
        ))}
      </Stack>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="SearchFieldExample.tsx" %}
```tsx
import { useState } from 'react';
import { SearchField, Stack, Text, searchItems } from '@tofygo/react-native';

const cities = ['Amsterdam', 'Çanakkale', 'İstanbul', 'İzmir', 'London', 'Muğla', 'Paris', 'Şanlıurfa'];

export default function Example() {
  const [query, setQuery] = useState('');
  const found = searchItems(cities, query, (city) => city);

  return (
    <Stack gap="md">
      <SearchField label="Search cities" value={query} onChange={setQuery} resultCount={found.length} emptyMessage="No match. Try the first letter." />
      <Stack gap="xs">
        {found.map((city) => (
          <Text key={city}>{city}</Text>
        ))}
      </Stack>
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
| `label` (zorunlu) | `string` |  | Aranan şey: "Search students". |
| `hideLabel` | `boolean` |  | Etiketi görünmez yapar. Büyüteç ikonu aramayı anlatır. |
| `value` | `string` |  | Aranan yazı. Verilirse siz yönetirsiniz. |
| `defaultValue` | `string` | `''` | İlk yazı. |
| `onChange` | `(value: string) => void` |  | Her harfte yeni yazıyla çalışır. |
| `onSubmit` | `(value: string) => void` |  | Enter'a basılınca. |
| `placeholder` | `string` |  | Boş alandaki örnek. Etiketin yerine geçmez. |
| `loading` | `boolean` | `false` | Sonuç beklenirken `true`. |
| `resultCount` | `number` |  | Sonuç sayısı. Değişince ekran okuyucuya söylenir. Sıfırsa `emptyMessage` görünür. |
| `emptyMessage` | `string` |  | Sonuç yokken bir sonraki adım: "No match. Try the first name." |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `disabled` | `boolean` |  | Şimdilik kullanılamaz. Nedeni yakınında yazılır. |
| `shape` | `'rounded' \| 'pill'` | `markanın seçtiği biçim` | Köşe biçimi. `pill` iki ucu tam yuvarlak olan haptır. Bir ekranda tek biçim kullanılır, grubun içinde hep grubunki geçerlidir. |
| `name` | `string` |  | Form gönderilince değerin adı. Form sıfırlanınca alan ilk değerine döner. Yalnızca React. |
| `form` | `string` |  | Bağlı olduğu formun kimliği, form dışındaysa. Yalnızca React. |
| `required` | `boolean` |  | Boşken form gönderilmez: `Form` bizim cümlemizi yazar, düz `form` tarayıcının uyarısını gösterir. Yalnızca React. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLInputElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `ref` | `React.Ref<TextInputInstance>` |  | Yazı alanına ulaşır: `ref.current?.focus()`. Yalnızca React Native. |

</details>

## Token'lar

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

Doğrudan okuduğu anlamsal değerler: `size.icon.sm`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr><tr><td><strong>Combobox</strong></td><td>Uzun bir listede yazarak seçim, yalnızca yetişkin ekranında.</td><td><a href="combobox.md">combobox.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr><tr><td><strong>EmptyState</strong></td><td>Henüz içerik yokken ne olacağını ve ilk adımı gösteren boş ekran.</td><td><a href="empty-state.md">empty-state.md</a></td><td></td></tr></tbody></table>
