---
description: "Kendi kurduğunuz alanın altında sonucu ikon ve tek cümleyle söyler."
icon: pen-to-square
tone: calm
keywords:
  - "FieldMessage"
  - "alan sonucu hata satırı"
  - "error message validation success field"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# FieldMessage

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 6 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/field-message--belge) |

## Ne zaman kullanılır

- Sistemde hazırı olmayan bir kontrolün cevabı denetleniyorsa.
- Sonucun yanında ne yapılacağı da yazılacaksa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=field-message--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=field-message--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Alan hazırsa: `status` ve `message` aynı işi yapar: [TextField](text-field.md)
- Doldurmadan önce bilinmesi gereken yazılacaksa: [HintText](hint-text.md)
- Formun üstünde bütün hatalar sayılacaksa: [ErrorSummary](error-summary.md)
- Haber bir alana değil sayfaya aitse: [Alert](alert.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/field-message/says-next-step-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/field-message/says-next-step-yap.png" alt="Doğru: Ne yapılacağını söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Ne yapılacağını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/field-message/says-next-step-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/field-message/says-next-step-yapma.png" alt="Yanlış: Yalnızca bir şeyin yanlış olduğunu söylüyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yalnızca bir şeyin yanlış olduğunu söylüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi hatayı görünce ne yapacağını arar. Suçlayan cümle bir adım vermez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/field-message/under-control-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/field-message/under-control-yap.png" alt="Doğru: Cümle kendi kontrolünün altında."></picture></figure>

{% hint style="success" %}
**Doğru.** Cümle kendi kontrolünün altında.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/field-message/under-control-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/field-message/under-control-yapma.png" alt="Yanlış: Cümle iki alanın ortasında, uzakta."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Cümle iki alanın ortasında, uzakta.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Büyütülmüş ekranda uzaktaki cümle görünmez. Hangi alanın hatası olduğu da belli olmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/field-message/child-not-yet-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/field-message/child-not-yet-yap.png" alt="Doğru: Çocuğun alanında sarı `not-yet`."></picture></figure>

{% hint style="success" %}
**Doğru.** Çocuğun alanında sarı `not-yet`.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/field-message/child-not-yet-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/field-message/child-not-yet-yapma.png" alt="Yanlış: Çocuğun alanında kırmızı `danger`."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Çocuğun alanında kırmızı `danger`.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kırmızı çocuğa ceza gibi gelir. Sarı ikon ve kısa cümle bir deneme daha ister.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/field-message/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/field-message/parcalar.png" alt="FieldMessage bileşeninin numaralı parçaları: 1 İkon, 2 Cümle"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **İkon.** Sonucun biçimi: onay, işaret ya da ünlem. Uzun cümlede ilk satırda kalır.
2. **Cümle.** Ne yapılacağını söyler. Rengi okunmasa da anlamı kalır.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Bağ** | Kontrol onu `aria-describedby` ile gösterir: odak kontrole dönünce cümle yeniden okunur. |
| **Sonuç** | `danger` yetişkinin, `not-yet` çocuğun alanındadır. `correct` ikisinde de aynıdır. `status` verilmezse cümle ikonsuz durur. |
| **Ne zaman kalkar** | Alan düzelince cümleyi hemen kaldırın. Yazarken yeni hata göstermeyin: kişi daha bitirmemiştir. |
| **Aralık** | Dizinin son parçasıdır, kontrolle arasını dizi verir. Hazır alandaki aralık `Stack gap="xs"` ile gelir. Boşken yer açmaz. |
| **Dar kap** | Kabıyla birlikte daralır, ikon cümlenin önünde kalır. |
| **Uzun metin** | Cümle alt satıra iner, ikon ilk satırda durur. Bir cümleyi geçmez. |
| **Boş hâl** | Bir şey görünmez. Web’de duyuru kutusu sayfada durur, o yüzden parçayı koşula bağlamadan hep çizin. |
| **Hata hâli** | Kendisi hata cümlesidir. Yazılan değer silinmez, seçim geri alınmaz. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Cümle gelir** | Yeri kayarak açılır, cümle kontrolün altından iner, ikonu küçükten bir kez oturur. | `motion.slide` `motion.place` `motion.fade` |
| **Cümle değişir** | Eskisi hemen kalkar, yenisi iner: iki yazı üst üste okunmaz. | `motion.place` `motion.fade` |
| **Alan düzelir** | Geldiği yoldan döner, yeri kayarak kapanır. Altındaki buton parmağın altından kaçmaz. | `motion.close` `motion.slide` |

{% tabs %}

{% tab title="React" %}

{% code title="field-message.css" %}
```css
/* Cümle gelir */
.field-message__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}

.field-message__item {
  transform: translateY(var(--y));
  transition: transform var(--tg-motion-place);
}

.field-message__content {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Cümle değişir */
.field-message__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Alan düzelir */
.field-message__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}

.field-message[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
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

// Cümle gelir
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>

<Animated.View
  style={[
    { transform: [{ translateY: y }] },
    transition(t.motion.place, 'transform'),
  ]}
/>

<Animated.View style={animate([fade, t.motion.fade])} />

// Cümle değişir
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

// Alan düzelir
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>

<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Ne yapılacağını söyler.
- Kişiyi suçlamaz, ünlem kullanmaz.
- Çocuğa "Not yet" ile başlar.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Not yet. Pick one badge first.* | *Error! You forgot to pick a badge!* |
| Yetişkin | *Pick one badge.* | *Invalid selection.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Pick one badge.

- Web’de sürekli duran bir `status` bölgesidir: cümle gelince okunur, odak yerinden kalkmaz.
- Native’de cümle gelince ekran okuyucuya söylenir. Ekranla birlikte gelen cümle ayrıca söylenmez, sırası gelince okunur.
- Native’de `aria-describedby` yoktur. Aynı cümleyi kontrolün köküne `accessibilityHint` ile verin.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="FieldMessageExample.tsx" %}
```tsx
import { useState } from 'react';
import { CatIcon, FishIcon, LeafIcon, RocketIcon } from '@tofygo/icons';
import { Avatar, Button, Card, FieldMessage, Grid, Label, Stack, Text } from '@tofygo/react';

const badges = [
  { id: 'rocket', name: 'Rocket', icon: RocketIcon, color: 1 },
  { id: 'cat', name: 'Cat', icon: CatIcon, color: 2 },
  { id: 'leaf', name: 'Leaf', icon: LeafIcon, color: 3 },
  { id: 'fish', name: 'Fish', icon: FishIcon, color: 4 },
] as const;

export default function Example() {
  const [badge, setBadge] = useState<string | null>(null);
  const [asked, setAsked] = useState(false);
  return (
    <Stack align="stretch">
      <Stack gap="xs" align="stretch">
        <Label id="badge-label">Your badge</Label>
        {/* Kendi kontrolün. Web'de köküne role="group", aria-labelledby="badge-label" ve aria-describedby="badge-message" ver. */}
        <Grid itemWidth="xs" gap="xs">
          {badges.map(({ id, name, icon, color }) => (
            <Card key={id} size="md" selected={badge === id} onPress={() => setBadge(id)}>
              <Stack gap="xs" align="start">
                <Avatar name={name} item={icon} color={color} decorative />
                <Text size="label">{name}</Text>
              </Stack>
            </Card>
          ))}
        </Grid>
        {/* Boşken de çizilir: sonra gelen cümle ancak böyle duyurulur. */}
        <FieldMessage id="badge-message" status="not-yet">
          {asked && badge === null ? 'Not yet. Pick one badge first.' : undefined}
        </FieldMessage>
      </Stack>
      <Button onPress={() => setAsked(true)}>Save</Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="FieldMessageExample.tsx" %}
```tsx
import { useState } from 'react';
import { CatIcon, FishIcon, LeafIcon, RocketIcon } from '@tofygo/icons';
import { Avatar, Button, Card, FieldMessage, Grid, Label, Stack, Text } from '@tofygo/react-native';

const badges = [
  { id: 'rocket', name: 'Rocket', icon: RocketIcon, color: 1 },
  { id: 'cat', name: 'Cat', icon: CatIcon, color: 2 },
  { id: 'leaf', name: 'Leaf', icon: LeafIcon, color: 3 },
  { id: 'fish', name: 'Fish', icon: FishIcon, color: 4 },
] as const;

export default function Example() {
  const [badge, setBadge] = useState<string | null>(null);
  const [asked, setAsked] = useState(false);
  return (
    <Stack align="stretch">
      <Stack gap="xs" align="stretch">
        <Label id="badge-label">Your badge</Label>
        {/* Kendi kontrolün. Web'de köküne role="group", aria-labelledby="badge-label" ve aria-describedby="badge-message" ver. */}
        <Grid itemWidth="xs" gap="xs">
          {badges.map(({ id, name, icon, color }) => (
            <Card key={id} size="md" selected={badge === id} onPress={() => setBadge(id)}>
              <Stack gap="xs" align="start">
                <Avatar name={name} item={icon} color={color} decorative />
                <Text size="label">{name}</Text>
              </Stack>
            </Card>
          ))}
        </Grid>
        {/* Boşken de çizilir: sonra gelen cümle ancak böyle duyurulur. */}
        <FieldMessage id="badge-message" status="not-yet">
          {asked && badge === null ? 'Not yet. Pick one badge first.' : undefined}
        </FieldMessage>
      </Stack>
      <Button onPress={() => setAsked(true)}>Save</Button>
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
| `children` | `TextContent` |  | Ne olduğu ve ne yapılacağı. Boşken de çizilir: sonra gelen cümle ancak böyle duyurulur. |
| `status` | `'default' \| 'correct' \| 'not-yet' \| 'danger'` | `'default'` | Sonuç. Hata yetişkinde `danger`, çocukta `not-yet` olur. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `id` | `string` |  | Kimliği. Kontrol onu `aria-describedby` ile gösterir. |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLSpanElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Kendi token'ı yoktur. Anlamsal değerleri doğrudan okur.

Doğrudan okuduğu anlamsal değerler: `type.helper`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Label</strong></td><td>Kendi kurduğunuz alanın adını yazar ve hazır alanların etiketiyle aynı görünür.</td><td><a href="label.md">label.md</a></td><td></td></tr><tr><td><strong>HintText</strong></td><td>Kendi kurduğunuz alanın adı altında, doldurmadan önce bilinmesi gerekeni söyler.</td><td><a href="hint-text.md">hint-text.md</a></td><td></td></tr><tr><td><strong>ErrorSummary</strong></td><td>Formun üstünde düzeltilecekleri sayar, her satır kişiyi kendi alanına götürür.</td><td><a href="error-summary.md">error-summary.md</a></td><td></td></tr><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr><tr><td><strong>Alert</strong></td><td>Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır.</td><td><a href="alert.md">alert.md</a></td><td></td></tr></tbody></table>
