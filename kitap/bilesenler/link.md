---
description: "Başka bir sayfaya ya da belgeye götürür."
icon: hand-pointer
tone: accent
keywords:
  - "Link"
  - "bağlantı"
  - "Eylem"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Link

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Eylem](grup-eylem.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=link--in-sentence&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=link--in-sentence&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/link--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Cümlenin içinde adı geçen bir sayfayı açmak için.
- Yardım ya da gizlilik metni gibi ikinci derece bir sayfaya götürmek için.
- Yetişkin ekranında uygulamanın dışındaki bir adrese çıkmak için.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Bir iş yapıyorsa: kaydetmek, göndermek, başlatmak: [Button](button.md)
- Satırın tamamı bir sayfaya gidiyorsa: [ListItem](list-item.md)
- Uygulamanın ana sayfaları arasında geçiliyorsa: [NavigationBar](navigation-bar.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/link/say-where-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/link/say-where-yap.png" alt="Yap: Yazı gittiği yerin adı."></picture></figure>

{% hint style="success" %}
**Yap.** Yazı gittiği yerin adı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/link/say-where-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/link/say-where-yapma.png" alt="Yapma: Yazı yalnızca &quot;click here&quot; diyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yazı yalnızca "click here" diyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu bağlantıları ayrı bir liste olarak da okur. O listede üç kez "click here" duyan kişi hiçbirini ayıramaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/link/place-not-job-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/link/place-not-job-yap.png" alt="Yap: Bağlantı götürüyor, buton iş yapıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Bağlantı götürüyor, buton iş yapıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/link/place-not-job-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/link/place-not-job-yapma.png" alt="Yapma: Kaydetme işi bağlantı olarak duruyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Kaydetme işi bağlantı olarak duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Altı çizili yazı "başka bir yere gidersin" der. Oradan geri dönülür, kaydetmek ise geri dönülecek bir yer değildir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/link/one-in-sentence-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/link/one-in-sentence-yap.png" alt="Yap: Cümlede tek bağlantı var."></picture></figure>

{% hint style="success" %}
**Yap.** Cümlede tek bağlantı var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/link/one-in-sentence-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/link/one-in-sentence-yapma.png" alt="Yapma: Cümlenin yarısı bağlantı."></picture></figure>

{% hint style="danger" %}
**Yapma.** Cümlenin yarısı bağlantı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yeni okuyan çocuk kelimeleri tek tek çözer. Her altı çizili kelime onu durdurup seçim yaptırır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/link/inside-only-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/link/inside-only-yap.png" alt="Yap: Çocuk ekranı uygulamanın içinde kalıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Çocuk ekranı uygulamanın içinde kalıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/link/inside-only-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/link/inside-only-yapma.png" alt="Yapma: Çocuk ekranından bir web sitesine çıkılıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Çocuk ekranından bir web sitesine çıkılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Dışarıda ne göründüğünü biz denetleyemeyiz. Dış bağlantı ebeveyn kapısının arkasındadır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/link/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/link/parcalar.png" alt="Link bileşeninin numaralı parçaları: 1 Yazı, 2 Dışarı oku"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Yazı.** Nereye gittiğini söyler. Altı hep çizilidir.
2. **Dışarı oku.** Yalnızca uygulamanın dışına çıkan bağlantıda görünür.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Cümlenin içinde** | Yazının boyunu ve satır aralığını cümleden alır. Uzun bağlantı alt satıra iner. |
| **Tek başına** | `standalone` verilince 48 px dokunma alanı alır. Yazısı çevresiyle aynı hizada kalır. |
| **Uygulamanın dışı** | `https:` ya da `mailto:` ile başlayan adres dışarı sayılır, `external` yazılmasa da. Web'de yeni sekmede, native'de cihazın tarayıcısında açılır. |
| **Çocuk ekranı** | Dışarı çıkan bağlantı açılmaz, yalnızca yazısı görünür. Geliştirici konsolda bir uyarı görür. |
| **Uygulama içi geçiş** | Web'de `href` ve `onPress` birlikte verilir: sayfa yenilenmez, Ctrl ile basınca yeni sekme açılır. Native'de `onPress` yeter. |
| **Ziyaret edilmiş** | Web'de bir belgeye giden bağlantı, açıldıktan sonra yardımcı yazının rengini alır. Uygulama içi geçişte renk değişmez. |
| **İki platformun farkı** | Alt çizginin kalınlığını native'de sistem verir. Orada cümlenin dışındaki bağlantıya hep `standalone` yazılır. |
| **Dar kap** | Cümleyle birlikte alt satıra iner. `standalone` bağlantı da kabından taşmaz. |
| **Uzun metin** | İki satıra bölünür, alt çizgi iki satırda da sürer. |
| **Boş hâl** | Yoktur: bağlantının yazısı gideceği yeri söyler. Yazısız bağlantı olmaz. |
| **Silme sayfası** | `tone="danger"` silme sayfasına götüren bağlantıdır, başında ikonuyla gelir. Silmenin kendisi orada butonla yapılır. Yalnızca yetişkin ekranında durur. |
| **Hata hâli** | Bağlantı hatayı göstermez. Açılmayan sayfanın nedenini gidilen ekran söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Tek başına duran bağlantıya basınca** | Yazının arkasında bir ton belirir, bırakınca yavaşça silinir. Yazı yerinden oynamaz. | `motion.press-in` `motion.trace` |

{% tabs %}

{% tab title="React" %}

{% code title="link.css" %}
```css
/* Tek başına duran bağlantıya basınca */
.link__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.link:active .link__tone {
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
import { transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Tek başına duran bağlantıya basınca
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

- Gittiği yerin adını söyler: "My Passport", "Privacy notice".
- Sayfanın başlığıyla aynı kelimeleri kullanır.
- Adresin kendisi yazılmaz.
- "Click here", "more" ve "link" tek başına yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *See all my stamps* | *Click here!* |
| Çocuk | *My Passport* | *More* |
| Yetişkin | *Privacy notice* | *Read this link* |
| Yetişkin | *Contact us* | *https://example.com/contact* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> My Passport, link
>
> Privacy notice (opens in a new tab), link

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Bağlantıya gelir. |
| <kbd>Enter</kbd> | Açar. |

- Altı çizgi kaldırılmaz: bağlantıyı renkten başka bir şey de göstermeli.
- Cümlenin içindeki bağlantı 48 px kuralının dışındadır, satır aralığını bozardı. Önemli bir sayfaya giden bağlantı tek başına durur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="LinkExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, Heading, Link, Stack, Text } from '@tofygo/react';

export default function Example() {
  const [page, setPage] = useState<'home' | 'passport'>('home');

  if (page === 'passport')
    return (
      <Card>
        <Stack gap="xs">
          <Heading level={2}>My Passport</Heading>
          <Text>Two stamps so far.</Text>
          <Link standalone href="#home" onPress={() => setPage('home')}>
            Back to the map
          </Link>
        </Stack>
      </Card>
    );

  return (
    <Card>
      <Stack gap="xs">
        <Heading level={2}>The map</Heading>
        <Text>
          Your stamps live in{' '}
          <Link href="#passport" onPress={() => setPage('passport')}>
            My Passport
          </Link>
          .
        </Text>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="LinkExample.tsx" %}
```tsx
import { useState } from 'react';
import { Card, Heading, Link, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const [page, setPage] = useState<'home' | 'passport'>('home');

  if (page === 'passport')
    return (
      <Card>
        <Stack gap="xs">
          <Heading level={2}>My Passport</Heading>
          <Text>Two stamps so far.</Text>
          <Link standalone href="#home" onPress={() => setPage('home')}>
            Back to the map
          </Link>
        </Stack>
      </Card>
    );

  return (
    <Card>
      <Stack gap="xs">
        <Heading level={2}>The map</Heading>
        <Text>
          Your stamps live in{' '}
          <Link href="#passport" onPress={() => setPage('passport')}>
            My Passport
          </Link>
          .
        </Text>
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
| `children` (zorunlu) | `TextContent` |  | Nereye gittiğini söyler: "Privacy notice". "Click here" yazılmaz. |
| `href` | `string` |  | Web'de adres. |
| `onPress` | `() => void` |  | Uygulama içi geçiş. Web'de `href` ile birlikte verilirse sayfa yenilenmez. |
| `tone` | `'default' \| 'danger'` | `'default'` | `danger` geri alınamayan işe götürür: ikonuyla durur, ne silineceğini söyler. Yalnızca yetişkin ekranında. |
| `icon` | `IconData` |  | Yazının önündeki ikon. |
| `external` | `boolean` | `isOutside(href)` | Uygulamanın dışına çıkar: ok ikonu ve ekran okuyucuya bilgi eklenir. Yalnızca ParentGate arkasında. Yalnızca yetişkin ekranında. |
| `standalone` | `boolean` |  | Cümlenin içinde değil, tek başına durur: 48 px dokunma alanı alır. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `accessibilityLabel` | `string` |  | Ekran okuyucunun söylediği ad. Verilmezse görünen yazı okunur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLAnchorElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<TextStyle>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Link okur: 16 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `link.gap` | 4 px | `inner.xs` |
| `link.height` | 48 px | `size.touch` |
| `link.icon-drop` | 4 px | `ref.size.4` |
| `link.icon-size` | 20 px | `ref.size.20` |
| `link.padding` | 8 px | `space.xs` |
| `link.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `link.radius.inline` | 4 px | `radius.inline` |
| `link.radius.standalone` | 14 px | `radius.control.sm` |
| `link.text.danger` | açık `#a31c2f`, koyu `#ff8e93` | `text.danger` |
| `link.text.default` | açık `#7345c4`, koyu `#d7cbf7` | `text.link` |
| `link.text.pressed` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `link.text.visited` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `link.type` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `link.underline.default` | 2 px | `ref.size.2` |
| `link.underline.hover` | 3 px | `ref.size.3` |
| `link.underline.offset` | 4 px | `ref.size.4` |

</details>

Doğrudan okuduğu anlamsal değerler: `size.icon.sm`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="button.md">button.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr><tr><td><strong>NavigationBar</strong></td><td>Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.</td><td><a href="navigation-bar.md">navigation-bar.md</a></td><td></td></tr><tr><td><strong>ParentGate</strong></td><td>Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere.</td><td><a href="parent-gate.md">parent-gate.md</a></td><td></td></tr></tbody></table>
