---
description: "İlk kez gelene tek bir öğeyi gösteren, öğeyi kapatmayan balon."
icon: layer-group
tone: welcome
keywords:
  - "CoachMark"
  - "tanıtma balonu yeni özellik adım adım"
  - "tour onboarding spotlight new feature guide"
  - "Açılır katman"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# CoachMark

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Açılır katman](grup-acilir-katman.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 6 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/coach-mark--belge) |

## Ne zaman kullanılır

- Çocuk bir ekranı ilk kez açtıysa ve başlayacağı yer kendiliğinden anlaşılmıyorsa.
- Yeni gelen bir özelliğin yeri bir kez gösterilecekse.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=coach-mark--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=coach-mark--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Soru cevaplanmadan önce sorunun ya da şıkların yanında: cevabı gösterdiği sanılır: [HintButton](hint-button.md)
- Açıklama her gelişte gerekliyse: [Tooltip](tooltip.md)
- Bilgi okunmadan devam edilemiyorsa, onu ekrana yazın: [Text](text.md)
- Karar ya da form gerekiyorsa: [Dialog](dialog.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/coach-mark/one-thing-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/coach-mark/one-thing-yap.png" alt="Doğru: Ekranda tek balon, tek öğe."></picture></figure>

{% hint style="success" %}
**Doğru.** Ekranda tek balon, tek öğe.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/coach-mark/one-thing-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/coach-mark/one-thing-yapma.png" alt="Yanlış: Bir ekranda iki balon birden açık."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Bir ekranda iki balon birden açık.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Balon "buraya bak" der. İki yere birden bakılmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/coach-mark/not-the-answer-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/coach-mark/not-the-answer-yap.png" alt="Doğru: Balon dinleme butonunu gösteriyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Balon dinleme butonunu gösteriyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/coach-mark/not-the-answer-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/coach-mark/not-the-answer-yapma.png" alt="Yanlış: Cevaplanmamış soruda bir şıkkı gösteriyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Cevaplanmamış soruda bir şıkkı gösteriyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Gösterilen şık doğru cevap sanılır. Yardım gerekiyorsa sırası bellidir: dinle, ipucu, cevap.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/coach-mark/say-what-to-do-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/coach-mark/say-what-to-do-yap.png" alt="Doğru: Cümle ne yapılacağını söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Cümle ne yapılacağını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/coach-mark/say-what-to-do-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/coach-mark/say-what-to-do-yapma.png" alt="Yanlış: Cümle öğenin ne olduğunu anlatıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Cümle öğenin ne olduğunu anlatıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk tanımı değil işi hatırlar. Cümle en çok sekiz kelimedir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/coach-mark/three-steps-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/coach-mark/three-steps-yap.png" alt="Doğru: Gezi iki adım."></picture></figure>

{% hint style="success" %}
**Doğru.** Gezi iki adım.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/coach-mark/three-steps-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/coach-mark/three-steps-yapma.png" alt="Yanlış: Gezi dokuz adım."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Gezi dokuz adım.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Üçüncüden sonra okunmaz. Kalan adımı, kişi o ekrana ilk geldiğinde gösterin.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/coach-mark/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/coach-mark/parcalar.png" alt="CoachMark bileşeninin numaralı parçaları: 1 Çerçeve, 2 Balon, 3 Karakter, 4 Cümle, 5 Tek buton"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Çerçeve.** Gösterilen öğeyi 8 px dışından sarar, kenarı balonunkiyle aynıdır. Öğenin arkasında durur, dokunuşu almaz.
2. **Balon.** İki temada da beyazdır. Kuyruğu öğenin ortasına bakar. En geniş hâli 320 px.
3. **Karakter.** Çocuk ekranında bir kez gösterir ve durur. Süstür, okunmaz. Yetişkin ekranında ve karakteri olmayan markada yeri de yoktur.
4. **Cümle.** Ne yapılacağını söyleyen tek cümle.
5. **Tek buton.** "Got it", sırada bir adım daha varsa "Next".

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Öğeye dokunma** | Perde yoktur, öğe kullanılabilir kalır. Dokununca öğenin işi yapılır ve balon kapanır. |
| **Dışarı dokunma** | Balonu kapatır. Dokunulan yerin işi de yapılır, kişi iki kez dokunmaz. |
| **Adımlar** | `onNext` verilirse buton "Next" olur ve yalnızca onu çağırır: sıradaki balonu uygulama açar. Başka her kapanış `onOpenChange(false)` ile bildirilir. |
| **Bir kez gösterme** | Gösterildiğini bileşen saklamaz. `onOpenChange` gelince uygulama yazar ve bir daha açmaz. |
| **Yer yoksa** | Balon karşı yana geçer, yanlara sığmıyorsa alta ya da üste iner. Öğenin üstünü örtmez, kuyruğu yine öğeye bakar. |
| **Karakterin eli** | Çizim aynalanmaz, el hep aynı yanı gösterir. `placement="start"` ile karakter öğeye bitişik durur ve eli ona uzanır. |
| **Sayfa kayınca** | Açılınca ekranın dışındaki öğe görünür yere gelir. Balon öğeyle birlikte kayar. Öğe gizlenince kapanır, görününce geri gelir. |
| **Dar kap** | Balon ekranın iki kenarından 12 px içeride kalır. Yazı karakterin yanına sığmazsa üstüne çıkar. |
| **Uzun metin** | Cümle alt satıra iner. Üç satırı geçen cümle balona değil ekrana yazılır. |
| **Boş hâl** | Yoktur: cümle ve gösterilen öğe zorunludur. |
| **Hata hâli** | Hata balonda söylenmez, çünkü dışarı dokununca kapanır. `Alert` kullanılır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılınca** | Balon öğenin yönünden büyür, çerçeve belirir. Ardından karakter bir kez gösterir. | `motion.open` `motion.fade` |
| **Kapanınca** | Balon öğeye doğru küçülür ve silinir. | `motion.close` `motion.fade` |
| **Azaltılmış harekette** | Balon yerinde belirir, karakter gösteren karede durur. | `motion.fade` |

{% tabs %}

{% tab title="React" %}

{% code title="coach-mark.css" %}
```css
/* Açılınca */
.coach-mark__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.coach-mark__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
}

/* Kapanınca */
.coach-mark[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}

/* Azaltılmış harekette */
.coach-mark {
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

// Açılınca
<Animated.View
  style={[
    { transformOrigin: origin, opacity: open ? 1 : 0, transform: [{ scale: open ? 1 : t.overlay.scale }] },
    transitions([open ? t.motion.open : t.motion.close, 'transform'], [t.motion.fade, 'opacity']),
  ]}
/>

// Kapanınca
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

- Tek cümle, sonunda nokta.
- Fiille başlar ya da neyin nerede olduğunu söyler.
- Özelliği övmez, yeni olduğunu söylemez.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Tap here to listen.* | *Welcome! Discover our amazing new listening feature!* |
| Yetişkin | *Print the class report from here.* | *This is the print button.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Tap here to listen.
>
> Your stamps live here. 1 of 3

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Balonun butonu gösterilen öğeden hemen sonraki duraktır. |
| <kbd>Escape</kbd> | Yalnızca balonu kapatır. Odak balondaysa öğeye döner. |

- Açılınca odak yerinde kalır, cümle okunur. "Next" ile gelen balonda odak yeni butona geçer.
- Native’de balon ekranın üstünde çizilir, okuyucu onu içeriğin sonunda bulabilir. Gösterilen öğe balon kapanmadan da kullanılır.
- Android geri tuşu balonu kapatır. iOS’ta okuyucunun imleci balondayken iki parmakla Z çizmek de kapatır.
- Çerçeve ve karakter okunmaz. Ne olduğunu cümle tek başına söyler.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="CoachMarkExample.tsx" %}
```tsx
import { useState } from 'react';
import { ListenIcon, PassportIcon } from '@tofygo/icons';
import { Button, CoachMark, IconButton, Stack } from '@tofygo/react';

export default function Example() {
  /** 0: gezi bitti. Uygulama bunu saklar, gelen kişi ikinci kez görmez. */
  const [step, setStep] = useState(1);
  const end = () => setStep(0);
  return (
    <Stack direction="horizontal" gap="lg" align="center">
      <CoachMark open={step === 1} onOpenChange={end} onNext={() => setStep(2)} step={{ index: 1, count: 2 }} message="Your stamps live here.">
        <IconButton icon={PassportIcon} label="Passport" variant="secondary" />
      </CoachMark>
      <CoachMark open={step === 2} onOpenChange={end} step={{ index: 2, count: 2 }} message="Tap here to listen.">
        <Button icon={ListenIcon}>Listen</Button>
      </CoachMark>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="CoachMarkExample.tsx" %}
```tsx
import { useState } from 'react';
import { ListenIcon, PassportIcon } from '@tofygo/icons';
import { Button, CoachMark, IconButton, Stack } from '@tofygo/react-native';

export default function Example() {
  /** 0: gezi bitti. Uygulama bunu saklar, gelen kişi ikinci kez görmez. */
  const [step, setStep] = useState(1);
  const end = () => setStep(0);
  return (
    <Stack direction="horizontal" gap="lg" align="center">
      <CoachMark open={step === 1} onOpenChange={end} onNext={() => setStep(2)} step={{ index: 1, count: 2 }} message="Your stamps live here.">
        <IconButton icon={PassportIcon} label="Passport" variant="secondary" />
      </CoachMark>
      <CoachMark open={step === 2} onOpenChange={end} step={{ index: 2, count: 2 }} message="Tap here to listen.">
        <Button icon={ListenIcon}>Listen</Button>
      </CoachMark>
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
| `children` (zorunlu) | `ReactElement` |  | Gösterilen öğe: Button, IconButton, SpeakButton. |
| `open` (zorunlu) | `boolean` |  | Açık mı? Verilirse siz yönetirsiniz. |
| `onOpenChange` (zorunlu) | `(open: boolean) => void` |  | Kapanınca `false` ile çalışır. Kişi bunu bir daha görmez: uygulama saklar. |
| `message` (zorunlu) | `string` |  | Tek cümle, ne yapılacağı: "Tap here to listen." Çocukta en fazla sekiz kelime. |
| `step` | `{ index: number; count: number }` |  | Sıradaki yeri: `{ index: 2, count: 3 }`. Üçten çok adım gösterilmez. |
| `onNext` | `() => void` |  | Sırada bir adım daha varsa. Verilirse buton "Next" olur. |
| `placement` | `'top' \| 'bottom' \| 'start' \| 'end'` | `'bottom'` | İstenen yön. Sığmazsa kendisi değiştirir. |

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

<summary>CoachMark okur: 19 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `character-stage.size.sm` | 128 px | `ref.size.128` |
| `coach-mark.border` | açık `#d7cbf7`, koyu `#5b4386` | `overlay.border` |
| `coach-mark.character` | 160 px | `ref.size.160` |
| `coach-mark.fill` | açık `#ffffff`, koyu `#3a2462` | `surface.overlay` |
| `coach-mark.gap` | 12 px | `inner.md` |
| `coach-mark.halo` | 8 px | `space.xs` |
| `coach-mark.halo-fill` | açık `#b596e9`, koyu `#4a3175` | `tone.welcome.surface` |
| `coach-mark.offset` | 24 px | `space.md` |
| `coach-mark.padding` | 16 px | `inner.lg` |
| `coach-mark.radius` | 20 px | `radius.control.lg` |
| `coach-mark.soft` | açık `#5f5180`, koyu `#d7cbf7` | `text.soft` |
| `coach-mark.step-type` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `coach-mark.tail` | 32 px | `ref.size.32` |
| `coach-mark.text` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `coach-mark.type` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `coach-mark.width` | 320 px | `ref.size.320` |
| `coach-mark.words-width` | 120 px | `ref.size.120` |
| `overlay.edge` | 12 px | `inner.md` |
| `overlay.scale` | 0.96 | `scale.layer` |

</details>

Doğrudan okuduğu anlamsal değerler: `layer.tooltip` `line-width.control` `line-width.divider` `motion.close` `motion.fade` `motion.open` `space.xs`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Tooltip</strong></td><td>Bir butona bağlı, bir cümlelik açıklama.</td><td><a href="tooltip.md">tooltip.md</a></td><td></td></tr><tr><td><strong>Popover</strong></td><td>Bir butonun yanında açılan, ekranı kapatmayan küçük bilgi paneli.</td><td><a href="popover.md">popover.md</a></td><td></td></tr><tr><td><strong>HintButton</strong></td><td>İkinci denemeden sonra çocuğa bakılacak yeri söyleyen, bedelsiz ipucu.</td><td><a href="hint-button.md">hint-button.md</a></td><td></td></tr><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="character-stage.md">character-stage.md</a></td><td></td></tr></tbody></table>
