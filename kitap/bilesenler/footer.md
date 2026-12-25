---
description: "Tanıtım sayfasının ve ayarların sonu: bağlantı öbekleri, hak satırı ve markanın izi."
icon: compass
tone: success
keywords:
  - "Footer"
  - "sayfa sonu alt bilgi"
  - "Gezinme"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Footer

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Gezinme](grup-gezinme.md) | React ve React Native | Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=footer--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=footer--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 6 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/footer--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Web sayfasının en altında bir kez.
- Uygulamada ayarların sonunda: hukuk metinleri ve sürüm.
- Dil ve tema seçiminin sayfada başka yeri yoksa burada durur.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Uygulamanın ana ekranları arasında geçmek için: [NavigationBar](navigation-bar.md)
- Ekranın altındaki ana buton için: [ActionBar](action-bar.md)
- Çocuğun ekranında. Çocuk dışarı çıkan bağlantı görmez: [ParentGate](parent-gate.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/footer/say-where-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/footer/say-where-yap.png" alt="Yap: Bağlantılar gittikleri yeri söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Bağlantılar gittikleri yeri söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/footer/say-where-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/footer/say-where-yapma.png" alt="Yapma: &quot;Click here&quot; ve &quot;More&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** "Click here" ve "More" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu bağlantıları tek tek listeler. "More" orada hiçbir şey söylemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/footer/group-them-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/footer/group-them-yap.png" alt="Yap: İki başlık, altında ikişer bağlantı."></picture></figure>

{% hint style="success" %}
**Yap.** İki başlık, altında ikişer bağlantı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/footer/group-them-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/footer/group-them-yapma.png" alt="Yapma: Altı bağlantı tek başlığın altında."></picture></figure>

{% hint style="danger" %}
**Yapma.** Altı bağlantı tek başlığın altında.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi önce kendine ait başlığı bulur, sonra bağlantıyı. Başlıksız listenin tamamını okur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/footer/no-main-button-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/footer/no-main-button-yap.png" alt="Yap: Hak satırının yanında dil seçimi var."></picture></figure>

{% hint style="success" %}
**Yap.** Hak satırının yanında dil seçimi var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/footer/no-main-button-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/footer/no-main-button-yapma.png" alt="Yapma: Hak satırının yanında ana buton var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Hak satırının yanında ana buton var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekranda tek ana buton olur ve o içeriğin yanındadır. Buraya inen kişi bilgi arar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/footer/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/footer/parcalar.png" alt="Footer bileşeninin numaralı parçaları: 1 Logo, 2 Öbek, 3 Ek parça, 4 Hak satırı"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Logo.** Tek renktir, `logo` ile gelir. Geniş kapta yan sütunun üstündedir.
2. **Öbek.** Başlığı ve bağlantıları. Ekran okuyucuda adıyla bir gezinme bölgesidir.
3. **Ek parça.** `LanguageSwitch`, `ThemeSwitch`. İsteğe bağlı.
4. **Hak satırı.** Yıl ve sürüm. En küçük yazıdır, izin üstüne binmez.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | Öbekler alt alta iner. İz sağ alt köşeden taşar, hak satırı yanında durur. |
| **Orta kap** | Öbekler iki sütundur, geniş yazıda teke iner. Bir sütun en az 200 px kalır. |
| **Geniş kap** | 840 px ve üstünde logo ile iz yan sütuna geçer. İçerik 1280 px genişlikte durur, zemin kenara gider. |
| **Uzun metin** | Bağlantı ve başlık alt satıra iner. Hak satırı izin yanına sığmazsa üstüne çıkar. |
| **Boş hâl** | Verilmeyen parçanın yeri kalmaz. Yalnızca hak satırı verilirse logo ve iz onunla durur. |
| **Hata hâli** | Yoktur: bu alan yalnızca bağlantı taşır. Açılmayan sayfayı gidilen ekran anlatır. |
| **Amblemsiz marka** | İz çizilmez, ona ayrılan yer de kalmaz. Logo da yoksa öbekler bütün eni alır. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Öbeğin başlığı kime ait olduğunu söyler: "For parents".
- Bağlantı en çok üç kelime. Fiil gerekmez.
- Hak satırında yıl ve sürüm durur, tanıtım cümlesi durmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Privacy notice* | *Click here to read our privacy notice* |
| Yetişkin | *© 2026. Version 1.4* | *Made with love for curious minds* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> For parents, navigation
>
> For parents, heading level 2
>
> Privacy notice, link
>
> Source code (opens in a new tab), link

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Bağlantıları öbek öbek gezer, sonra ek parçaya geçer. |
| <kbd>Enter</kbd> | Bağlantıyı açar. |

- Web'de `footer` öğesidir: ekran okuyucu "content information" der.
- İz süstür, okunmaz. Zorunlu renk modunda çizilmez.
- Bağlantının dokunma alanı 48 px, iki bağlantının arası 8 pikseldir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="FooterExample.tsx" %}
```tsx
import { useState } from 'react';
import { Footer, Heading, LanguageSwitch, Stack, Text } from '@tofygo/react';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'tr', name: 'Türkçe' },
];

export default function Example() {
  const [page, setPage] = useState('Settings');
  const [language, setLanguage] = useState('en');
  const link = (label: string) => ({ label, href: `#${label}`, onPress: () => setPage(label) });
  return (
    <Stack gap="xl" align="stretch">
      <Stack gap="xs">
        <Heading level={1}>{page}</Heading>
        <Text>Pick a link below.</Text>
      </Stack>
      <Footer
        logo
        groups={[
          { title: 'For parents', links: [link('Privacy notice'), link('Help')] },
          { title: 'For schools', links: [link('Class reports'), link('Word lists')] },
        ]}
        legal="© 2026. Version 1.4"
      >
        <LanguageSwitch languages={languages} value={language} onChange={setLanguage} />
      </Footer>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="FooterExample.tsx" %}
