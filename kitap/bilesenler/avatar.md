---
description: "Kişinin damga biçimindeki küçük işareti: baş harfi, şehir damgası ya da eşyası."
icon: align-left
tone: paper
keywords:
  - "Avatar"
  - "profil resmi kullanıcı resmi"
  - "Yazı ve düzen"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Avatar

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=avatar--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=avatar--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/avatar--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Bir satırda ya da başlıkta kimin olduğunu göstermek için.
- Çocuk profilini kendine göre süslesin istendiğinde: şehir, eşya ve mürekkep rengi seçer.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Birden çok kişi yan yana duracaksa: [AvatarGroup](avatar-group.md)
- Kazanılan bir damga gösterilecekse: [Stamp](stamp.md)
- Tofy gösterilecekse: [TofyStage](tofy-stage.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar/no-photo-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar/no-photo-yap.webp" alt="Yap: Kişiyi eşyası ve rengi anlatıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Kişiyi eşyası ve rengi anlatıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar/no-photo-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar/no-photo-yapma.webp" alt="Yapma: Çocuğun fotoğrafı isteniyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Çocuğun fotoğrafı isteniyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuğun yüzü kişisel veridir ve öğrenmesine katkısı yoktur. Fotoğraf yükleme yeri bu yüzden hiç yoktur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar/name-near-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar/name-near-yap.webp" alt="Yap: Ad işaretin yanında yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Ad işaretin yanında yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar/name-near-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar/name-near-yapma.webp" alt="Yapma: İki kişi yalnızca renkle ayrılıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** İki kişi yalnızca renkle ayrılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Rengi ayırt edemeyen biri iki işareti aynı görür. Adı aynı harfle başlayan iki çocuk da karışır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar/say-once-yap-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar/say-once-yap.webp" alt="Yap: Ad yazıyorsa işaret susuyor: `decorative`."></picture></figure>

{% hint style="success" %}
**Yap.** Ad yazıyorsa işaret susuyor: `decorative`.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar/say-once-yapma-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar/say-once-yapma.webp" alt="Yapma: Ad iki kez okunuyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ad iki kez okunuyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu "Deniz, image, Deniz" derse listenin her satırı iki kat uzar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar/parcalar-koyu.webp" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar/parcalar.webp" alt="Avatar bileşeninin numaralı parçaları: 1 Damga çerçevesi, 2 Baş harf"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Damga çerçevesi.** Rengi `ink` verir. İçindeki ince halka 48 px ve üstünde çizilir.
2. **Baş harf.** Şehir ya da eşya seçilmediyse görünür.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Köşe | Yazı | Ara | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **sm** | 32 px | 12 px | 16 px kalın | 4 px |  |
| **md** | 48 px | 20 px | 20 px kalın, yetişkinde 18 px kalın | 4 px | Her ekranda |
| **lg** | 80 px | 32 px | 36 px kalın | 8 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Öncelik** | Eşya verilirse eşya, yoksa şehir damgası, o da yoksa baş harf görünür. |
| **Boş hâl** | Ad yazılana kadar pati izi durur ve ekran okuyucu bunu atlar. |
| **Damga gelirken** | Yerinde baş harf bekler, damga gelince yumuşakça belirir. Boyu değişmez. |
| **Küçük boy** | 32 px boyda şehir damgası seçilmez: ayrıntısı okunmaz. Harf ya da eşya kullanılır. |
| **Dar kap** | Boyu sabittir, dar satırda ezilmez. Yanındaki ad alt satıra iner. |
| **Uzun metin** | Yoktur: uzun addan da yalnızca baş harf görünür. |
| **Hata hâli** | Damga inemezse yerinde baş harf kalır. Boş yuvarlak görünmez. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Çocuğun adını ebeveyn yazar, uygulama çocuktan istemez.
- Yalnızca ilk ad kullanılır. Soyadı yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Deniz* | *Student 14* |
| Yetişkin | *Deniz* | *Deniz Y. (last in class)* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Deniz, image

- Beş mürekkebin üstündeki harf her temada en az 4,5:1 kontrasttadır.
- Renk tek başına kişiyi anlatmaz, yanında ad bulunur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="AvatarExample.tsx" %}
```tsx
import { SuitcaseIcon } from '@tofygo/icons';
import { Avatar, Heading, Stack } from '@tofygo/react';

export default function Example() {
  return (
    <Stack direction="horizontal" gap="sm" align="center">
      <Avatar name="Deniz" item={SuitcaseIcon} ink="street-light" size="lg" decorative />
      <Heading level={2}>Deniz</Heading>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="AvatarExample.tsx" %}
```tsx
import { SuitcaseIcon } from '@tofygo/icons';
import { Avatar, Heading, Stack } from '@tofygo/react-native';

