---
description: "Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir."
icon: table
tone: notice
keywords:
  - "ProgressBar"
  - "ilerleme çubuğu yüzde"
  - "Veri ve içerik"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ProgressBar

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Veri ve içerik](grup-veri-ve-icerik.md) | React ve React Native | Çocuk ve Yetişkin |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=progress-bar--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=progress-bar--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 5 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/progress-bar--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Haftanın kelimesi, dosyanın yüklenmesi gibi sayılabilen bir iş sürerken.
- Süresi belli olmayan ama birkaç saniyeden uzun süren işte: `value={null}`.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Görevin içindeki soru sayısı gösterilecekse: [LessonProgress](lesson-progress.md)
- Okuma, dinleme, konuşma ve yazma gösterilecekse: [SkillProgress](skill-progress.md)
- Bekleme kısaysa: [Spinner](spinner.md)
- Kurulumun adımları gösterilecekse: [Stepper](stepper.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/progress-bar/count-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/progress-bar/count-yap.png" alt="Yap: Çocuk sayabildiği bir şey görüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Çocuk sayabildiği bir şey görüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/progress-bar/count-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/progress-bar/count-yapma.png" alt="Yapma: Çocuğa yüzde yazılmış."></picture></figure>

{% hint style="danger" %}
**Yapma.** Çocuğa yüzde yazılmış.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sekiz yaşında bir çocuk %60’ı bilmez, on kelimenin altısını bilir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/progress-bar/one-thing-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/progress-bar/one-thing-yap.png" alt="Yap: Çubuk tek bir işi gösteriyor."></picture></figure>

{% hint style="success" %}
**Yap.** Çubuk tek bir işi gösteriyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/progress-bar/one-thing-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/progress-bar/one-thing-yapma.png" alt="Yapma: Bir çubukta üç ayrı iş var."></picture></figure>

{% hint style="danger" %}
**Yapma.** Bir çubukta üç ayrı iş var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Farklı işler tek sayıda toplanınca sayının ne anlattığı kaybolur.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/progress-bar/no-debt-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/progress-bar/no-debt-yap.png" alt="Yap: Biten sayı yazıyor."></picture></figure>

{% hint style="success" %}
**Yap.** Biten sayı yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/progress-bar/no-debt-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/progress-bar/no-debt-yapma.png" alt="Yapma: Eksik kalan yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Eksik kalan yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kalan borcu saymak çocuğu geride hissettirir. Çubuk yapılanı gösterir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/progress-bar/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/progress-bar/parcalar.png" alt="ProgressBar bileşeninin numaralı parçaları: 1 Ad, 2 Sayı, 3 Çubuk"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Ad.** Neyin ilerlediğini söyler.
2. **Sayı.** Çubuğun söylediğini yazıyla söyler. Bitince yanına işaret gelir.
3. **Çubuk.** Kalınlığı 8, 12 ya da 20 px.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Yükseklik | Varsayılan |
| --- | --- | --- |
| **sm** | 8 px |  |
| **md** | 12 px | Her ekranda |
| **lg** | 20 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Sınır** | Değer `max` sayısını aşarsa çubuk dolu kalır, taşmaz. |
| **Süresi bilinmeyen** | Sayı yerine "In progress" yazar, parça gidip gelir. |
| **Uzun ad** | Alt satıra iner, sayı sağ altta kalır. |
| **Gizli ad** | `hideLabel` ile sayı çubuğun yanına geçer. Ekran okuyucu adı yine söyler. |
| **Dar kap** | Çubuk kapla kısalır, sayı bölünmez. Adın ya da çubuğun yanında yer yoksa sayı alta iner. |
| **Boş hâl** | Sıfırda çubuk boş görünür ve sayı yazar. Süresi bilinmeyen işte `value={null}` verilir. `max` henüz gelmediyse çubuk boş durur. |
| **Hata hâli** | `status="danger"` ile çubuk geldiği yerde durur ve kırmızıya döner, `message` ne yapılacağını söyler. Yalnızca yetişkin ekranında. Çocuk ekranında çubuk yerinde kalır, nedenini `Alert` söyler. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Değer artınca** | Çubuk sağa kayar. Kabı kıpırdamaz. | `motion.progress` |
| **Dolunca** | Sayının yanında yeşil işaret oturur. | `motion.check` |
| **İş durunca** | Çubuk yerinden oynamaz. Rengi değişir, altına cümlesi gelir. | `motion.state` |
| **Süre bilinmiyorsa** | Parça gidip gelir. Azaltılmış harekette başta durur. | `motion.loading` |

{% tabs %}

{% tab title="React" %}

{% code title="progress-bar.css" %}
```css
/* Dolunca */
.progress-bar__mark {
  animation: tg-settle var(--tg-motion-check) backwards;
}

/* İş durunca */
.progress-bar__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.progress-bar[data-selected] .progress-bar__fill {
  opacity: 1;
}
```
{% endcode %}

{% code title="Bileşenle" %}
```tsx
<ProgressBar label="Loading" value={null} />
```
{% endcode %}

{% code title="Çubuğun dolması" %}
```css
.bar {
  overflow: clip;
  inline-size: 16rem; /* token-dışı: örneğin ölçüsü */
  block-size: 20px; /* token-dışı: örneğin ölçüsü */
  border-radius: var(--tg-radius-full);
  background-color: var(--tg-fill-progress-empty);
}

.bar__fill {
  block-size: 100%;
  border-radius: inherit;
  background-color: var(--tg-fill-progress-full);

  /* Genişlik değil konum canlanır: sayfa yeniden dizilmez. */
  transform: translateX(calc((var(--ratio) - 1) * 100%));
  transition: transform var(--tg-motion-progress);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { ProgressBar, animate, settleFrom, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Dolunca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.check])} />

// İş durunca
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

// Süre bilinmiyorsa
<ProgressBar label="Loading" value={null} />
```
{% endcode %}

{% code title="Çubuğun dolması" %}
```tsx
import { useState } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Button, Stack, transition, useTokens } from '@tofygo/react-native';

export default function Bar() {
  const t = useTokens();
  const [done, setDone] = useState(2);

  return (
    <Stack gap="sm">
      <View
        accessibilityRole="progressbar"
        accessibilityLabel="Lesson"
        accessibilityValue={{ min: 0, max: 10, now: done }}
        // token-dışı: örneğin ölçüsü
        style={{ width: 256, height: 20, overflow: 'hidden', borderRadius: t.radius.full, backgroundColor: t.fill.progress.empty }}
      >
        <Animated.View
          style={[
            // Genişlik değil konum canlanır: ekran yeniden dizilmez.
            { height: '100%', borderRadius: t.radius.full, backgroundColor: t.fill.progress.full, transform: [{ translateX: `${(done / 10 - 1) * 100}%` }] },
            transition(t.motion.progress, 'transform'),
          ]}
        />
      </View>
      <Button size="sm" variant="secondary" onPress={() => setDone(done === 10 ? 2 : done + 1)}>
        Next
      </Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Ad işin adıdır, "Progress" değildir.
- Yüzde yalnızca yetişkin ekranında `valueLabel` ile yazılır.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Words this week* | *Progress: 60%* |
| Yetişkin | *Uploading class list* | *Please wait* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Words this week, progress bar, 6 of 10
>
> Saving your drawing, progress bar, In progress

- Dolu ve boş kısım arasında en az 3:1 kontrast vardır.
- Değer değişince kendiliğinden okunmaz. Bitince haber gerekiyorsa `Toast` kullanılır.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ProgressBarExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Card, ProgressBar, Stack } from '@tofygo/react';

export default function Example() {
  const [learned, setLearned] = useState(6);
  return (
    <Card>
      <Stack gap="md" align="stretch">
        <ProgressBar label="Words this week" value={learned} max={10} />
        <Button disabled={learned === 10} onPress={() => setLearned(learned + 1)}>
          Learn a word
        </Button>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ProgressBarExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Card, ProgressBar, Stack } from '@tofygo/react-native';

export default function Example() {
  const [learned, setLearned] = useState(6);
  return (
    <Card>
      <Stack gap="md" align="stretch">
        <ProgressBar label="Words this week" value={learned} max={10} />
        <Button disabled={learned === 10} onPress={() => setLearned(learned + 1)}>
          Learn a word
        </Button>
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
| `label` (zorunlu) | `string` |  | Neyin ilerlediği: "Words this week". |
| `value` (zorunlu) | `number \| null` |  | `null` ise ne kadar süreceği bilinmiyor. |
| `hideLabel` | `boolean` |  | Ad görünmez, ekran okuyucu yine söyler. Sayı çubuğun yanına geçer. |
| `max` | `number` | `100` | Hepsi kaç? Verilmezse 100. |
| `valueLabel` | `string` |  | Yanındaki yazı. Verilmezse "6 / 10". Yüzde yalnızca `adult` ekranında yazılır. |
| `status` | `'default' \| 'danger'` | `'default'` | `danger`: iş durdu. Çubuk kaldığı yerde kırmızıya döner. Yalnızca yetişkin ekranında. |
| `message` | `string` |  | Çubuğun altındaki cümle: ne olduğu ve ne yapılacağı. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Çubuğun kalınlığı: 8, 12 ya da 20 px. |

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

<summary>ProgressBar okur: 13 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `progress.empty` | açık `#d7cbf7`, koyu `#5b4386` | `fill.progress.empty` |
| `progress.full` | açık `#8350da`, koyu `#b596e9` | `fill.progress.full` |
| `progress.height.sm` | 8 px |  |
| `progress.height.md` | 12 px |  |
| `progress.height.lg` | 20 px |  |
| `progress.radius` | 9999 px | `radius.full` |
| `progress-bar.danger-fill` | açık `#c62838`, koyu `#ff8e93` | `fill.danger.default` |
| `progress-bar.gap` | 8 px | `space.xs` |
| `progress-bar.label` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `progress-bar.least` | 64 px |  |
| `progress-bar.space` | 16 px | `space.sm` |
| `progress-bar.value` | Atkinson Hyperlegible Next 700, 15/1.4 | `type.helper-strong` |
| `progress-bar.wait-width` | 0.4 |  |

</details>

Doğrudan okuduğu anlamsal değerler: `line-width.control` `motion.loading` `motion.progress` `space.xs` `text.danger` `text.default` `text.soft` `type.helper`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>LessonProgress</strong></td><td>Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir.</td><td><a href="lesson-progress.md">lesson-progress.md</a></td><td></td></tr><tr><td><strong>SkillProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="skill-progress.md">skill-progress.md</a></td><td></td></tr><tr><td><strong>Spinner</strong></td><td>Bir şey beklenirken pati izinin dört parmağını sırayla doldurur.</td><td><a href="spinner.md">spinner.md</a></td><td></td></tr><tr><td><strong>Stepper</strong></td><td>Kısa bir kurulumun adımlarını, bulunulan yeri ve kalanını gösteren sıra.</td><td><a href="stepper.md">stepper.md</a></td><td></td></tr></tbody></table>
