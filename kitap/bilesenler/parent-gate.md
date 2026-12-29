---
description: "Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere."
icon: hourglass-half
tone: record
keywords:
  - "ParentGate"
  - "ebeveyn kapısı yetişkin onayı"
  - "parental gate adult check store settings lock"
  - "Durum"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ParentGate

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Durum](grup-durum.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 3 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/parent-gate--belge) |

## Ne zaman kullanılır

- Mağazanın, dış bağlantının ve ayarların önünde.
- Çocuk ekranında duran ama yetişkinin yapacağı bir işten önce.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=parent-gate--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=parent-gate--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Yetişkin zaten kendi ekranındaysa ve yalnızca onay isteniyorsa: [Dialog](dialog.md)
- Hesaba kodla giriliyorsa: [PinInput](pin-input.md)
- Çocuğa sayı sorusu soruluyorsa: [NumberPad](number-pad.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/parent-gate/no-lock-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/parent-gate/no-lock-yap.png" alt="Doğru: Kime sorulacağı yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Kime sorulacağı yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/parent-gate/no-lock-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/parent-gate/no-lock-yapma.png" alt="Yanlış: &quot;Locked&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** "Locked" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kilit çocuğa bir şeyin ondan saklandığını söyler. Yetişkine sormak ise yapabileceği bir iştir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/parent-gate/new-question-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/parent-gate/new-question-yap.png" alt="Doğru: Tutmayınca yeni soru geliyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Tutmayınca yeni soru geliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/parent-gate/new-question-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/parent-gate/new-question-yapma.png" alt="Yanlış: Tutmayınca kalan deneme sayılıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Tutmayınca kalan deneme sayılıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kapıdaki kişi çoğu zaman acelesi olan bir ebeveyndir. Bekletmek onu durdurur, çocuğu durdurmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/parent-gate/plain-gate-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/parent-gate/plain-gate-yap.png" alt="Doğru: Kapı sade."></picture></figure>

{% hint style="success" %}
**Doğru.** Kapı sade.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/parent-gate/plain-gate-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/parent-gate/plain-gate-yapma.png" alt="Yanlış: Kapıda Tofy var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Kapıda Tofy var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kapı bir oyuna benzerse çocuk onu çözmeye çalışır. Sıkıcı olması işini yapmasını sağlar.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/parent-gate/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/parent-gate/parcalar.png" alt="ParentGate bileşeninin numaralı parçaları: 1 Başlık, 2 Açıklama, 3 Soru, 4 Tuşlar, 5 Kapatma butonu"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Başlık.** Çocuğa ne yapacağını söyler: bir yetişkine sor.
2. **Açıklama.** Kapının arkasında ne olduğu, tek cümle.
3. **Soru.** Çarpım tablosunda olmayan iki sayı. Her açılışta değişir.
4. **Tuşlar.** Üç sütun rakam, silme ve onay.
5. **Kapatma butonu.** Çocuk buradan tek dokunuşla geri döner.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Açılınca** | Web’de odak yanıt alanındadır, yetişkin hemen yazar. Ekran klavyesi açılmaz, tuşlar ekrandadır. |
| **Doğru cevap** | Pencere kapanır, `onPass` çalışır. Odak kapıyı açan butona döner. |
| **Hata hâli** | Tutmayan cevapta ceza, bekletme ve deneme sınırı yoktur. Sade bir cümle ve yeni bir soru gelir. |
| **Dar pencere** | Ekranın altına yaslanır, tuşlar başparmağın yetiştiği yerde durur. |
| **Alçak ekran** | Yatay telefonda pencerenin içi kayar. Yeni soru gelince pencere ona geri döner, yetişkin soruyu aramaz. |
| **Güvenlik** | Bu bir şifre değildir, küçük çocuğu durduran bir eşiktir. Satın alma ayrıca mağazanın kendi onayını ister. |
| **Test** | `createQuestion` sabit bir soru verir. Ürün ekranında verilmez. |
| **Uzun metin** | Açıklama alt satıra iner. Pencere sığmazsa içi kayar, başlık yerinde kalır. |
| **Boş hâl** | Sayı yazılmadan onay tuşu kapalıdır. `description` verilmezse hazır cümle yazar. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Açılınca** | Pencere onu açan butonun yönünden büyür. Dar ekranda alttan gelir. | `motion.open` `motion.sheet` `motion.fade` |
| **Tuşa basınca** | Tuş koyulaşır, bırakınca izi yavaşça silinir. | `motion.press-in` `motion.trace` |

{% tabs %}

{% tab title="React" %}

{% code title="parent-gate.css" %}
```css
/* Açılınca */
.parent-gate__panel {
  transform-origin: var(--trigger-anchor-point, center);
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: scale(var(--tg-overlay-scale));
  }
}

.parent-gate__panel[data-closing] {
  opacity: 0;
  transform: scale(var(--tg-overlay-scale));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-fade);
}

/* Tuşa basınca */
.parent-gate__tone {
  opacity: 0;
  transition: opacity var(--tg-motion-trace);
}

.parent-gate:active .parent-gate__tone {
  opacity: 1;
  transition: opacity var(--tg-motion-press-in);
}
```
{% endcode %}

{% code title="Alttan gelen panel" %}
```css
.panel {
  inset-block: auto 0;
  inline-size: 100%;
  max-inline-size: none;
  margin: 0;
  padding: var(--tg-space-lg) var(--tg-space-md);
  border: 0;
  border-radius: var(--tg-radius-card) var(--tg-radius-card) 0 0;
  background-color: var(--tg-surface-overlay);
  color: var(--tg-text-default);
  opacity: 0;
  transform: translateY(100%);

  /* Kapanırken: yerinden kalkar gibi hızla iner. */
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close),
    display var(--tg-motion-close) allow-discrete,
    overlay var(--tg-motion-close) allow-discrete;
}

.panel[open] {
  opacity: 1;
  transform: none;

  /* Açılırken: alttan akar. */
  transition:
    transform var(--tg-motion-sheet),
    opacity var(--tg-motion-fade),
    display var(--tg-motion-sheet) allow-discrete,
    overlay var(--tg-motion-sheet) allow-discrete;

  @starting-style {
    opacity: 0;
    transform: translateY(100%);
  }
}

.panel::backdrop {
  background-color: var(--tg-scrim);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { transition, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Açılınca
<Animated.View
  style={[
    { transformOrigin: origin, opacity: open ? 1 : 0, transform: [{ scale: open ? 1 : t.overlay.scale }] },
    transitions([open ? t.motion.open : t.motion.close, 'transform'], [t.motion.fade, 'opacity']),
  ]}
/>

// Tuşa basınca
<Animated.View
  style={[
    { opacity: pressed ? 1 : 0 },
    transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity'),
  ]}
/>
```
{% endcode %}

{% code title="Alttan gelen panel" %}
```tsx
import { useState } from 'react';
import { Modal, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Button, Stack, Text, animate, slideUp, useTokens } from '@tofygo/react-native';

export default function Panel() {
  const t = useTokens();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="secondary" onPress={() => setOpen(true)}>
        Open
      </Button>
      <Modal visible={open} transparent onRequestClose={() => setOpen(false)}>
        <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: t.scrim }}>
          <Animated.View
            style={[
              { padding: t.space.lg, borderTopLeftRadius: t.radius.card, borderTopRightRadius: t.radius.card, backgroundColor: t.surface.overlay },
              // Alttan akar.
              animate([slideUp, t.motion.sheet]),
            ]}
          >
            <Stack gap="md">
              <Text size="question">Next stop: London</Text>
              <Button onPress={() => setOpen(false)}>Close</Button>
            </Stack>
          </Animated.View>
        </View>
      </Modal>
    </>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Başlık çocuğa, açıklama yetişkine de hitap eder.
- "Locked", "Forbidden", "Wrong" yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Ask a grown-up* | *Locked* |
| Çocuk | *Not yet. Here is a new question.* | *Wrong answer. 2 tries left.* |
| Yetişkin | *Settings are for grown-ups.* | *Access denied* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Ask a grown-up, dialog, Settings are for grown-ups.
>
> Answer, edit text
>
> Not yet. Here is a new question. What is 15 × 4?

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Kapatma, sayı alanı ve tuşlar arasında gezer. Pencereden çıkmaz. |
| <kbd>0-9</kbd> <kbd>Backspace</kbd> | Alanda ya da tuşların üstündeyken yazar ve siler. |
| <kbd>Enter</kbd> | Alandayken cevabı onaylar. |
| <kbd>Esc</kbd> | Kapatır ve geri döner. |

- Native’de ekran okuyucu önce başlığa gelir, soru sonra okunur.
- Yeni soru gelince ekran okuyucu cümleyi ve soruyu birlikte söyler.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ParentGateExample.tsx" %}
```tsx
import { useState } from 'react';
import { SettingsIcon } from '@tofygo/icons';
import { Button, Heading, ParentGate, Stack } from '@tofygo/react';

export default function Example() {
  const [asking, setAsking] = useState(false);
  const [settings, setSettings] = useState(false);
  return (
    <Stack gap="md" align="start">
      <Button variant="secondary" icon={SettingsIcon} onPress={() => setAsking(true)}>
        Settings
      </Button>
      {settings && <Heading level={2}>Settings</Heading>}
      <ParentGate open={asking} onOpenChange={setAsking} onPass={() => setSettings(true)} description="Settings are for grown-ups." />
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ParentGateExample.tsx" %}
```tsx
import { useState } from 'react';
import { SettingsIcon } from '@tofygo/icons';
import { Button, Heading, ParentGate, Stack } from '@tofygo/react-native';

export default function Example() {
  const [asking, setAsking] = useState(false);
  const [settings, setSettings] = useState(false);
  return (
    <Stack gap="md" align="start">
      <Button variant="secondary" icon={SettingsIcon} onPress={() => setAsking(true)}>
        Settings
      </Button>
      {settings && <Heading level={2}>Settings</Heading>}
      <ParentGate open={asking} onOpenChange={setAsking} onPass={() => setSettings(true)} description="Settings are for grown-ups." />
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
| `open` (zorunlu) | `boolean` |  | Açık mı? Verilirse siz yönetirsiniz. |
| `onOpenChange` (zorunlu) | `(open: boolean) => void` |  | Açılınca `true`, kapanınca `false` ile çalışır. |
| `onPass` (zorunlu) | `() => void` |  | Soru doğru yanıtlanınca. |
| `description` | `string` |  | Kapının arkasında ne var: "Settings are for grown-ups." |
| `createQuestion` | `() => GateQuestion` |  | Testte sabit soru verilir. |

### GateQuestion

Kapıdaki çarpma sorusu.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `a` (zorunlu) | `number` |  |  |
| `b` (zorunlu) | `number` |  |  |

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

<summary>ParentGate okur: 6 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `dialog.width.sm` | 400 px | `ref.size.400` |
| `number-pad.max-width.md` | 280 px | `ref.size.280` |
| `parent-gate.gap` | 16 px | `space.sm` |
| `parent-gate.note` | Atkinson Hyperlegible Next 400, 15/1.4 | `type.helper` |
| `parent-gate.note-gap` | 8 px | `space.xs` |
| `parent-gate.question` | Atkinson Hyperlegible Next 700, 28/1.2 | `type.number` |

</details>

Doğrudan okuduğu anlamsal değerler: `size.icon.sm`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Dialog</strong></td><td>Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere.</td><td><a href="dialog.md">dialog.md</a></td><td></td></tr><tr><td><strong>NumberPad</strong></td><td>Sayıyı büyük tuşlarla yazdırır, telefonun klavyesini açmaz.</td><td><a href="number-pad.md">number-pad.md</a></td><td></td></tr><tr><td><strong>PinInput</strong></td><td>Kısa bir kodu karakter karakter gösteren tek alan.</td><td><a href="pin-input.md">pin-input.md</a></td><td></td></tr><tr><td><strong>Sheet</strong></td><td>Ekranın altından gelen, parmakla aşağı çekilerek kapanan panel.</td><td><a href="sheet.md">sheet.md</a></td><td></td></tr></tbody></table>