```tsx
import { useState } from 'react';
import { Footer, Heading, LanguageSwitch, Stack, Text } from '@tofygo/react-native';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'tr', name: 'Türkçe' },
];

export default function Example() {
  const [page, setPage] = useState('Settings');
  const [language, setLanguage] = useState('en');
  const link = (label: string) => ({ label, href: `#${label}`, onPress: () => setPage(label) });
  return (
    <Stack gap="xl" align="stretch">
      <Stack gap="xs">
        <Heading level={1}>{page}</Heading>
        <Text>Pick a link below.</Text>
      </Stack>
      <Footer
        logo
        groups={[
          { title: 'For parents', links: [link('Privacy notice'), link('Help')] },
          { title: 'For schools', links: [link('Class reports'), link('Word lists')] },
        ]}
        legal="© 2026. Version 1.4"
      >
        <LanguageSwitch languages={languages} value={language} onChange={setLanguage} />
      </Footer>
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
| `groups` | `readonly FooterGroup[]` | `[]` | Bağlantı öbekleri. Dar kapta alt alta iner. |
| `legal` | `TextContent` |  | Hak satırı ve sürüm: "© 2026, version 1.4". |
| `children` | `ReactNode` |  | Hak satırının yanında duran parça: LanguageSwitch, ThemeSwitch. |
| `logo` | `boolean` |  | Bağlantıların yanına logoyu koyar. Dar kapta logo üstte durur. |

### FooterGroup

Başlığıyla bir bağlantı öbeği.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `title` (zorunlu) | `string` |  | Öbeğin başlığı: "For schools". |
| `links` (zorunlu) | `readonly FooterLink[]` |  | Bağlantılar. |

### FooterLink

Sayfanın altındaki bir bağlantı.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `label` (zorunlu) | `string` |  | Nereye gittiği: "Privacy notice". |
| `href` | `string` |  | Web'de adres. |
| `onPress` | `() => void` |  | Uygulama içi geçiş. |
| `external` | `boolean` |  | Uygulamanın dışına çıkar. Çocuğun gördüğü sayfada ParentGate arkasında durur. |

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

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Footer okur: 18 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `footer.gap` | 48 px | `space.xl` |
| `footer.group` | 200 px | `ref.size.200` |
| `footer.legal.basis` | 128 px | `ref.size.128` |
| `footer.legal.type` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `footer.link` | Atkinson Hyperlegible Next 400, 18/1.5 | `type.body` |
| `footer.link-gap` | 8 px | `offset.touch` |
| `footer.padding.block` | 48 px | `space.xl` |
| `footer.padding.inline.narrow` | 24 px | `space.md` |
| `footer.padding.inline.wide` | 32 px | `space.lg` |
| `footer.print.color` | açık `#d7cbf7`, koyu `#3a2462` | `tone.calm.emblem` |
| `footer.print.narrow` | 240 px | `ref.size.240` |
| `footer.print.wide` | 400 px | `ref.size.400` |
| `footer.side` | 240 px | `ref.size.240` |
| `footer.title-gap` | 4 px | `inner.xs` |
| `footer.width` | 1280 px | `size.content.wide` |
| `grid.item.sm` | 160 px | `ref.size.160` |
| `link.type` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `logo.height.md` | 48 px | `ref.size.48` |

</details>

Doğrudan okuduğu anlamsal değerler: `size.control.md` `space.sm` `space.md` `tilt.emblem`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>NavigationBar</strong></td><td>Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.</td><td><a href="navigation-bar.md">navigation-bar.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş.</td><td><a href="page-header.md">page-header.md</a></td><td></td></tr><tr><td><strong>Link</strong></td><td>Başka bir sayfaya ya da belgeye götürür.</td><td><a href="link.md">link.md</a></td><td></td></tr><tr><td><strong>LanguageSwitch</strong></td><td>Arayüzün dilini değiştirir; üç dile kadar hepsi görünür, fazlası listededir.</td><td><a href="language-switch.md">language-switch.md</a></td><td></td></tr><tr><td><strong>ThemeSwitch</strong></td><td>Açık, koyu ya da cihazın ayarı; yetişkinin ayarlar ekranında durur.</td><td><a href="theme-switch.md">theme-switch.md</a></td><td></td></tr></tbody></table>
