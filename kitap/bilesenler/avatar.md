---
description: "Kişinin damga biçimindeki küçük işareti: baş harfi, şehir damgası ya da eşyası."
icon: align-left
tone: record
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
- Çocuk profilini kendine göre süslesin istendiğinde: şehir, eşya ve renk seçer.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Birden çok kişi yan yana duracaksa: [AvatarGroup](avatar-group.md)
- Kazanılan bir damga gösterilecekse: [Stamp](stamp.md)
- Tofy gösterilecekse: [CharacterStage](character-stage.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar/no-photo-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar/no-photo-yap.png" alt="Yap: Kişiyi eşyası ve rengi anlatıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Kişiyi eşyası ve rengi anlatıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar/no-photo-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar/no-photo-yapma.png" alt="Yapma: Çocuğun fotoğrafı isteniyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Çocuğun fotoğrafı isteniyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuğun yüzü kişisel veridir ve öğrenmesine katkısı yoktur. Fotoğraf yükleme yeri bu yüzden hiç yoktur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar/name-near-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar/name-near-yap.png" alt="Yap: Ad işaretin yanında yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Ad işaretin yanında yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar/name-near-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar/name-near-yapma.png" alt="Yapma: İki kişi yalnızca renkle ayrılıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** İki kişi yalnızca renkle ayrılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Rengi ayırt edemeyen biri iki işareti aynı görür. Adı aynı harfle başlayan iki çocuk da karışır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar/say-once-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar/say-once-yap.png" alt="Yap: Ad yazıyorsa işaret susuyor: `decorative`."></picture></figure>

{% hint style="success" %}
**Yap.** Ad yazıyorsa işaret susuyor: `decorative`.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar/say-once-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar/say-once-yapma.png" alt="Yapma: Ad iki kez okunuyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Ad iki kez okunuyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu "Deniz, image, Deniz" derse listenin her satırı iki kat uzar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar/parcalar.png" alt="Avatar bileşeninin numaralı parçaları: 1 Damga çerçevesi, 2 Baş harf"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Damga çerçevesi.** Rengini `color` verir: markanın beş kişi renginden biri. İçindeki ince halka 48 px ve üstünde çizilir.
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
| **Büyük yazı ayarı** | Baş harf büyür, iç halkaya değmeden durur. Yanındaki ad ayar kadar büyür. |
| **Dar kap** | Boyu sabittir, dar satırda ezilmez. Yanındaki ad alt satıra iner. |
| **Uzun metin** | Yoktur: uzun addan da yalnızca baş harf görünür. |
| **Hata hâli** | Damga inemezse yerinde baş harf kalır. Boş yuvarlak görünmez. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Damga resmi yüklenince** | Web’de resim baş harfin yerinde belirir, zemin onunla çekilir. Native’de resim uygulamanın içindedir, beklemez. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="avatar.css" %}
```css
/* Damga resmi yüklenince */
.avatar {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Damga resmi yüklenince
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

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

- Beş kişi renginin üstündeki harf her temada en az 4,5:1 kontrasttadır.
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
      <Avatar name="Deniz" item={SuitcaseIcon} color={4} size="lg" decorative />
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
      <Avatar name="Deniz" item={SuitcaseIcon} color={4} size="lg" decorative />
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
| `color` | `1 \| 2 \| 3 \| 4 \| 5` | `1` | Markanın beş kişi renginden biri. Yanında ad bulunduğu için renk tek başına kişiyi anlatmaz. |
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

<summary>Avatar okur: 25 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `avatar.fill.1` | `#8350da` | `person.1.fill` |
| `avatar.fill.2` | `#b596e9` | `person.2.fill` |
| `avatar.fill.3` | `#57b269` | `person.3.fill` |
| `avatar.fill.4` | `#ffd966` | `person.4.fill` |
| `avatar.fill.5` | `#3a2462` | `person.5.fill` |
| `avatar.initial-most.sm` | 20 px | `ref.size.20` |
| `avatar.initial-most.md` | 28 px | `ref.size.28` |
| `avatar.initial-most.lg` | 48 px | `ref.size.48` |
| `avatar.radius.sm` | 12 px | `radius.place.sm` |
| `avatar.radius.md` | 20 px | `radius.place.md` |
| `avatar.radius.lg` | 32 px | `radius.place.xl` |
| `avatar.ring.md` | 3 px | `ref.size.3` |
| `avatar.ring.lg` | 4 px | `ref.size.4` |
| `avatar.ring-line` | 2 px | `line-width.control` |
| `avatar.size.sm` | 32 px | `ref.size.32` |
| `avatar.size.md` | 48 px | `ref.size.48` |
| `avatar.size.lg` | 80 px | `ref.size.80` |
| `avatar.text.1` | `#ffffff` | `person.1.text` |
| `avatar.text.2` | `#3a2462` | `person.2.text` |
| `avatar.text.3` | `#3a2462` | `person.3.text` |
| `avatar.text.4` | `#3a2462` | `person.4.text` |
| `avatar.text.5` | `#ffffff` | `person.5.text` |
| `avatar.type.sm` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `avatar.type.md` | çocuk Atkinson Hyperlegible Next 700, 20/1.3, yetişkin Atkinson Hyperlegible Next 700, 18/1.3 | `type.question` |
| `avatar.type.lg` | Atkinson Hyperlegible Next 700, 36/1.2 | `type.word` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.fade`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>AvatarGroup</strong></td><td>Bir sınıfı ya da aileyi yan yana duran işaretlerle gösterir, sığmayanı sayıyla yazar.</td><td><a href="avatar-group.md">avatar-group.md</a></td><td></td></tr><tr><td><strong>ChildRow</strong></td><td>Listede bir çocuğun satırı: adı ve son yaptığı iş.</td><td><a href="child-row.md">child-row.md</a></td><td></td></tr><tr><td><strong>Stamp</strong></td><td>Biten bir şehrin damgası ve henüz basılmamış damganın yeri.</td><td><a href="stamp.md">stamp.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="list-item.md">list-item.md</a></td><td></td></tr></tbody></table>
