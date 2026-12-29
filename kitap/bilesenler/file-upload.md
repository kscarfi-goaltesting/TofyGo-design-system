---
description: "Yetişkinin dosya verdiği alan: seçer ya da bırakır, her dosya bir satır olur."
icon: pen-to-square
tone: calm
keywords:
  - "FileUpload"
  - "dosya yükleme dosya yükle belge ekle"
  - "file attachment dropzone browse"
  - "Form"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# FileUpload

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Form](grup-form.md) | React ve React Native | Yetişkin | [Storybook'ta 5 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/file-upload--belge) |

## Ne zaman kullanılır

- Öğretmen kelime listesi ya da sınıf listesi yükler.
- Dosyanın türü ve boyu baştan bellidir.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=file-upload--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=file-upload--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Çocuk ekranında. Çocuktan dosya ve fotoğraf istenmez
- Çocuğun resmi gösterilecekse. Fotoğraf yerine hayvanlı avatar vardır: [Avatar](avatar.md)
- Birkaç satır yazı yetiyorsa: [Textarea](textarea.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/file-upload/say-limits-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/file-upload/say-limits-yap.png" alt="Doğru: Tür ve en büyük boy alanda yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Tür ve en büyük boy alanda yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/file-upload/say-limits-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/file-upload/say-limits-yapma.png" alt="Yanlış: Alan neyi aldığını söylemiyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Alan neyi aldığını söylemiyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sınırı seçtikten sonra öğrenen kişi dosyayı iki kez hazırlar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/file-upload/say-next-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/file-upload/say-next-yap.png" alt="Doğru: Satır ne yapılacağını söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Satır ne yapılacağını söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/file-upload/say-next-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/file-upload/say-next-yapma.png" alt="Yanlış: Satırda hata kodu var."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Satırda hata kodu var.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kod kimseye bir sonraki adımı göstermez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/file-upload/say-what-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/file-upload/say-what-yap.png" alt="Doğru: Ad dosyanın ne olduğunu, açıklama içini söylüyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Ad dosyanın ne olduğunu, açıklama içini söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/file-upload/say-what-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/file-upload/say-what-yapma.png" alt="Yanlış: Ad yalnızca &quot;Upload&quot;."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Ad yalnızca "Upload".
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekran okuyucu yalnızca alanın adını okuduğunda da ne isteneceği bellidir.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/file-upload/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/file-upload/parcalar.png" alt="FileUpload bileşeninin numaralı parçaları: 1 Ad, 2 Dosya yeri, 3 Sınırlar, 4 Dosya satırı, 5 İlerleme, 6 Kaldır"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Ad.** Hangi dosyanın istendiğini söyler.
2. **Dosya yeri.** Bütün alan basılır ve dosya bırakılır. Kesik çizgi doldurulacak yer demektir.
3. **Sınırlar.** Alınan türler ve en büyük boy.
4. **Dosya satırı.** Ad, boy ve durum.
5. **İlerleme.** Yükleme sürerken çubuk ve giden boy.
6. **Kaldır.** Sorusuz kaldırır. Yarıda kalanda yanında yeniden dene durur.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Köşe | İç boşluk | İkonun yeri | Varsayılan |
| --- | --- | --- | --- | --- |
| **md** | 24 px | 24 px | 48 px | Yetişkin |
| **lg** | 24 px | 32 px | 64 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Seçme** | Bütün alan basılır. Web’de tarayıcının, native’de `openPicker` ile verilen seçici açılır. |
| **Bırakma** | Web’de dosya alana sürüklenebilir. Aynı iş butonla da yapılır. |
| **Hata hâli** | Uymayan dosya uygulamaya gitmez, nedeni alanın altında yazar. Yarıda kalan yükleme satırında kalır ve yeniden denenir. |
| **Tek dosya** | `multiple` yoksa dosya gelince yer kapanır, kaldırılınca geri gelir. |
| **Salt okunur** | Dosyalar okunur. Yer kapanır, kaldırma butonu yoktur. |
| **Çocuk ekranı** | Durmaz. Çocuk ekranında çizilirse geliştiriciyi uyarır. |
| **Yükleme** | Yüklemeyi uygulama yapar. Durumu `useFileUpload` tutar ve `files` ile gelir. |
| **Duyuru** | Başlayan, biten ve yarıda kalan her dosya ekran okuyucuya söylenir. |
| **Dar kap** | Alan kabını doldurur. Dosya satırında durum adın altında durur. Ada yer kalmazsa butonlar da alta iner. |
| **Uzun metin** | Uzun dosya adı alt satıra iner, uzantısı kesilmez. |
| **Boş hâl** | Dosya yokken yalnızca seçme alanı durur. Kabul edilen türler ve boy içinde yazar. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Dosya alanın üstüne gelince** | Yüzey tek renk olur ve "Drop to add" yazar. | `motion.state` |
| **Dosya eklenince** | Yeri kayarak açılır, satır alttan yerine oturur. | `motion.slide` `motion.place` `motion.fade` |
| **Dosya kaldırılınca** | Satır aşağı doğru solar, altındakiler kayarak yerini doldurur. | `motion.close` `motion.slide` |
| **Yükleme ilerleyince** | Çubuk uzar, geri gitmez. | `motion.progress` |

{% tabs %}

{% tab title="React" %}

{% code title="file-upload.css" %}
```css
/* Dosya alanın üstüne gelince */
.file-upload__fill {
  opacity: 0;
  transition: opacity var(--tg-motion-state);
}

.file-upload[data-selected] .file-upload__fill {
  opacity: 1;
}

/* Dosya eklenince */
.file-upload {
  animation:
    tg-slide-up var(--tg-motion-slide) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

.file-upload__value {
  animation:
    tg-rise var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
}

/* Dosya kaldırılınca */
.file-upload__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}

.file-upload[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}
```
{% endcode %}

{% code title="Çubuğun dolması" %}
```css
.bar {
  overflow: clip;
  inline-size: 16rem; /* token-dışı: örneğin ölçüsü */
  block-size: 20px; /* token-dışı: örneğin ölçüsü */
  border-radius: var(--tg-radius-bar);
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
import { animate, fade, rise, slideUp, transition, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Dosya alanın üstüne gelince
<Animated.View
  style={[
    { opacity: selected ? 1 : 0 },
    transition(t.motion.state, 'opacity'),
  ]}
/>

// Dosya eklenince
<Animated.View style={animate([slideUp, t.motion.slide], [fade, t.motion.fade])} />

<Animated.View style={animate([rise(t.offset.enter), t.motion.place], [fade, t.motion.fade])} />

// Dosya kaldırılınca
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
        style={{ width: 256, height: 20, overflow: 'hidden', borderRadius: t.radius.bar, backgroundColor: t.fill.progress.empty }}
      >
        <Animated.View
          style={[
            // Genişlik değil konum canlanır: ekran yeniden dizilmez.
            { height: '100%', borderRadius: t.radius.bar, backgroundColor: t.fill.progress.full, transform: [{ translateX: `${(done / 10 - 1) * 100}%` }] },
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

- Ad, dosyanın ne olduğunu söyler.
- Yarıda kalan satır ne yapılacağını söyler.
- Hata kodu yazılmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Yetişkin | *Word list* | *Upload* |
| Yetişkin | *This file is over 10 MB. Pick a smaller one.* | *Upload error 413.* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Word list, One word in each row. CSV, Up to 10 MB
>
> words.csv is uploaded.
>
> Remove words.csv, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | Alana, sonra her satırın butonlarına gelir. |
| <kbd>Enter ya da Boşluk</kbd> | Dosya seçiciyi açar. |

- Sürükleme tek yol değildir: klavye ve dokunma aynı işi yapar.
- Satır kaldırılınca odak sıradaki satıra, satır kalmadıysa alana geçer.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="FileUploadExample.tsx" %}
```tsx
import { Button, Card, FileUpload, Stack, useFileUpload } from '@tofygo/react';

export default function Example() {
  // Gerçek uygulamada onUpload yüklemeyi başlatır ve ilerledikçe upload.progress çağırır.
  const upload = useFileUpload({ onUpload: () => {} });
  return (
    <Card>
      <Stack gap="md">
        <FileUpload
          label="Word list"
          description="One word in each row."
          multiple
          accept={['.csv']}
          maxBytes={10 * 1024 * 1024}
          files={upload.items}
          onPick={upload.add}
          onRemove={upload.remove}
          onRetry={upload.retry}
          openPicker={() => Promise.resolve([{ name: 'example-words.csv', bytes: 48_000, uri: 'file:///example-words.csv' }])}
        />
        <Button disabled={upload.items.length === 0 || upload.isBusy}>Add the words</Button>
      </Stack>
    </Card>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="FileUploadExample.tsx" %}
```tsx
import { Button, Card, FileUpload, Stack, useFileUpload } from '@tofygo/react-native';

export default function Example() {
  // Gerçek uygulamada onUpload yüklemeyi başlatır ve ilerledikçe upload.progress çağırır.
  const upload = useFileUpload({ onUpload: () => {} });
  return (
    <Card>
      <Stack gap="md">
        <FileUpload
          label="Word list"
          description="One word in each row."
          multiple
          accept={['.csv']}
          maxBytes={10 * 1024 * 1024}
          files={upload.items}
          onPick={upload.add}
          onRemove={upload.remove}
          onRetry={upload.retry}
          openPicker={() => Promise.resolve([{ name: 'example-words.csv', bytes: 48_000, uri: 'file:///example-words.csv' }])}
        />
        <Button disabled={upload.items.length === 0 || upload.isBusy}>Add the words</Button>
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
| `onPick` (zorunlu) | `(files: PickedFile[]) => void` |  | Dosya seçilince ya da bırakılınca. Türü ya da boyu uymayanlar gelmez, kullanıcıya yazılır. |
| `label` (zorunlu) | `string` |  | Alanın adı. Hep görünür; kaybolan yer tutucu etiketin yerine geçmez. |
| `accept` | `readonly string[]` |  | Kabul edilen türler: `['application/pdf', '.csv']`. |
| `multiple` | `boolean` |  | Birden çok dosya seçilebilsin mi? |
| `maxBytes` | `number` |  | Bir dosyanın en büyük boyu, bayt. Sınır ekranda yazar. |
| `files` | `readonly UploadItem[]` | `[]` | Yüklenen dosyalar. Yüklemeyi uygulama yapar, durumunu buradan verir. |
| `onRemove` | `(id: string) => void` |  | Dosya listeden çıkarılınca kimliğiyle çalışır. |
| `onRetry` | `(id: string) => void` |  | “Try again” butonuna basılınca dosyanın kimliğiyle çalışır. |
| `openPicker` | `() => Promise<PickedFile[]>` |  | Yalnızca native: sistem dosya seçicisini açan işlev. Kütüphane bir seçiciye bağlanmaz. |
| `size` | `'md' \| 'lg'` | `'md'` | Boy. Aynı ad bütün bileşenlerde aynı basamaktır. |
| `name` | `string` |  | Formdaki adı. `Form` hatayı bu ada göre alana götürür; web'de gönderilen değerin de adıdır. |
| `hideLabel` | `boolean` |  | Etiketi görünmez yapar, ekran okuyucuya bırakır. Yalnızca anlamı çevresinden belli olan alanda. |
| `description` | `string` |  | Etiketin altındaki kısa açıklama. Yazmaya başlamadan önce okunur. |
| `message` | `string` |  | Alanın altındaki cümle. `status` ile birlikte sonucu ve ne yapılacağını söyler. |
| `status` | `'default' \| 'correct' \| 'not-yet' \| 'danger'` | `'default'` | Alanın sonucu. Kenar rengiyle birlikte ikon da değişir. Hata yetişkinde `danger`, çocukta `not-yet` olur. |
| `optional` | `boolean` |  | Boş bırakılabiliyorsa etiketin yanına "optional" yazar. Zorunlu alan yıldızla işaretlenmez. |
| `disabled` | `boolean` |  | Şu an kullanılamıyor. Yazısı okunur kalır. |
| `readOnly` | `boolean` |  | Değer okunur ve kopyalanır, değiştirilmez. |

### UploadItem

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `name` (zorunlu) | `string` |  | Dosyanın adı. |
| `bytes` | `number` |  | Bayt. |
| `state` (zorunlu) | `'loading' \| 'done' \| 'failed'` |  | Yükleniyor, bitti ya da yüklenemedi. |
| `progress` | `number` |  | 0 ile 1 arası. Bilinmiyorsa verilmez. |
| `message` | `string` |  | Yüklenemediyse ne yapılacağı: "This file is over 10 MB. Pick a smaller one." |

### PickedFile

Seçilen dosya. Web'de `file`, native'de `uri` doludur.

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `name` (zorunlu) | `string` |  | Dosyanın adı. |
| `bytes` | `number` |  | Bayt. |
| `mimeType` | `string` |  | Türü: `application/pdf`. |
| `file` | `Blob` |  | Yalnızca web: tarayıcının `File` nesnesi. |
| `uri` | `string` |  | Yalnızca native: dosyanın yeri. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLInputElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>FileUpload okur: 35 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `file-upload.border` | açık `#8066b4`, koyu `#9c86cc` | `border.placeholder` |
| `file-upload.choose-fill` | açık `#e3ddfc`, koyu `#5b4386` | `fill.secondary.default` |
| `file-upload.choose-height.md` | 40 px | `size.control.sm` |
| `file-upload.choose-height.lg` | 48 px | `size.control.md` |
| `file-upload.choose-padding` | 20 px | `inner.xl` |
| `file-upload.choose-padding-block` | 8 px | `inner.sm` |
| `file-upload.choose-radius.md` | 14 px | `radius.control.sm` |
| `file-upload.choose-radius.lg` | 16 px | `radius.control.md` |
| `file-upload.choose-text` | açık `#3a2462`, koyu `#f7f5ff` | `text.on-secondary` |
| `file-upload.choose-type.md` | Atkinson Hyperlegible Next 700, 16/1.2 | `type.control.sm` |
| `file-upload.choose-type.lg` | Atkinson Hyperlegible Next 700, 18/1.2 | `type.control.md` |
| `file-upload.danger-border` | açık `#c62838`, koyu `#ff8e93` | `border.danger` |
| `file-upload.disabled-border` | açık `#d7cbf7`, koyu `#5b4386` | `border.disabled` |
| `file-upload.disabled-fill` | açık `#efe8fb`, koyu `#3a2462` | `fill.disabled` |
| `file-upload.disabled-text` | açık `#5f5180`, koyu `#b596e9` | `text.disabled` |
| `file-upload.drop-fill` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `file-upload.drop-text` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `file-upload.drop-type` | Atkinson Hyperlegible Next 700, 20/1.2 | `type.control.lg` |
| `file-upload.fill` | açık `#ffffff`, koyu `#3a2462` | `surface.raised` |
| `file-upload.gap` | 16 px | `space.sm` |
| `file-upload.name` | Atkinson Hyperlegible Next 700, 18/1.3 | `type.label` |
| `file-upload.padding.md` | 24 px | `space.md` |
| `file-upload.padding.lg` | 32 px | `space.lg` |
| `file-upload.place.md` | 48 px | `ref.size.48` |
| `file-upload.place.lg` | 64 px | `ref.size.64` |
| `file-upload.place-fill` | açık `#efe8fb`, koyu `#241640` | `surface.sunken` |
| `file-upload.place-radius.md` | 16 px | `radius.inner` |
| `file-upload.place-radius.lg` | 24 px | `radius.card` |
| `file-upload.pressed` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `file-upload.radius` | 24 px | `radius.card` |
| `file-upload.row-fill` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `file-upload.row-gap` | 8 px | `space.xs` |
| `file-upload.row-padding` | 16 px | `space.sm` |
| `file-upload.row-radius` | 16 px | `radius.inner` |
| `file-upload.text-gap` | 4 px | `inner.xs` |

</details>

Doğrudan okuduğu anlamsal değerler: `border.focus` `line-width.control` `line-width.focus` `motion.state` `offset.enter` `offset.focus` `text.danger` `text.default` `text.soft` `type.body` `type.helper`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ProgressBar</strong></td><td>Süren bir işin ne kadarının bittiğini çubuk ve sayıyla gösterir.</td><td><a href="progress-bar.md">progress-bar.md</a></td><td></td></tr><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="text-field.md">text-field.md</a></td><td></td></tr><tr><td><strong>Textarea</strong></td><td>Birkaç cümlelik yazı alır ve yazı geldikçe uzar.</td><td><a href="textarea.md">textarea.md</a></td><td></td></tr><tr><td><strong>Alert</strong></td><td>Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır.</td><td><a href="alert.md">alert.md</a></td><td></td></tr></tbody></table>
