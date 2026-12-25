---
description: "İlgili alanları tek başlık altında toplar ve hepsini birlikte kapatabilir."
icon: pen-to-square
tone: calm
keywords:
  - "Fieldset"
  - "alan grubu form bölümü"
  - "Form"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Fieldset

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=fieldset--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=fieldset--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 4 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/fieldset--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Uzun bir formda birkaç alan aynı şeyi anlatıyorsa: ad, okul, sınıf.
- Bir iş sürerken bütün alanlar birden kapanacaksa.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Tek bir alan varsa: etiketi yeter: [TextField](text-field.md)
- Yalnızca seçenekler varsa: [RadioGroup](radio-group.md)
- Yalnızca görsel bir kutu isteniyorsa: [Card](card.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/fieldset/short-legend-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/fieldset/short-legend-yap.png" alt="Yap: Başlık iki kelime, alanlar kendi adını taşıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Başlık iki kelime, alanlar kendi adını taşıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/fieldset/short-legend-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/fieldset/short-legend-yapma.png" alt="Yapma: Her alan grubun adını yineliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her alan grubun adını yineliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu başlığı her alanla birlikte okur. Tekrar edilen ad cümleyi uzatır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/fieldset/one-topic-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/fieldset/one-topic-yap.png" alt="Yap: Bir grupta tek konu var."></picture></figure>

{% hint style="success" %}
**Yap.** Bir grupta tek konu var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/fieldset/one-topic-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/fieldset/one-topic-yapma.png" alt="Yapma: Çocuğun adı ile ödeme aynı grupta."></picture></figure>

{% hint style="danger" %}
**Yapma.** Çocuğun adı ile ödeme aynı grupta.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Başlık içindekileri anlatamıyorsa kişi aradığı alanı bulamaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/fieldset/say-why-closed-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/fieldset/say-why-closed-yap.png" alt="Yap: Kapalı grup nedenini yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Kapalı grup nedenini yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/fieldset/say-why-closed-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/fieldset/say-why-closed-yapma.png" alt="Yapma: Alanlar soluk, nedeni yok."></picture></figure>

{% hint style="danger" %}
**Yapma.** Alanlar soluk, nedeni yok.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi neyi yanlış yaptığını arar. Bir cümle bu soruyu kapatır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/fieldset/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/fieldset/parcalar.png" alt="Fieldset bileşeninin numaralı parçaları: 1 Başlık, 2 Açıklama, 3 Alanlar"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Başlık.** Grubun adı. Ekran okuyucu her alandan önce onu söyler.
2. **Açıklama.** İsteğe bağlı tek cümle.
3. **Alanlar.** Aralarında 24 px boşluk vardır.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Kapatma** | `disabled` içindeki alanları, butonları ve iç içe grupları birlikte kapatır. |
| **Hata hâli** | Birden çok alanı ilgilendiren `message` en altta durur. Tek alanın sonucu o alanda kalır. |
| **Düzen** | Alanlar alt alta dizilir. Yan yana gerekiyorsa içine `Grid` konur. |
| **Dar kap** | Alanlar zaten alt altadır, kapla birlikte daralır. |
| **Uzun metin** | Başlık ve açıklama alt satıra iner, kesilmez. |
| **Boş hâl** | Yoktur: içinde alan olmayan grup konmaz. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Sonuç gelince** | Cümle alanların altından iner ve belirir, ikonu bir kez oturur. Grubun kendisi durur. | `motion.place` `motion.fade` |
| **Düzelince** | Cümle geldiği yere döner ve solar. | `motion.close` |

{% tabs %}

{% tab title="React" %}

{% code title="fieldset.css" %}
```css
/* Sonuç gelince */
.fieldset__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Düzelince */
.fieldset[data-closing] {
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
import { animate, fade, settleFrom, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Sonuç gelince
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])} />

// Düzelince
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

- Başlık bir addır, cümle değildir.
- İçindeki etiketler başlığı yinelemez.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *About you* | *Personal information* |
| Yetişkin | *Your child* | *Child details section* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Your child, group. First name, edit text

- Web’de gerçek `fieldset` ve `legend` vardır.
- iOS grubun adını söylemez. Orada başlık ayrı bir yazı olarak okunur.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="FieldsetExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Fieldset, Stack, Switch, TextField } from '@tofygo/react';

export default function Example({ onSave }: { onSave?: () => Promise<void> }) {
  const [saving, setSaving] = useState(false);
  const save = async () => {
    setSaving(true);
    await onSave?.();
    setSaving(false);
  };
  return (
    <Stack gap="md" align="stretch">
      <Fieldset legend="Your child" description="Only you can see this." disabled={saving}>
        <TextField label="First name" />
        <TextField label="School" optional />
        <Switch label="Weekly report" defaultChecked />
      </Fieldset>
      <Button loading={saving} loadingLabel="Saving" onPress={() => void save()}>
        Save
      </Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="FieldsetExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Fieldset, Stack, Switch, TextField } from '@tofygo/react-native';

export default function Example({ onSave }: { onSave?: () => Promise<void> }) {
  const [saving, setSaving] = useState(false);
  const save = async () => {
    setSaving(true);
    await onSave?.();
    setSaving(false);
  };
  return (
    <Stack gap="md" align="stretch">
      <Fieldset legend="Your child" description="Only you can see this." disabled={saving}>
        <TextField label="First name" />
        <TextField label="School" optional />
        <Switch label="Weekly report" defaultChecked />
      </Fieldset>
      <Button loading={saving} loadingLabel="Saving" onPress={() => void save()}>
        Save
      </Button>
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
| `legend` (zorunlu) | `string` |  | Grubun adı. Her alandan önce okunur. |
| `children` (zorunlu) | `ReactNode` |  | Birlikte cevaplanan alanlar. |
| `name` | `string` |  | Formdaki adı. `Form` grubun hatasını bu ada göre buraya götürür. |
| `description` | `string` |  | Grubun adının altındaki açıklama. |
| `status` | `'default' \| 'correct' \| 'not-yet' \| 'danger'` | `'default'` | Sonuç. Düzeltilecek bir şey varsa yetişkinde `danger`, çocukta `not-yet`: ikon ve cümleyle birlikte görünür. |
| `message` | `string` |  | Sonucun cümlesi: ne olduğunu ve ne yapılacağını söyler. |
| `disabled` | `boolean` |  | İçindeki bütün alanları kapatır. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLFieldSetElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Fieldset okur: 4 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `field.gap` | 8 px | `space.xs` |
| `fieldset.gap` | 24 px | `space.md` |
| `fieldset.head-gap` | 16 px | `space.sm` |
| `fieldset.legend` | Baloo 2 700, 22/1.2 | `type.card.narrow` |

</details>

Doğrudan okuduğu anlamsal değerler: `text.default` `text.soft` `type.helper`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr><tr><td><strong>CheckboxGroup</strong></td><td>Aynı soruya birden çok cevap verilebilen kutular.</td><td><a href="checkbox-group.md">checkbox-group.md</a></td><td></td></tr><tr><td><strong>RadioGroup</strong></td><td>Birkaç seçenekten yalnızca birini seçtirir.</td><td><a href="radio-group.md">radio-group.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr></tbody></table>
