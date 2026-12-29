---
description: "Uzun bir listede yazarak seçim, yalnızca yetişkin ekranında."
icon: pen-to-square
tone: calm
keywords:
  - "Combobox"
  - "yazarak seçme aramalı liste otomatik tamamlama"
  - "autocomplete typeahead search select"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Combobox

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin | [Storybook'ta 12 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/combobox--belge) |

## Ne zaman kullanılır

- Liste yirmi satırdan uzunsa: il, okul, öğrenci.
- Kişi aradığının adını biliyorsa.
- Seçenekler yazdıkça sunucudan geliyorsa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=combobox--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=combobox--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Liste kısaysa: [Select](select.md)
- Listede olmayan bir şey de yazılabilecekse: [TextField](text-field.md)
- Birkaç şey birden seçilecekse: [TagInput](tag-input.md)
- Sayfadaki bir liste süzülecekse: [SearchField](search-field.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/combobox/long-list-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/combobox/long-list-yap.png" alt="Doğru: İki sınıf için Select."></picture></figure>

{% hint style="success" %}
**Doğru.** İki sınıf için Select.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/combobox/long-list-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/combobox/long-list-yapma.png" alt="Yanlış: İki sınıf için yazılan alan."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İki sınıf için yazılan alan.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yazı alanı telefonda klavyeyi açar. Kısa listede dokunmak daha kolaydır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/combobox/next-step-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/combobox/next-step-yap.png" alt="Doğru: Boş sonuç ne deneneceğini söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Boş sonuç ne deneneceğini söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/combobox/next-step-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/combobox/next-step-yapma.png" alt="Yanlış: Boş sonuç yalnızca sayıyı söylüyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Boş sonuç yalnızca sayıyı söylüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi adı yanlış mı yazdı, okul mu yok bilemez. Bir sonraki adım onu aramaya döndürür.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/combobox/only-listed-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/combobox/only-listed-yap.png" alt="Doğru: Serbest ad TextField ile alınıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Serbest ad TextField ile alınıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/combobox/only-listed-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/combobox/only-listed-yapma.png" alt="Yanlış: Serbest ad listeden isteniyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Serbest ad listeden isteniyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Listede olmayan yazı alandan çıkınca silinir. Kişi yazdığının kaybolduğunu sanır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/combobox/say-what-to-type-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/combobox/say-what-to-type-yap.png" alt="Doğru: Yer tutucu ne yazılacağını söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Yer tutucu ne yazılacağını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/combobox/say-what-to-type-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/combobox/say-what-to-type-yapma.png" alt="Yanlış: Yer tutucu alanın nasıl çalıştığını anlatıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yer tutucu alanın nasıl çalıştığını anlatıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Uzun cümle dar alanda kesilir. Kişiye gereken tek bilgi aradığı şeyin adıdır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/combobox/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/combobox/parcalar.png" alt="Combobox bileşeninin numaralı parçaları: 1 Etiket, 2 Alan, 3 Temizle, 4 Aç"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Etiket.** Neyin seçildiği. Hep görünür.
2. **Alan.** Yazdıkça liste süzülür. Seçince adı burada durur.
3. **Temizle.** Yalnızca doluyken görünür. İmleç alanda kalır.
4. **Aç.** Yazmadan bütün listeyi gösterir.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yan boşluk | Yazı | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **xs** | 32 px | 12 px | 8 px | 16 px |  |
| **sm** | 40 px | 14 px | 12 px | 16 px |  |
| **md** | 48 px | 16 px | 16 px | 18 px | Yetişkin |
| **lg** | 56 px | 16 px | 16 px | 18 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Türkçe harfler** | "istanbul", "İstanbul" ve "ISTANBUL" aynı satırı bulur. "isik" yazan "Işık" sonucunu alır. |
| **Sıra** | Önce yazılanla başlayanlar gelir, sonra içinde geçenler. |
| **Çok uzun liste** | Bir seferde yüz satır çizilir. Kalanı yazdıkça bulunur, listenin sonunda “Keep typing to see more.” yazar. |
| **Sunucudan gelen liste** | `onSearch` verilirse liste süzülmez, gelen seçenekler olduğu gibi görünür. Beklerken `loading` verin; eski sonuçlar durur. |
| **Yarım yazı** | Alandan çıkınca silinir ve son seçilen ad geri gelir. Yazıyı tamamen silmek seçimi de siler. |
| **Dar pencere** | Web’de liste alanın yanında kalır, yazılan yazı görünür. Native’de alttan bir panel gelir, arama panelin içindedir. |
| **Uzun metin** | Listedeki uzun ad alt satıra iner. Alanda tek satırda kalır ve yazdıkça kayar. |
| **Boş hâl** | Eşleşme yoksa “No match. Try fewer letters.” yazar ve okunur. Cümleyi `emptyMessage` değiştirir. |
| **Hata hâli** | `status="danger"` ile kırmızı kenar, ikon ve `message` birlikte gelir. Çocuk ekranında aynı işi sarı `not-yet` görür. Seçim silinmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Liste açılınca** | Alandan büyüyerek açılır, ok yukarı döner. Native’de panel alttan gelir. | `motion.open` `motion.sheet` `motion.fade` |
| **Bekleme bir saniyeyi geçince** | Web’de okun yerine dolan bir pati gelir. Native’de yazı panelde yazılır, pati de oradaki aramanın başındadır. | `motion.fade` |
| **Seçince** | Tik satıra basılır, liste geri çekilir. | `motion.check` `motion.close` |

{% tabs %}

{% tab title="React" %}

{% code title="combobox.css" %}
```css
/* Liste açılınca */
.combobox__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.combobox__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
}

.combobox__arrow {
  transition: transform var(--tg-motion-open);
}

.combobox[data-open] .combobox__arrow {
  transform: rotate(180deg);
}

/* Bekleme bir saniyeyi geçince */
.combobox {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Seçince */
.combobox__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
}

.combobox[data-closing] {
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
import { animate, fade, settleFrom, transition, transitions, useTokens } from '@tofygo/react-native';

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

// Bekleme bir saniyeyi geçince
<Animated.View style={animate([fade, t.motion.fade])} />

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

- Etiket bir addır: "School".
- Yer tutucu ne yazılacağını söyler: "Type a school name".
- Boş sonuç önce durumu, sonra adımı söyler.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *No match. Try the first word of the name.* | *No results found* |
| Yetişkin | *Type a school name* | *Search or select…* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> City, combo box, type a city
>
> 5 results
>
> İstanbul, 1 of 5
>
> No match. Try fewer letters.

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Yazmak</kbd> | Listeyi açar ve süzer. |
| <kbd>Aşağı ve yukarı ok</kbd> | Satırlarda gezer. Liste kapalıysa hepsini açar. |
| <kbd>Enter</kbd> | İşaretli satırı seçer. Hiçbir satır işaretli değilse seçim değişmez. |
| <kbd>Esc</kbd> | Listeyi kapatır, seçili ad geri gelir. |

- Yazarken imleç alandan ayrılmaz; gezilen satır yine okunur.
- Liste açıkken dışarı dokunmak yalnızca listeyi kapatır, alttaki butona basmaz.
- Native’de ok tuşu yoktur: okuyucu satırları sırayla gezer, panel kapatma butonuyla da kapanır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ComboboxExample.tsx" %}
```tsx
import { useEffect, useState } from 'react';
import { Combobox } from '@tofygo/react';

const schools = [
  { value: 'hill', label: 'Hill School', description: 'Ankara' },
  { value: 'river', label: 'River School', description: 'Istanbul' },
  { value: 'garden', label: 'Garden School', description: 'Izmir' },
];

/** Örnek: kendi sunucuna yapacağın istek burada durur. */
const ask = (text: string) => new Promise<typeof schools>((answer) => setTimeout(() => answer(schools.filter(({ label }) => label.toLowerCase().includes(text.toLowerCase()))), 600));

export default function Example() {
  const [school, setSchool] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [found, setFound] = useState({ text: '', options: schools });

  useEffect(() => {
    let current = true;
    // Her harfte değil, yazmaya ara verince sorulur.
    const wait = setTimeout(async () => {
      const options = await ask(text);
      if (current) setFound({ text, options });
    }, 250);
    return () => {
      current = false;
      clearTimeout(wait);
    };
  }, [text]);

  return (
    <Combobox
      label="School"
      placeholder="Type a school name"
      options={found.options}
      value={school}
      onChange={setSchool}
      onSearch={setText}
      loading={found.text !== text}
      emptyMessage="No match. Try the first word of the name."
    />
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ComboboxExample.tsx" %}
```tsx
import { useEffect, useState } from 'react';
import { Combobox } from '@tofygo/react-native';

const schools = [
  { value: 'hill', label: 'Hill School', description: 'Ankara' },
  { value: 'river', label: 'River School', description: 'Istanbul' },
  { value: 'garden', label: 'Garden School', description: 'Izmir' },
];

/** Örnek: kendi sunucuna yapacağın istek burada durur. */
const ask = (text: string) => new Promise<typeof schools>((answer) => setTimeout(() => answer(schools.filter(({ label }) => label.toLowerCase().includes(text.toLowerCase()))), 600));

export default function Example() {
  const [school, setSchool] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [found, setFound] = useState({ text: '', options: schools });

  useEffect(() => {
    let current = true;
    // Her harfte değil, yazmaya ara verince sorulur.
    const wait = setTimeout(async () => {
      const options = await ask(text);
      if (current) setFound({ text, options });
    }, 250);
    return () => {
      current = false;
      clearTimeout(wait);
    };
  }, [text]);

  return (
    <Combobox
      label="School"
      placeholder="Type a school name"
      options={found.options}
      value={school}
      onChange={setSchool}
      onSearch={setText}
      loading={found.text !== text}
      emptyMessage="No match. Try the first word of the name."
    />
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `options` (zorunlu) | `readonly ChoiceOption[]` |  | Seçenekler. `value` değişmez kimliktir, `label` ekranda görünür. İlk yüz eşleşme çizilir, gerisi yazınca bulunur. |
| `label` (zorunlu) | `string` |  | Alanın adı. Hep görünür; kaybolan yer tutucu etiketin yerine geçmez. |
| `value` | `string \| null` |  | Seçili seçeneğin değeri. Seçim yoksa `null`. |
| `defaultValue` | `string \| null` | `null` | İlk seçili değer. |
| `onChange` | `(value: string \| null) => void` |  | Seçim değişince değeriyle, silinince `null` ile çalışır. |
| `onSearch` | `(text: string) => void` |  | Yazdıkça. Liste sunucudan geliyorsa istek burada yapılır. |
| `loading` | `boolean` | `false` | Seçenekler beklenirken `true`. |
| `emptyMessage` | `string` |  | Sonuç yokken bir sonraki adım. |
| `placeholder` | `string` |  | Boş alandaki örnek. Etiketin yerine geçmez. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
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
| `ref` | `Ref<HTMLInputElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

Doğrudan okuduğu anlamsal değerler: `motion.open`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Select</strong></td><td>Bir listeden tek seçim; liste ancak dokununca açılır, ekranda az yer kaplar.</td><td><a href="select.md">select.md</a></td><td></td></tr><tr><td><strong>SearchField</strong></td><td>Bir listede ad ya da kelime aratır; yazdıkça sonuç gelir.</td><td><a href="search-field.md">search-field.md</a></td><td></td></tr><tr><td><strong>TagInput</strong></td><td>Yazarak eklenen kısa etiketler, yalnızca yetişkin ekranında.</td><td><a href="tag-input.md">tag-input.md</a></td><td></td></tr><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr></tbody></table>
