---
description: "Klavyeyle gelen kişiyi menüyü atlayıp doğrudan içeriğe götüren, yalnızca web’de bulunan bağlantı."
icon: compass
tone: success
keywords:
  - "SkipLink"
  - "içeriğe geç atlama bağlantısı"
  - "Gezinme"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# SkipLink

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Gezinme](grup-gezinme.md) | Yalnızca React | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=skip-link--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 2 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/skip-link--belge)

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Her web sayfasında, gövdenin ilk öğesi olarak.
- İçerikten önce menü, arama ya da üst çubuk varsa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Uygulamada: ekran okuyucu başlıktan başlığa kendisi atlar: [PageHeader](page-header.md)
- Sayfanın içinde bir bölüme gidilecekse: [Link](link.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skip-link/first-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skip-link/first-yap.png" alt="Yap: Sayfadaki ilk Tab durağı."></picture></figure>

{% hint style="success" %}
**Yap.** Sayfadaki ilk Tab durağı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skip-link/first-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skip-link/first-yapma.png" alt="Yapma: Menüden sonra geliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Menüden sonra geliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Menüden sonra gelen bağlantı atlanacak hiçbir şey bırakmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skip-link/visible-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skip-link/visible-yap.png" alt="Yap: Odak gelince görünüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Odak gelince görünüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skip-link/visible-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skip-link/visible-yapma.png" alt="Yapma: Odak gelse de görünmüyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Odak gelse de görünmüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Klavye kullanan herkes görmüyor değildir. Görünmeyen durak, odak kayboldu sandırır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skip-link/where-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skip-link/where-yap.png" alt="Yap: Nereye gideceğini söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Nereye gideceğini söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skip-link/where-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skip-link/where-yapma.png" alt="Yapma: Yalnızca &quot;Skip&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yalnızca "Skip" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi neyi atladığını ve nereye vardığını bilmek ister.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/skip-link/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/skip-link/parcalar.png" alt="SkipLink bileşeninin numaralı parçaları: 1 Bağlantı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Bağlantı.** Ekranın üstünde saklı durur, yalnızca klavyeyle gelince görünür.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Hedef** | `href` ana içeriğin kimliğidir: `#content`. Hedef odak alamıyorsa bileşen onu odaklanır yapar. |
| **Adres** | Adres çubuğu değişmez. Sayfaları `#` ile gezen uygulamada da çalışır. |
| **Dar kap** | Yazısı kadar geniştir, dar pencerede kenardan taşmaz. |
| **Uzun metin** | Yazı kısadır: “Skip to content”. Çeviride uzarsa alt satıra iner. |
| **Boş hâl** | Yoktur: odak gelene kadar görünmez ve yer kaplamaz. |
| **Hata hâli** | `href` sayfada olmayan bir yeri gösterirse odak taşınmaz. Bu yüzden hedef her sayfada bulunmalı. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Tab ile gelince ve gidince** | Ekranın üstünden iner ve belirir. Odak gidince aynı yoldan döner. | `motion.open` `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="skip-link.css" %}
```css
/* Tab ile gelince ve gidince */
.skip-link__panel {
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: translateY(calc(var(--tg-offset-enter) * -1));
  }
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Fiille başlar ve varılan yeri söyler.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Skip to content* | *Skip* |
| Yetişkin | *Skip to the report* | *Click here to jump* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Skip to content, link

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Sayfa açılınca ilk buraya gelir, bağlantı görünür. |
| <kbd>Enter</kbd> | Odağı içeriğe taşır. Sonraki Tab içerikteki ilk öğeye gider. |

- `display: none` ile saklanmaz: Tab onu bulamazdı.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="SkipLinkExample.tsx" %}
```tsx
import { Heading, SkipLink, Stack, Text } from '@tofygo/react';

export default function Example() {
  return (
    <>
      <SkipLink href="#content" />
      <Stack as="main" id="content" gap="sm">
        <Heading level={1}>My passport</Heading>
        <Text>Press Tab to see the link.</Text>
      </Stack>
    </>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `href` (zorunlu) | `string` |  | İçeriğin kimliği: "#main". |
| `children` | `string` |  | Verilmezse "Skip to content". |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLAnchorElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>SkipLink okur: 7 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `skip-link.fill` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `skip-link.height` | 56 px | `size.control.lg` |
| `skip-link.inset` | 16 px | `space.sm` |
| `skip-link.padding` | 24 px | `space.md` |
| `skip-link.radius` | 20 px | `radius.control.lg` |
| `skip-link.text` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `skip-link.type` | Atkinson Hyperlegible Next 700, 20/1.2 | `type.control.lg` |

</details>

Doğrudan okuduğu anlamsal değerler: `layer.skip-link` `line-width.control` `motion.fade` `motion.open`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş.</td><td><a href="page-header.md">page-header.md</a></td><td></td></tr><tr><td><strong>NavigationBar</strong></td><td>Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.</td><td><a href="navigation-bar.md">navigation-bar.md</a></td><td></td></tr><tr><td><strong>Link</strong></td><td>Başka bir sayfaya ya da belgeye götürür.</td><td><a href="link.md">link.md</a></td><td></td></tr></tbody></table>
