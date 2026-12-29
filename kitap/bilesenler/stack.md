---
description: "Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer."
icon: align-left
tone: record
keywords:
  - "Stack"
  - "dizi sütun satır aralık boşluk yerleşim"
  - "flex row column layout spacing gap vstack hstack box"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Stack

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 4 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/stack--belge) |

## Ne zaman kullanılır

- Bir ekranın ya da kartın içini dizmek için.
- İkon ile yazıyı, iki butonu yan yana koymak için.
- Dar kapta alt alta, geniş kapta yan yana duracak parçalar için.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=stack--vertical&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=stack--vertical&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Aynı genişlikte kutular satırlara bölünecekse: [Grid](grid.md)
- Liste ile ayrıntısı yan yana duracaksa: [SplitView](split-view.md)
- Ekranın altındaki ana iş dizilecekse: [ActionBar](action-bar.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stack/near-means-related-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stack/near-means-related-yap.png" alt="Doğru: Ad ile açıklaması yakın, iki grup uzak."></picture></figure>

{% hint style="success" %}
**Doğru.** Ad ile açıklaması yakın, iki grup uzak.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stack/near-means-related-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stack/near-means-related-yapma.png" alt="Yanlış: Bütün satırların arası aynı."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Bütün satırların arası aynı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Boşluk neyin neye ait olduğunu söyler. Hepsi eşitse okuyan satırları kendisi eşleştirir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stack/wrap-buttons-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stack/wrap-buttons-yap.png" alt="Doğru: Sığmayan buton alt satıra iniyor: `wrap`."></picture></figure>

{% hint style="success" %}
**Doğru.** Sığmayan buton alt satıra iniyor: `wrap`.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stack/wrap-buttons-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stack/wrap-buttons-yapma.png" alt="Yanlış: Butonlar sıkışmış, yazıları bölünmüş."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Butonlar sıkışmış, yazıları bölünmüş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Türkçe yazı çoğu zaman İngilizcesinden uzundur. Dar telefonda buton okunur kalmalı.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stack/targets-apart-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stack/targets-apart-yap.png" alt="Doğru: Butonların arası 16 px."></picture></figure>

{% hint style="success" %}
**Doğru.** Butonların arası 16 px.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stack/targets-apart-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stack/targets-apart-yapma.png" alt="Yanlış: Butonlar birbirine değiyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Butonlar birbirine değiyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Küçük parmak komşu butona basar. Dokunma hedeflerinin arası en az 8 px’tir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stack/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stack/parcalar.png" alt="Stack bileşeninin numaralı parçaları: 1 Dizi"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Dizi.** Kendisi görünmez. Yalnızca yönü, boşluğu ve hizayı verir.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dar kap** | `horizontalFrom` verilirse kap o genişliğe gelene kadar parçalar alt alta durur. |
| **Boşluklar** | Yalnızca ölçekteki adlar: xs 8, sm 16, md 24, lg 32, xl 48, 2xl 64 px. |
| **Uzun yazı** | Yan yana dizide yazı kalan yere sarılır, satırı taşırmaz. |
| **Yan yana** | Yazı alanı, liste ve kart boş yeri alır. Yer daralınca önce onlar küçülür; butonun yazısı en son bölünür. |
| **Kalan yer** | `grow` alan parça boş yeri doldurur. İkisi birden alırsa yer eşit bölünür. |
| **Boş hâl** | İçinde parça yoksa yer kaplamaz. Yalnızca `padding` verildiyse o boşluk kalır. |
| **Hata hâli** | Yoktur: yalnızca dizer. Hatayı içindeki parça gösterir. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Kendi yazısı yoktur. Bir grubun üstüne kısa bir ad konur.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Words for today* | *Content area* |
| Yetişkin | *Sınıfların* | *Liste alanı* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Yalnızca içindekiler okunur

- Okuma ve Tab sırası, parçaların yazıldığı sıradır.
- Web’de `as="ul"` ya da `as="section"` ile anlamı da verilebilir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="StackExample.tsx" %}
```tsx
import { ListenIcon } from '@tofygo/icons';
import { Button, Stack, Text } from '@tofygo/react';

export default function Example() {
  return (
    <Stack horizontalFrom="sm" gap="md" align="center">
      <Stack gap="xs" grow>
        <Text strong>Listen to the story</Text>
        <Text size="helper" tone="soft">
          Two minutes
        </Text>
      </Stack>
      <Button icon={ListenIcon}>Listen</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="StackExample.tsx" %}
```tsx
import { ListenIcon } from '@tofygo/icons';
import { Button, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  return (
    <Stack horizontalFrom="sm" gap="md" align="center">
      <Stack gap="xs" grow>
        <Text strong>Listen to the story</Text>
        <Text size="helper" tone="soft">
          Two minutes
        </Text>
      </Stack>
      <Button icon={ListenIcon}>Listen</Button>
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
| `children` (zorunlu) | `ReactNode` |  | Her çocuk dizinin bir parçasıdır. Kaptan geniş olan parça daralır. |
| `direction` | `'vertical' \| 'horizontal'` | `'vertical'` | `vertical` alt alta, `horizontal` yan yana. Yer açılınca yan yana olması için `horizontalFrom` verilir. |
| `gap` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | `'sm'` | Komşu iki parçanın arası. Birbirine ait olan yakın, ayrı konu uzak durur. |
| `align` | `'start' \| 'center' \| 'end' \| 'stretch' \| 'baseline'` |  | Dizilme yönüne dik hizalama. |
| `justify` | `'start' \| 'center' \| 'end' \| 'between'` | `'start'` | Artan yerin nereye gittiği. `between` ilk ve son parçayı iki uca iter. |
| `wrap` | `boolean` |  | Yatay dizide sığmayan parça alt satıra geçer. |
| `horizontalFrom` | `'sm' \| 'md' \| 'lg' \| 'xl'` |  | Dikey dizi, kap bu genişliğe gelince yatay olur. Ekrana değil kaba bakılır. |
| `padding` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | `'none'` | Dizinin kenarı ile parçaları arasında kalan pay. Kartın içinde gerekmez, onu Card verir. |
| `grow` | `boolean` |  | Kalan yeri kaplar. |
| `as` | `'div' \| 'section' \| 'article' \| 'main' \| 'header' \| 'footer' \| 'nav' \| 'ul' \| 'ol' \| 'li' \| 'form'` |  | HTML öğesi. Bölüm için `section`, liste için `ul`. Yalnızca React. |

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

<summary>Stack okur: 1 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `stack.basis` | 200 px | `ref.size.200` |

</details>

Doğrudan okuduğu anlamsal değerler: `space.xs` `space.sm` `space.md` `space.lg` `space.xl` `space.2xl`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Grid</strong></td><td>Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen.</td><td><a href="grid.md">grid.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr><tr><td><strong>SplitView</strong></td><td>Solda kayıtların listesi, sağda seçilen kaydın ayrıntısı.</td><td><a href="split-view.md">split-view.md</a></td><td></td></tr><tr><td><strong>Divider</strong></td><td>Aynı kutudaki iki grubu ince bir çizgiyle ayırır.</td><td><a href="divider.md">divider.md</a></td><td></td></tr></tbody></table>
