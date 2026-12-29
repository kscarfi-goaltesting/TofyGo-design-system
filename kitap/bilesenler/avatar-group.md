---
description: "Bir sınıfı ya da aileyi yan yana duran işaretlerle gösterir, sığmayanı sayıyla yazar."
icon: align-left
tone: record
keywords:
  - "AvatarGroup"
  - "profil resimleri sınıf"
  - "users people facepile members"
  - "Yazı ve düzen"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# AvatarGroup

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yazı ve düzen](grup-yazi-ve-duzen.md) | React ve React Native | Yetişkin | [Storybook'ta 4 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/avatar-group--belge) |

## Ne zaman kullanılır

- Bir kartta "bu sınıfta kimler var" sorusuna bir bakışta yanıt vermek için.
- Ailedeki çocukları tek satırda göstermek için.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=avatar-group--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=avatar-group--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Her kişiye ayrı ayrı dokunulacaksa: [ChildRow](child-row.md)
- Tek kişi varsa: [Avatar](avatar.md)
- Yalnızca kaç kişi olduğu önemliyse: "24 children" yazın: [Text](text.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar-group/no-rank-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar-group/no-rank-yap.png" alt="Doğru: Sıra alfabetik."></picture></figure>

{% hint style="success" %}
**Doğru.** Sıra alfabetik.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar-group/no-rank-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar-group/no-rank-yapma.png" alt="Yanlış: Öne en çok yıldız alan konmuş."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Öne en çok yıldız alan konmuş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sıra bir başarı listesi gibi okunur. Çocuklar arkadaşlarıyla değil, kendi dünüyle karşılaştırılır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar-group/few-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar-group/few-yap.png" alt="Doğru: Beş kişi ve kalan sayı."></picture></figure>

{% hint style="success" %}
**Doğru.** Beş kişi ve kalan sayı.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar-group/few-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar-group/few-yapma.png" alt="Yanlış: Yirmi dört işaret arka arkaya."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yirmi dört işaret arka arkaya.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Uzun dizide kimse aranmaz, yalnızca yer kaplar. Tam liste kendi sayfasında durur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar-group/label-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar-group/label-yap.png" alt="Doğru: Hangi sınıf olduğu yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Hangi sınıf olduğu yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar-group/label-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar-group/label-yapma.png" alt="Yanlış: İşaretler tek başına duruyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İşaretler tek başına duruyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Grubun adı görünmüyorsa öğretmen hangi sınıfa baktığını bilemez.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/avatar-group/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/avatar-group/parcalar.png" alt="AvatarGroup bileşeninin numaralı parçaları: 1 Kişi, 2 Kalanlar"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Kişi.** Her kişi bir `Avatar`. Üst üste binmezler, harfleri okunur.
2. **Kalanlar.** `max` sayısını aşan kişiler. Rengi sakindir, bir kişi sanılmaz.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Köşe | Yazı | Ara | Varsayılan |
| --- | --- | --- | --- | --- | --- |
| **sm** | 32 px | 12 px | 16 px kalın | 4 px |  |
| **md** | 48 px | 20 px | 20 px kalın, yetişkinde 18 px kalın | 4 px | Yetişkin |
| **lg** | 80 px | 32 px | 36 px kalın | 8 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Biçim** | `shape="circle"` herkesi ve kalan sayıyı daire yapar. Tek kişi başka biçim almaz. |
| **Dar kap** | Sığmayan işaretler alt satıra iner, hiçbiri kesilmez. |
| **Kalan sayı** | `max` verilmezse herkes görünür. Verilirse kalanlar "+3" diye yazılır. |
| **Uzun metin** | Adlar görünmez, ekran okuyucu tek tek söyler. Adı okunması gereken yerde `ChildRow` kullanılır. |
| **Boş hâl** | Kimse yoksa grup konmaz. Yerine bir `EmptyState` gelir. |
| **Hata hâli** | Bir damga inemezse o kişinin baş harfi görünür. Öbürleri yerinden oynamaz. |

## Hareket

Bu bileşen kıpırdamaz. Göz, ekrandaki asıl harekete kalır.

## Metin

- Grubun adı kişilerin kim olduğunu söyler: sınıfın adı ya da "Family".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Class 4A* | *Top students* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Class 4A, list, 6 items
>
> Deniz, image
>
> 3 more people

- Web’de her kişi ayrı okunur. Telefonda grup tek durakta okunur: "Class 4A: Deniz, Mira and 3 more people".

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="AvatarGroupExample.tsx" %}
```tsx
import { AvatarGroup, Card, Heading, Stack } from '@tofygo/react';

const children = [
  { id: 'a', name: 'Ada', color: 3 },
  { id: 'b', name: 'Deniz', color: 1 },
  { id: 'c', name: 'Emre', color: 2 },
  { id: 'd', name: 'Lina', color: 4 },
] as const;

export default function Example() {
  return (
    <Card>
      <Stack gap="sm">
        <Heading level={3}>Class 4A</Heading>
        <AvatarGroup label="Class 4A" avatars={children} max={3} />
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="AvatarGroupExample.tsx" %}
```tsx
import { AvatarGroup, Card, Heading, Stack } from '@tofygo/react-native';

const children = [
  { id: 'a', name: 'Ada', color: 3 },
  { id: 'b', name: 'Deniz', color: 1 },
  { id: 'c', name: 'Emre', color: 2 },
  { id: 'd', name: 'Lina', color: 4 },
] as const;

export default function Example() {
  return (
    <Card>
      <Stack gap="sm">
        <Heading level={3}>Class 4A</Heading>
        <AvatarGroup label="Class 4A" avatars={children} max={3} />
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
| `label` (zorunlu) | `string` |  | Grubun adı: "Class 4A". Ekran okuyucu söyler. |
| `avatars` (zorunlu) | `readonly (Pick<AvatarProps, 'name' \| 'color' \| 'city' \| 'item'> & { id: string })[]` |  | Gösterilecek kişiler. `id` benzersizdir. |
| `max` | `number` | `Infinity` | Bu sayıdan fazlası "+3" diye yazılır. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `shape` | `'rounded' \| 'circle'` | `'rounded'` | Bütün işaretlerin biçimi. `circle` tam yuvarlaktır. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLUListElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>AvatarGroup okur: 12 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `avatar.gap.sm` | 4 px | `inner.xs` |
| `avatar.gap.md` | 4 px | `inner.xs` |
| `avatar.gap.lg` | 8 px | `inner.sm` |
| `avatar.more.fill` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `avatar.more.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-neutral` |
| `avatar.radius.circle` | 9999 px | `radius.full` |
| `avatar.radius.sm` | 12 px | `radius.place.sm` |
| `avatar.radius.md` | 20 px | `radius.place.md` |
| `avatar.radius.lg` | 32 px | `radius.place.xl` |
| `avatar.size.sm` | 32 px | `ref.size.32` |
| `avatar.size.md` | 48 px | `ref.size.48` |
| `avatar.size.lg` | 80 px | `ref.size.80` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `type.helper-strong` `type.label` `type.number`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Avatar</strong></td><td>Kişinin damga ya da daire biçimindeki küçük işareti: baş harfi, şehir damgası ya da eşyası.</td><td><a href="avatar.md">avatar.md</a></td><td></td></tr><tr><td><strong>ChildRow</strong></td><td>Listede bir çocuğun satırı: adı ve son yaptığı iş.</td><td><a href="child-row.md">child-row.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr></tbody></table>
