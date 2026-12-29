---
description: "Başlıkları alt alta duran, istenen bölümü yerinde açılan içerik."
icon: table
tone: notice
keywords:
  - "Accordion"
  - "akordeon açılır bölümler sorular ve cevaplar"
  - "faq expand collapse sections"
  - "Veri ve içerik"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Accordion

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 7 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/accordion--belge) |

## Ne zaman kullanılır

- Okuyan bütün bölümleri değil, birini arıyorsa: sorular ve yanıtlar.
- Bölümlerin adları tek başına anlaşılıyorsa.
- Uzun bir ayar sayfası bölümlere ayrılacaksa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=accordion--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=accordion--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Tek bir parça açılacaksa: [Collapsible](collapsible.md)
- Bölümler arasında sık sık gidip gelinecekse: [Tabs](tabs.md)
- Herkes hepsini okuyacaksa: [Heading](heading.md)
- Satıra basınca başka ekrana gidilecekse: [ListItem](list-item.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/accordion/clear-names-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/accordion/clear-names-yap.png" alt="Doğru: Başlık sorunun kendisi."></picture></figure>

{% hint style="success" %}
**Doğru.** Başlık sorunun kendisi.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/accordion/clear-names-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/accordion/clear-names-yapma.png" alt="Yanlış: Başlıklar &quot;Part 1&quot;, &quot;Part 2&quot;."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Başlıklar "Part 1", "Part 2".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Başlık içeriği tahmin ettirmezse okuyan her bölümü tek tek açar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/accordion/not-steps-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/accordion/not-steps-yap.png" alt="Doğru: Yapılacak işler ekranda sırayla duruyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Yapılacak işler ekranda sırayla duruyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/accordion/not-steps-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/accordion/not-steps-yapma.png" alt="Yanlış: Yapılacak işler kapalı bölümlerde."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yapılacak işler kapalı bölümlerde.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kapalı bölüm atlanır. Sırayla yapılan iş görünür olmalı.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/accordion/flat-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/accordion/flat-yap.png" alt="Doğru: Bölümün içinde yalnızca içerik var."></picture></figure>

{% hint style="success" %}
**Doğru.** Bölümün içinde yalnızca içerik var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/accordion/flat-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/accordion/flat-yapma.png" alt="Yanlış: Bölümün içinde bir Accordion daha var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Bölümün içinde bir Accordion daha var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** İç içe açılan kutularda okuyan nerede olduğunu yitirir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/accordion/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/accordion/parcalar.png" alt="Accordion bileşeninin numaralı parçaları: 1 İkon, 2 Bölümün adı, 3 Ok, 4 İçerik"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **İkon.** İsteğe bağlı. Varsa bütün bölümlerde vardır.
2. **Bölümün adı.** Bir soru ya da ad. Aynı zamanda sayfanın başlığıdır.
3. **Ok.** Bölüm açılınca yukarı döner.
4. **İçerik.** Satırın altında açılır, altındakileri iter.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Köşe | Yazı | Ara | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **md** | 48 px | 16 px | 18 px kalın | 12 px | Her ekranda |
| **lg** | 56 px | 16 px | 20 px kalın, yetişkinde 18 px kalın | 16 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Kaç bölüm** | Bir bölüm açılınca öbürü kapanır. `multiple` ile hepsi açık kalabilir. |
| **Uzun başlık** | Kesilmez, ok yerinde kalır ve yazı alt satıra iner. Kelime bölünmez, sığana kadar küçülür. |
| **Arama** | Kapalı yazı tarayıcının sayfada aramasıyla bulunur ve bölümü kendiliğinden açılır. |
| **Kapanınca** | İçine yazılan silinmez, yeniden açılınca yerindedir. Formda hatalı alan kapalı bölümdeyse form bölümü kendisi açar. |
| **Başlık düzeyi** | Bölüm adları web’de gerçek başlıktır. `level` sayfanın başlık sırasına göre verilir. |
| **Boylar** | Çocuk ekranında `lg`, yetişkin ekranında `md`. Satır yüksekliği aynı boydaki butonla aynıdır. |
| **Dar kap** | Kabını doldurur. Başlık kalan yere sarılır, ok sonda kalır. |
| **Boş hâl** | Yoktur: içeriği olmayan bölüm listeye konmaz. |
| **Hata hâli** | Bölümün hata hâli yoktur. Gelemeyen içeriğin yerine bölümün içine `Alert` konur. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Bölüm açılınca** | Ok döner, içerik belirir. Yükseklik canlanmaz. | `motion.open` `motion.fade` |
| **Basınca** | Satır bir ton koyulaşır, yerinden oynamaz. | `motion.press-in` `motion.trace` |
| **Azaltılmış harekette** | Ok doğrudan döner, içerik yine belirir. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="accordion.css" %}
```css
/* Bölüm açılınca */
.accordion__arrow {
  transition: transform var(--tg-motion-open);
}

.accordion[data-open] .accordion__arrow {
  transform: rotate(180deg);
}

.accordion__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Basınca */
.accordion__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.accordion:active .accordion__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}

/* Azaltılmış harekette */
.accordion {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Bölüm açılınca
<Animated.View
  style={[
    { transform: [{ rotate: open ? '180deg' : '0deg' }] },
    transition(t.motion.open, 'transform'),
  ]}
/>

<Animated.View style={animate([fade, t.motion.fade])} />

// Basınca
<Animated.View
  style={[
    { opacity: pressed ? 1 : 0 },
    transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity'),
  ]}
/>

// Azaltılmış harekette
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Başlık okuyanın sorusudur: "How do I get a stamp?"
- Yanıt ilk cümlededir.
- Başlıklar aynı kalıptadır: hepsi soru ya da hepsi ad.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *How do I get a stamp?* | *Stamp rules and conditions* |
| Yetişkin | *Ses kaydı nerede durur?* | *Gizlilik ve diğer konular hakkında* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> How do I get a stamp?, heading level 3, button, expanded
>
> Can I stop early?, button, collapsed

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Sıradaki bölüme ya da açık bölümün içeriğine geçer. |
| <kbd>Enter ya da Boşluk</kbd> | Bölümü açar ve kapatır. |

- Kapalı bölümün içindekilere Tab ile girilmez.
- Kapatılmış bölümün butonu odak alır ve "dimmed" diye okunur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="AccordionExample.tsx" %}
```tsx
import { Accordion, Card } from '@tofygo/react';

