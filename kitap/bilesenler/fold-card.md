---
description: "İşi bitince tek satıra katlanan ve istenince yeniden açılan kart."
icon: table
tone: notice
keywords:
  - "FoldCard"
  - "katlanan kart kapanan form özet satırı değiştir"
  - "collapse summary saved edit done"
  - "Veri ve içerik"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# FoldCard

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Yetişkin | [Storybook'ta 4 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/fold-card--belge) |

## Ne zaman kullanılır

- Kaydedilen form yerini sıradaki işe bırakıyorsa: katılma kodu, davet, gönderme.
- Doldurulan bölüm bitti, özeti ekranda kalacak ve istenince yeniden açılacaksa.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=fold-card--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=fold-card--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- İçerik isteğe bağlı bir ayrıntıysa: [Collapsible](collapsible.md)
- Birden çok bölüm alt alta geliyorsa: [Accordion](accordion.md)
- İş ekran ekran ilerliyorsa: [Stepper](stepper.md)
- Kayıttan sonra başka bir iş gelmiyorsa: [Form](form.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/fold-card/say-the-choice-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/fold-card/say-the-choice-yap.png" alt="Doğru: Özet kişinin seçtiğini söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Özet kişinin seçtiğini söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/fold-card/say-the-choice-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/fold-card/say-the-choice-yapma.png" alt="Yanlış: Özet yalnızca kaydedildiğini söylüyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Özet yalnızca kaydedildiğini söylüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kişi yanlış bir şey seçip seçmediğine kartı açmadan bakar. "Saved" neyin kaydedildiğini söylemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/fold-card/two-or-three-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/fold-card/two-or-three-yap.png" alt="Doğru: Özette iki söz var."></picture></figure>

{% hint style="success" %}
**Doğru.** Özette iki söz var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/fold-card/two-or-three-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/fold-card/two-or-three-yapma.png" alt="Yanlış: Formun bütün alanları özette."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Formun bütün alanları özette.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kart yer açmak için katlanır. Üç satıra inen özet o yeri geri alır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/fold-card/next-first-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/fold-card/next-first-yap.png" alt="Doğru: Katlı kartın altında sıradaki iş var."></picture></figure>

{% hint style="success" %}
**Doğru.** Katlı kartın altında sıradaki iş var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/fold-card/next-first-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/fold-card/next-first-yapma.png" alt="Yanlış: Katlı kartın altında silme butonu var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Katlı kartın altında silme butonu var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Katlı hâl her gün görülür, silme yılda bir gerekir. O da kart açılınca altında durur.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/fold-card/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/fold-card/parcalar.png" alt="FoldCard bileşeninin numaralı parçaları: 1 Özet, 2 Buton, 3 Alttaki"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Özet.** Kişinin seçtikleri. İlk söz koyudur, ötekiler nokta ile ayrılır: "First words · Autumn term".
2. **Buton.** "Change" kartı açar. Ekran okuyucu neyin değişeceğini de duyar.
3. **Alttaki.** Sıradaki iş. Kartın kenarına tutunur, kart katlanırken onunla yukarı gelir.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Açık ve katlı** | Hâli `open` ile ekran verir. Kayıt bitince `open` kapanır, "Change" ise `onOpenChange` ile haber verir. |
| **İçerik** | Katlanan içerik sayfada kalır, içine yazılan silinmez. Temiz bir form isteniyorsa ona yeni bir `key` verilir. |
| **Alttaki** | `below` kartın her iki hâlinde ayrı bir şey gösterebilir. Eskisi solar, yenisi onun ardından belirir. |
| **Kaydırma** | Uzun formun sonunda katlanan kart yukarıda kalmaz: sayfa da onunla kayar, satır görünür. |
| **Dar kap** | Özetin sözleri alt alta iner. İki satırlık özette satırın boyu değişmez. Yer yine yetmezse "Change" alta iner. |
| **Uzun metin** | Özet kesilmez, sarar ve satır uzar. En fazla üç kısa söz verilir. |
| **Boş hâl** | Boş bırakılan alan özete girmez. Özeti olmayan kart katlanmaz, açık durur. |
| **Hata hâli** | Kaydedilemeyen kart katlanmaz. Hatayı içindeki `Form` gösterir. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Katlanınca ve açılınca** | Kartın boyu yeni yüzüne kayar, altındaki onunla gelir. Giden yüz solar, gelen onun ardından belirir. | `motion.fold` `motion.fade` |
| **Alttaki değişince** | Eskisi olduğu yerde solar, yenisi onun ardından belirir. | `motion.close` `motion.fade` |
| **Azaltılmış harekette** | Boy hemen değişir, gelen yüz 150 ms içinde belirir. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="fold-card.css" %}
```css
/* Katlanınca ve açılınca */
.fold-card {
  animation: tg-fade var(--tg-motion-fade) backwards;
}

/* Alttaki değişince */
.fold-card[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}

/* Azaltılmış harekette */
.fold-card {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Katlanınca ve açılınca
<Animated.View style={animate([fade, t.motion.fade])} />

// Alttaki değişince
<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>

// Azaltılmış harekette
<Animated.View style={animate([fade, t.motion.fade])} />
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Özet seçilen değerleri yazar, alanların adını yazmaz.
- En önemli değer başa gelir.
- `label` kartın neyi anlattığını söyler: "Class 4B".

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *First words · Autumn term* | *Level: First words, Term: Autumn term* |
| Yetişkin | *The school trip · Friday* | *Saved successfully* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Note for families, group, The school trip Friday
>
> Change Note for families, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Katlıyken "Change" butonuna, açıkken içeriğin ilk alanına gelir. |
| <kbd>Enter ya da Boşluk</kbd> | "Change" üzerinde kartı açar. |

- Odak saklanan yüzde kaldıysa görünen yüze geçer. Okuyucu kartın adını ve özetini duyar.
- Sonucu ekran ayrıca söyler: "Class 4B is ready." Bunun için `VisuallyHidden` içinde `live` kullanılır.
- Saklanan yüz okunmaz ve odak almaz.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="FoldCardExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, FoldCard, Form, TextField } from '@tofygo/react';

export default function Example() {
  const [name, setName] = useState('Class 4B');
  const [open, setOpen] = useState(true);
  return (
    <FoldCard label="Class" summary={[name, 'First words']} open={open} onOpenChange={setOpen}>
      <Form label="Class" savedMessage="" onSubmit={() => setOpen(false)} actions={<Button submit>Save the class</Button>}>
        <TextField label="Class name" name="name" value={name} onChange={setName} />
      </Form>
    </FoldCard>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="FoldCardExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, FoldCard, Form, TextField } from '@tofygo/react-native';

export default function Example() {
  const [name, setName] = useState('Class 4B');
  const [open, setOpen] = useState(true);
  return (
    <FoldCard label="Class" summary={[name, 'First words']} open={open} onOpenChange={setOpen}>
      <Form label="Class" savedMessage="" onSubmit={() => setOpen(false)} actions={<Button submit>Save the class</Button>}>
        <TextField label="Class name" name="name" value={name} onChange={setName} />
      </Form>
    </FoldCard>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `label` (zorunlu) | `string` |  | Kartın işinin adı: "Class 4B". Ekranda yazmaz; ekran okuyucu kartı ve "Change" butonunu bununla söyler. |
| `summary` (zorunlu) | `readonly string[]` |  | Katlı satırda yazanlar: `['First words', 'Autumn term']`. İlki kalındır. En çok üç kısa söz. |
| `children` (zorunlu) | `ReactNode` |  | Kartın içi, çoğunlukla bir `Form`. Katlanınca saklanır, yazılanlar yerinde kalır. |
| `open` (zorunlu) | `boolean` |  | Açık mı? İş bitince ekran `false` verir, kart katlanır. |
| `onOpenChange` (zorunlu) | `(open: boolean) => void` |  | "Change"e basılınca `true` ile çalışır. |
| `below` | `ReactNode` |  | Kartın altında duran: katlıyken sıradaki iş, açıkken bu işin kalanı. Kartın kenarıyla birlikte kayar. |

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

<summary>FoldCard okur: 8 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `card.basis` | 280 px | `ref.size.280` |
| `fold-card.fill` | açık `#ffffff`, koyu `#2f1d52` | `surface.default` |
| `fold-card.gap` | 32 px | `space.lg` |
| `fold-card.padding.open` | 24 px | `space.md` |
| `fold-card.padding.row` | 12 px | `inner.md` |
| `fold-card.radius` | 24 px | `radius.card` |
| `fold-card.separator` | 16 px | `space.sm` |
| `fold-card.text-basis` | 120 px | `ref.size.120` |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.fade` `space.md` `text.default` `text.soft` `type.field.md` `type.label`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Collapsible</strong></td><td>İçeriğin devamını yerinde açan tek buton.</td><td><a href="collapsible.md">collapsible.md</a></td><td></td></tr><tr><td><strong>Accordion</strong></td><td>Başlıkları alt alta duran, istenen bölümü yerinde açılan içerik.</td><td><a href="accordion.md">accordion.md</a></td><td></td></tr><tr><td><strong>Form</strong></td><td>Birlikte gönderilen alanları denetler, hatayı alanına götürür, kaydın sonucunu söyler.</td><td><a href="form.md">form.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="card.md">card.md</a></td><td></td></tr></tbody></table>
