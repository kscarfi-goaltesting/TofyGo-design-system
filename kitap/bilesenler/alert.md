---
description: "Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır."
icon: layer-group
tone: welcome
keywords:
  - "Alert"
  - "uyarı hata mesajı bilgi kutusu bildirim"
  - "message warning info notice inline"
  - "Açılır katman"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Alert

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Açılır katman](grup-acilir-katman.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 11 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/alert--belge) |

## Ne zaman kullanılır

- Sayfanın bir bölümünü etkileyen durumu anlatmak için: mikrofon kapalı, dosya büyük.
- Bir işin sonucunu sayfada bırakmak için: kelime deftere girdi.
- Geri dönüşü olmayan bir işten önce yetişkine ne olacağını söylemek için.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=alert--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=alert--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Birkaç saniye görünüp gidecek kısa haberse: [Toast](toast.md)
- Bütün ekranı ilgilendiriyorsa, örneğin internet yoksa: [Banner](banner.md)
- Sorunun sonucunu söylüyorsa: [FeedbackBar](feedback-bar.md)
- Tek bir alanla ilgiliyse alanın kendi `message` cümlesi yeter: [TextField](text-field.md)
- Devam etmeden önce onay gerekiyorsa: [Dialog](dialog.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert/next-step-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert/next-step-yap.png" alt="Doğru: Ne olduğu ve ne yapılabileceği yazıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Ne olduğu ve ne yapılabileceği yazıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert/next-step-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert/next-step-yapma.png" alt="Yanlış: Yalnızca sorun yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yalnızca sorun yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Yolu yazılmayan sorun çocuğu durdurur. Çocuk uygulamanın bozulduğunu sanır ve çıkar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert/quiet-action-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert/quiet-action-yap.png" alt="Doğru: İçindeki eylem sessiz buton."></picture></figure>

{% hint style="success" %}
**Doğru.** İçindeki eylem sessiz buton.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert/quiet-action-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert/quiet-action-yapma.png" alt="Yanlış: İçindeki eylem dolu mor buton."></picture></figure>

{% hint style="danger" %}
**Yanlış.** İçindeki eylem dolu mor buton.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Ekranın ana butonu zaten altta duruyor. İkinci mor buton, asıl işi bölen bir seçim yaratır.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert/one-box-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert/one-box-yap.png" alt="Doğru: Aynı konudaki bilgiler tek kutuda."></picture></figure>

{% hint style="success" %}
**Doğru.** Aynı konudaki bilgiler tek kutuda.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert/one-box-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert/one-box-yapma.png" alt="Yanlış: Her cümle kendi kutusunda."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Her cümle kendi kutusunda.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Üst üste duran kutular birbirini bastırır. Göz hepsini birden atlar, önemli olan da okunmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert/danger-rare-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert/danger-rare-yap.png" alt="Doğru: Kırmızı, geri alınamayan işi ve başarısız olan kaydı anlatıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Kırmızı, geri alınamayan işi ve başarısız olan kaydı anlatıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert/danger-rare-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert/danger-rare-yapma.png" alt="Yanlış: Sıradan bir not da kırmızı."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sıradan bir not da kırmızı.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kırmızı sık görülürse ağırlığı kalmaz. Gerçekten önemli olan gün kimse durup okumaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert/one-tint-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert/one-tint-yap.png" alt="Doğru: Yalnızca en önemli kutu renkli."></picture></figure>

{% hint style="success" %}
**Doğru.** Yalnızca en önemli kutu renkli.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert/one-tint-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert/one-tint-yapma.png" alt="Yanlış: Sayfadaki her kutu renkli."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Sayfadaki her kutu renkli.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Her şey renkliyken hiçbiri öne çıkmaz. Rengi, kişinin ilk görmesi gereken habere verin.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/alert/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/alert/parcalar.png" alt="Alert bileşeninin numaralı parçaları: 1 Zemin, 2 İkon yastığı, 3 Başlık, 4 Açıklama, 5 Eylem"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Zemin.** Kendiliğinden her tonda aynı sakin liladır. `variant="tinted"` zemini ve kenarı tonun rengine boyar.
2. **İkon yastığı.** Sakin kutuda tonu bu küçük daire taşır. İkonu tondan gelir, `icon` ile değişir.
3. **Başlık.** Ne olduğunu söyler. Tek başına okununca da anlaşılır.
4. **Açıklama.** Ne yapılacağını söyler. En fazla iki cümle.
5. **Eylem.** İsteğe bağlı tek iş. Sessiz ve küçük butondur.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Renkli zemin** | `variant="tinted"` ile zemin, kenar ve ikon yastığı tonun rengini alır. `danger` her zaman renklidir. Yeşil ve sarı kutu koyu temada da ışıklı kalır, yazısı koyudur. |
| **Dar kap** | Eylem yazının altına iner ve yazıyla aynı hizada başlar. |
| **Geniş kap** | Kutu 680 px genişlikte durur. Kap 600 px olunca eylem yazının sağına geçer. |
| **Uzun metin** | Yazı alt satıra iner, kesilmez. İkon başlığın ilk satırının yanındadır; en uzun kelime sığmazsa üstüne çıkar. |
| **Sonradan gelen bilgi** | `live` verilir ve ekran okuyucu bilgiyi hemen söyler. Sayfayla birlikte gelende gerekmez. |
| **Kapatma** | Kapatma butonu yoktur. Durum düzelince uygulama kutuyu kaldırır. |
| **Boş hâl** | Yoktur: söylenecek durum yoksa kutu çizilmez, yeri de ayrılmaz. |
| **Hata hâli** | Hatayı anlatmanın yolu budur: çocukta `not-yet`, yetişkinde `danger` tonu, bir cümle ve bir iş. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **`live` ile sonradan gelince** | Yukarıdan iner ve belirir, ikonu bir kez oturur. Web’de önce yeri açılır. | `motion.open` `motion.fade` `motion.place` `delay.answer` |
| **Kalkınca** | Web’de geldiği yoldan döner. Native’de hemen gider, ekranı bekletmez. | `motion.close` |
| **Altındakiler** | Web’de eski yerinden yenisine kayar, sayfa zıplamaz. | `motion.slide` |
| **Sayfayla birlikte gelince** | Hareket yoktur; ilk okunan şey yerindedir. |  |

{% tabs %}

{% tab title="React" %}

{% code title="alert.css" %}
```css
/* live ile sonradan gelince */
.alert__panel {
  transition:
    transform var(--tg-motion-open),
    opacity var(--tg-motion-fade);

  @starting-style {
    opacity: 0;
    transform: translateY(calc(var(--tg-offset-enter) * -1));
  }
}

.alert__mark {
  animation:
    tg-settle var(--tg-motion-place) backwards,
    tg-fade var(--tg-motion-fade) backwards;
  animation-delay: var(--tg-delay-answer);
}

/* Kalkınca */
.alert[data-closing] {
  opacity: 0;
  transform: translateY(var(--tg-offset-enter));
  transition:
    transform var(--tg-motion-close),
    opacity var(--tg-motion-close);
}

/* Altındakiler */
.alert__marker {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-slide);
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, fade, rise, settleFrom, transition, transitions, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// live ile sonradan gelince
<Animated.View style={animate([rise(-t.offset.enter), t.motion.open], [fade, t.motion.fade])} />

<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place, { delay: t.delay.answer }], [fade, t.motion.fade, { delay: t.delay.answer }])} />

// Kalkınca
<Animated.View
  style={[
    { opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : t.offset.enter }] },
    transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity']),
  ]}
/>

// Altındakiler
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.slide, 'transform'),
  ]}
/>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Başlık olanı söyler, açıklama ne yapılacağını.
- Suçlu aranmaz, teknik kelime geçmez.
- Başlığın sonunda nokta olmaz.
- İçinde Tofy ve şaka bulunmaz.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Your microphone is off. You can still listen.* | *Microphone access denied!* |
| Çocuk | *Pick one more word first.* | *You missed a word.* |
| Yetişkin | *Two files are over 10 MB. Pick smaller ones to add them.* | *Upload failed: size limit exceeded* |
| Yetişkin | *Deleting is permanent. Stamps and reports go with the account.* | *Warning! This action is irreversible!* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Note: Your microphone is off
>
> Done: Saved to your notebook. Find it on the passport page.
>
> Important: Deleting is permanent

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Tab</kbd> | İçindeki eyleme gelir. Kutunun kendisi odak almaz. |

- Tonun kelimesi başlıktan önce okunur, ekranda yazmaz. Renk ve ikon görülmese de haberin türü anlaşılır.
- Web'de `live` ve `danger` birlikteyse okuyucu sözünü keser. Öbür tonlar ve native, okuyucunun susmasını bekler.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="AlertExample.tsx" %}
```tsx
import { useState } from 'react';
import { MicrophoneIcon, MicrophoneOffIcon } from '@tofygo/icons';
import { Alert, Button, Stack, Text } from '@tofygo/react';

export default function Example() {
  const [microphone, setMicrophone] = useState<'on' | 'off'>('off');

  return (
    <Stack>
      <Text>Say the word out loud.</Text>
      {microphone === 'off' && (
        <Alert
          live
          icon={MicrophoneOffIcon}
          title="Your microphone is off"
          action={
            <Button variant="quiet" size="sm" onPress={() => setMicrophone('on')}>
              Try again
            </Button>
          }
        >
          You can still listen and read.
        </Alert>
      )}
      <Button icon={MicrophoneIcon} disabled={microphone === 'off'} fullWidth>
        Speak
      </Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="AlertExample.tsx" %}
```tsx
import { useState } from 'react';
import { MicrophoneIcon, MicrophoneOffIcon } from '@tofygo/icons';
import { Alert, Button, Stack, Text } from '@tofygo/react-native';

export default function Example() {
  const [microphone, setMicrophone] = useState<'on' | 'off'>('off');

  return (
    <Stack>
      <Text>Say the word out loud.</Text>
      {microphone === 'off' && (
        <Alert
          live
          icon={MicrophoneOffIcon}
          title="Your microphone is off"
          action={
            <Button variant="quiet" size="sm" onPress={() => setMicrophone('on')}>
              Try again
            </Button>
          }
        >
          You can still listen and read.
        </Alert>
      )}
      <Button icon={MicrophoneIcon} disabled={microphone === 'off'} fullWidth>
        Speak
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
| `title` (zorunlu) | `string` |  | Ne olduğu. İkonla birlikte anlamı taşır. |
| `children` | `ReactNode` |  | Ne yapılacağı, bir ya da iki cümle. |
| `tone` | `'info' \| 'correct' \| 'not-yet' \| 'danger'` | `'info'` | Anlamı ve rengi. Rengin yanında hep ikon ya da kelime durur. |
| `variant` | `'neutral' \| 'tinted'` | `'neutral'` | Zemin. `neutral` her tonda aynı sakin zemindir, `tinted` zemini ve kenarı tonun rengine boyar. `danger` her zaman renklidir. |
| `icon` | `IconData` |  | Verilmezse tonun kendi ikonu kullanılır. |
| `action` | `ReactNode` |  | Sorunu çözen tek buton ya da bağlantı. Kutunun içinde durur. |
| `live` | `boolean` |  | Sonradan ortaya çıkıyorsa `true`: ekran okuyucu söyler, kutu yumuşak gelir ve gider. |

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

<summary>Alert okur: 5 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `alert.basis` | 280 px | `ref.size.280` |
| `alert.fill` | açık `#efe8fb`, koyu `#4a3175` | `fill.neutral.default` |
| `alert.max-width` | 680 px | `size.content.default` |
| `alert.padding` | 16 px | `space.sm` |
| `alert.radius` | 16 px | `radius.inner` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.answer` `line-width.control` `motion.fade` `motion.open` `motion.place` `offset.enter`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Banner</strong></td><td>Ekranın en üstünde, kenardan kenara durur ve bütün ekranı ilgilendiren bir haberi verir.</td><td><a href="banner.md">banner.md</a></td><td></td></tr><tr><td><strong>Toast</strong></td><td>Yapılan işin olduğunu söyleyip kendiliğinden giden kısa haber.</td><td><a href="toast.md">toast.md</a></td><td></td></tr><tr><td><strong>FeedbackBar</strong></td><td>Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.</td><td><a href="feedback-bar.md">feedback-bar.md</a></td><td></td></tr><tr><td><strong>Dialog</strong></td><td>Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere.</td><td><a href="dialog.md">dialog.md</a></td><td></td></tr></tbody></table>