export default function Example() {
  return (
    <Stack direction="horizontal" gap="sm" align="center">
      <Avatar name="Deniz" item={SuitcaseIcon} ink="street-light" size="lg" decorative />
      <Heading level={2}>Deniz</Heading>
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
| `name` (zorunlu) | `string` |  | Kişinin adı. Ekran okuyucu bunu söyler, `item` ve `city` yoksa baş harfi görünür. Çocuktan istenmez, ebeveyn yazar. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `ink` | `'passport' \| 'dusk' \| 'city-park' \| 'street-light' \| 'night-train'` | `'passport'` | Mürekkep rengi. Yanında ad bulunduğu için renk tek başına kişiyi anlatmaz. |
| `city` | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo'` |  | Çerçevedeki şehir damgası. |
| `item` | `IconData` |  | Damganın yerine duran nesne. |
| `decorative` | `boolean` |  | Adı yanında yazıyorsa `true`: ekran okuyucu iki kez okumaz. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLSpanElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Avatar okur: 22 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `avatar.fill.city-park` | `#57b269` | `ink.city-park.fill` |
| `avatar.fill.dusk` | `#b596e9` | `ink.dusk.fill` |
| `avatar.fill.night-train` | `#3a2462` | `ink.night-train.fill` |
| `avatar.fill.passport` | `#8350da` | `ink.passport.fill` |
| `avatar.fill.street-light` | `#ffd966` | `ink.street-light.fill` |
| `avatar.radius.sm` | 12 px |  |
| `avatar.radius.md` | 20 px |  |
| `avatar.radius.lg` | 32 px |  |
| `avatar.ring.md` | 3 px |  |
| `avatar.ring.lg` | 4 px |  |
| `avatar.ring-line` | 2 px | `line-width.control` |
| `avatar.size.sm` | 32 px |  |
| `avatar.size.md` | 48 px |  |
| `avatar.size.lg` | 80 px |  |
| `avatar.text.city-park` | `#3a2462` | `ink.city-park.text` |
| `avatar.text.dusk` | `#3a2462` | `ink.dusk.text` |
| `avatar.text.night-train` | `#ffffff` | `ink.night-train.text` |
| `avatar.text.passport` | `#ffffff` | `ink.passport.text` |
| `avatar.text.street-light` | `#3a2462` | `ink.street-light.text` |
| `avatar.type.sm` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `avatar.type.md` | çocuk Atkinson Hyperlegible Next 700, 20/1.3, yetişkin Atkinson Hyperlegible Next 700, 18/1.3 | `type.question` |
| `avatar.type.lg` | Atkinson Hyperlegible Next 700, 36/1.2 | `type.word` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>AvatarGroup</strong></td><td>Bir sınıfı ya da aileyi yan yana duran işaretlerle gösterir, sığmayanı sayıyla yazar.</td><td><a href="avatar-group.md">avatar-group.md</a></td><td></td></tr><tr><td><strong>ChildRow</strong></td><td>Listede bir çocuğun satırı: adı ve son yaptığı iş.</td><td><a href="child-row.md">child-row.md</a></td><td></td></tr><tr><td><strong>Stamp</strong></td><td>Biten bir şehrin damgası ve henüz basılmamış damganın yeri.</td><td><a href="stamp.md">stamp.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr></tbody></table>