const questions = [
  { id: 'task', title: 'What is a task?', content: 'One small job. You read, listen, speak or write.' },
  { id: 'stamp', title: 'How do I get a stamp?', content: 'Fill the paw. Each city gives one stamp.' },
  { id: 'day', title: 'Can I stop early?', content: 'Yes. Tofy keeps your place.' },
];

export default function Example() {
  return (
    <Card>
      <Accordion items={questions} defaultValue={['task']} />
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="AccordionExample.tsx" %}
```tsx
import { Accordion, Card } from '@tofygo/react-native';

const questions = [
  { id: 'task', title: 'What is a task?', content: 'One small job. You read, listen, speak or write.' },
  { id: 'stamp', title: 'How do I get a stamp?', content: 'Fill the paw. Each city gives one stamp.' },
  { id: 'day', title: 'Can I stop early?', content: 'Yes. Tofy keeps your place.' },
];

export default function Example() {
  return (
    <Card>
      <Accordion items={questions} defaultValue={['task']} />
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
| `items` (zorunlu) | `readonly { id: string; title: string; content: ReactNode; icon?: IconData \| undefined; disabled?: boolean \| undefined }[]` |  | Bölümler: kimlik, başlık ve içerik. |
| `multiple` | `boolean` |  | Aynı anda birden çok bölüm açık kalabilir. |
| `value` | `readonly string[]` |  | Açık bölümler. |
| `defaultValue` | `readonly string[]` |  | İlk açılışta açık duran bölümlerin kimlikleri. |
| `onChange` | `(ids: string[]) => void` |  | Açık bölümler değişince kimlikleriyle çalışır. |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `3` | Yalnızca web'de etkilidir: bölüm adlarının başlık düzeyi. Telefonda başlığın düzeyi yoktur. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLDivElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Accordion okur: 17 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `accordion.arrow` | açık `#5f5180`, koyu `#d7cbf7` | `icon.soft` |
| `accordion.bleed` | 12 px | `inner.md` |
| `accordion.content-gap` | 16 px | `space.sm` |
| `accordion.gap.md` | 12 px | `inner.md` |
| `accordion.gap.lg` | 16 px | `space.sm` |
| `accordion.height.md` | 48 px | `size.control.md` |
| `accordion.height.lg` | 56 px | `size.control.lg` |
| `accordion.icon.default` | açık `#8350da`, koyu `#b596e9` | `icon.primary` |
| `accordion.line` | açık `#d7cbf7`, koyu `#5b4386` | `border.divider` |
| `accordion.padding-block` | 8 px | `inner.sm` |
| `accordion.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `accordion.radius` | 16 px | `radius.inner` |
| `accordion.row-gap` | 4 px | `inner.xs` |
| `accordion.text.default` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `accordion.text.disabled` | açık `#5f5180`, koyu `#b596e9` | `text.disabled` |
| `accordion.title.md` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `accordion.title.lg` | çocuk Atkinson Hyperlegible Next 700, 20/1.3, yetişkin Atkinson Hyperlegible Next 700, 18/1.3 | `type.question` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.divider` `size.icon.sm`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Collapsible</strong></td><td>İçeriğin devamını yerinde açan tek buton.</td><td><a href="collapsible.md">collapsible.md</a></td><td></td></tr><tr><td><strong>Tabs</strong></td><td>Aynı ekranın bölümleri arasında, ekrandan ayrılmadan geçiş.</td><td><a href="tabs.md">tabs.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="heading.md">heading.md</a></td><td></td></tr></tbody></table>
