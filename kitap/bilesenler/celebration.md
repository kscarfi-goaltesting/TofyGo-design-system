---
description: "Görev ya da şehir bitince bir kez oynayan tam ekran an."
icon: emblem
tone: page
keywords:
  - "Celebration"
  - "kutlama görev bitti tebrik"
  - "Tofy"
  - "Çocuk"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Celebration

| Grup | Platform | Kitle |
| --- | --- | --- |
| [Tofy](grup-tofy.md) | React ve React Native | Çocuk |

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=celebration--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=celebration--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

[Storybook'ta 7 hâlini açın](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/celebration--belge). React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Ne zaman kullanılır

{% columns %}
{% column width="50%" %}

### Kullanın

- Çocuk bir görevi bitirince.
- Şehrin dört görevi bitip damga kazanılınca.

{% endcolumn %}

{% column width="50%" %}

### Başkasını seçin

- Tek bir soru doğru cevaplanınca: [FeedbackBar](feedback-bar.md)
- Gün bitince ya da mola önerilirken: [DayDone](day-done.md)
- Kazanılan damgalar gezilirken: [PassportPage](passport-page.md)

{% endcolumn %}
{% endcolumns %}

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/celebration/says-what-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/celebration/says-what-yap.png" alt="Yap: Başlık yapılan işi söylüyor."></picture></figure>

{% hint style="success" %}
**Yap.** Başlık yapılan işi söylüyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/celebration/says-what-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/celebration/says-what-yapma.png" alt="Yapma: Başlık art arda övüyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Başlık art arda övüyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Çocuk neyi başardığını duyunca bir dahaki sefere yeniden yapabilir. Genel övgü hiçbir şey anlatmaz.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/celebration/no-score-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/celebration/no-score-yap.png" alt="Yap: Yalnızca yıldız ve mürekkep var."></picture></figure>

{% hint style="success" %}
**Yap.** Yalnızca yıldız ve mürekkep var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/celebration/no-score-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/celebration/no-score-yapma.png" alt="Yapma: Yüzde ve doğru sayısı yazıyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Yüzde ve doğru sayısı yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Sayı çocuğa kaçını yapamadığını söyler. Kutlama hesap günü değildir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/celebration/one-moment-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/celebration/one-moment-yap.png" alt="Yap: Şehir bitince tam ekran geliyor."></picture></figure>

{% hint style="success" %}
**Yap.** Şehir bitince tam ekran geliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/celebration/one-moment-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/celebration/one-moment-yapma.png" alt="Yapma: Her soruda tam ekran geliyor."></picture></figure>

{% hint style="danger" %}
**Yapma.** Her soruda tam ekran geliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kutlama yapılan işle orantılıdır. Her cevapta gelirse şehir bittiğinde söyleyecek söz kalmaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/celebration/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/celebration/parcalar.png" alt="Celebration bileşeninin numaralı parçaları: 1 Dev iz, 2 Tofy, 3 Yıldızlar, 4 Başlık, 5 Buton"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Dev iz.** Zeminin tek süsü. Köşeden taşar.
2. **Tofy.** Damga basar ya da pati çakar. Şehirde zıplar.
3. **Yıldızlar.** Görevin sonucu, bir ile dört arası.
4. **Başlık.** Yapılan işi söyler.
5. **Buton.** İlk andan çalışır.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dokunma** | Ekranın her yeri son kareye götürür. Buton ilk andan çalışır, hareketin bitmesi beklenmez. |
| **Sıra** | `taskNumber` tek ise Tofy damga basar, çift ise pati çakar. `useCelebration` bunu ve kutlanmış şehirleri tutar. |
| **Şehir** | Damga basılır, Tofy zıplar ve şehrin eşyasıyla durur: simit, şemsiye, basketbol topu, öğle yemeği. Eşyası çizilmemiş şehirde sevinir. |
| **Şehrin sahnesi** | Damga en çok 320 px olur, Tofy onun önünde durur. Kısa ekranda ikisi birlikte küçülür, başlık ve buton yerinde kalır. |
| **Yerler** | Yıldız, başlık ve mürekkebin yeri baştan ayrılır. Gelirken hiçbir şey kaymaz. |
| **Dar kap** | Ekranı doldurur, buton altta başparmağın yanındadır. |
| **Geniş kap** | 600 px üstünde buton yazının altına gelir, dev iz küçülüp köşesine çekilir. |
| **Boş hâl** | `stars` ya da `ink` verilmezse yeri de ayrılmaz. |
| **Yatay telefon** | Ekran 480 pikselden kısaysa çizim başlığın yanına geçer. Buton ilk ekranda kalır. |
| **Uzun metin** | Başlık alt satıra iner. Ekran içeriğiyle uzar, buton altında kalır. |
| **Hata hâli** | Yoktur: kutlama yalnızca biten işte çıkar. Kayıt yarıda kalırsa kutlama beklemez, uygulama sonra yeniden gönderir. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Ekran açılınca** | Dev iz birkaç derece dönerek köşesine yerleşir. Tofy aynı anda başlar. | `motion.place` |
| **Görev bitince, 1900 ms** | Tofy vurunca yıldızlar sırayla oturur. Başlık son yıldızla birlikte eğik basılır. | `delay.segment` `motion.place` |
| **Şehir bitince, 2800 ms** | Damga iner, mürekkep halkası açılır. Tofy zıplar ve başlık basılır. | `motion.stamp-press` `motion.stamp-ring` `motion.place` |
| **En son** | Kazanılan mürekkep yükselerek gelir. | `motion.open` |

{% tabs %}

{% tab title="React" %}

{% code title="celebration.css" %}
```css
/* Ekran açılınca */
.celebration__mark {
  animation: tg-settle var(--tg-motion-place) backwards;
}

/* En son */
.celebration__panel {
  animation: tg-rise var(--tg-motion-open) backwards;
}
```
{% endcode %}

{% code title="Sırayla gelme" %}
```css
.segments {
  display: flex;
  gap: var(--tg-space-xs);
}

.segment {
  inline-size: var(--tg-size-icon-md);
  aspect-ratio: 3 / 4;
  border-radius: 50%;
  background-color: var(--tg-fill-progress-full);
  animation: segment-land var(--tg-motion-place) both;

  /* Her parmak bir öncekinden biraz sonra basar. */
  animation-delay: calc(var(--segment) * var(--tg-delay-segment));
}

@keyframes segment-land {
  from {
    opacity: 0;
    transform: translateY(calc(var(--tg-offset-enter) * -1)) scale(var(--tg-scale-lifted));
  }
}
```
{% endcode %}

{% code title="Damganın basması" %}
```css
.stamp {
  display: grid;
  place-items: center;
}

.stamp > * {
  grid-area: 1 / 1;
}

.stamp__art {
  inline-size: 8rem; /* token-dışı: örneğin ölçüsü */
  rotate: calc(var(--tg-tilt-stamp) * 1deg);

  /* Yukarıda bekler, hızlı basar. Bekleme token'ın içindedir. */
  animation:
    stamp-press var(--tg-motion-stamp-press) both,
    stamp-fade var(--tg-motion-fade) both;
}

.stamp__ring {
  inline-size: 8rem; /* token-dışı: örneğin ölçüsü */
  aspect-ratio: 1;
  border: var(--tg-line-width-focus) solid var(--tg-tone-record-emblem);
  border-radius: 50%;

  /* Bastıktan sonra mürekkep halkası açılır ve söner: iz bırakır. */
  animation: stamp-ring var(--tg-motion-stamp-ring) both;
}

@keyframes stamp-press {
  from {
    transform: scale(var(--tg-scale-stamp));
  }
}

@keyframes stamp-fade {
  from {
    opacity: 0;
  }
}

@keyframes stamp-ring {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }

  20% {
    opacity: 1;
  }

  100% {
    opacity: 0;
    transform: scale(var(--tg-scale-stamp));
  }
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { animate, rise, settleFrom, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Ekran açılınca
<Animated.View style={animate([settleFrom(t.scale.mark), t.motion.place])} />

// En son
<Animated.View style={animate([rise(t.offset.enter), t.motion.open])} />
```
{% endcode %}

{% code title="Sırayla gelme" %}
```tsx
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { animate, fade, useTokens, type Keyframes } from '@tofygo/react-native';

export default function Toes() {
  const t = useTokens();
  const land: Keyframes = {
    from: { transform: [{ translateY: -t.offset.enter }, { scale: t.scale.lifted }] },
    to: { transform: [{ translateY: 0 }, { scale: 1 }] },
  };

  return (
    <View style={{ flexDirection: 'row', gap: t.space.xs }}>
      {[0, 1, 2, 3].map((segment) => {
        // Her parmak bir öncekinden biraz sonra basar.
        const delay = segment * t.delay.segment;
        return (
          <Animated.View
            key={segment}
            style={[
              { width: t.size.icon.md, aspectRatio: 3 / 4, borderRadius: t.radius.full, backgroundColor: t.fill.progress.full },
              animate([land, t.motion.place, { delay }], [fade, t.motion.fade, { delay }]),
            ]}
          />
        );
      })}
    </View>
  );
}
```
{% endcode %}

{% code title="Damganın basması" %}
```tsx
import { Image, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { stampSources } from '@tofygo/art/native';
import { animate, fade, useTokens, type Keyframes } from '@tofygo/react-native';

export default function StampPress() {
  const t = useTokens();
  // Yukarıda bekler, hızlı basar. Bekleme token'ın içindedir.
  const press: Keyframes = {
    from: { transform: [{ rotate: `${t.tilt.stamp}deg` }, { scale: t.scale.stamp }] },
    to: { transform: [{ rotate: `${t.tilt.stamp}deg` }, { scale: 1 }] },
  };
  // Bastıktan sonra mürekkep halkası açılır ve söner: iz bırakır.
  const ring: Keyframes = {
    '0%': { opacity: 0, transform: [{ scale: 0.8 }] },
    '20%': { opacity: 1, transform: [{ scale: 0.9 }] },
    '100%': { opacity: 0, transform: [{ scale: t.scale.stamp }] },
  };

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        style={[
          // token-dışı: örnek damganın ölçüsü
          { position: 'absolute', width: 128, height: 128, borderRadius: t.radius.full, borderWidth: t.lineWidth.focus, borderColor: t.tone.record.emblem },
          animate([ring, t.motion.stampRing]),
        ]}
      />
      <Animated.View style={animate([press, t.motion.stampPress], [fade, t.motion.fade])}>
        {/* token-dışı: örnek damganın ölçüsü */}
        <Image source={stampSources.istanbul} accessibilityLabel="Istanbul stamp" style={{ width: 128, height: 128 }} />
      </Animated.View>
    </View>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Başlık en fazla beş kelimedir ve en çok bir ünlem alır.
- Başka çocuk, sıra ya da yüzde geçmez.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *You read it all!* | *Congratulations! You are the best!* |
| Çocuk | *We were here!* | *100% complete* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> You read it all!, heading level 1
>
> 3 stars, image
>
> 2 more ink drops
>
> Continue, button

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Herhangi bir tuş</kbd> | Hareketi son karesine götürür. |
| <kbd>Tab</kbd> | Butona gider. |
| <kbd>Enter ya da Boşluk</kbd> | Butona basar. |

- Web’de odak açılınca, telefonda başlık görününce başlığa gider. Yazıların hepsi ilk andan okunabilir.
- Azaltılmış harekette son kare 150 ms içinde belirir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="CelebrationExample.tsx" %}
```tsx
import type { CityName } from '@tofygo/art';
import { Button, Celebration, Stack, useCelebration } from '@tofygo/react';

export default function Example() {
  // Görev sayısını ve kutlanan şehirleri kanca tutar: damga ile pati çak dönüşür, aynı şehir iki kez kutlanmaz.
  const { show, task, city, close } = useCelebration({ tasks: 0 });
  if (show?.kind === 'city') return <Celebration kind="city" city={show.cityId as CityName} title="We were here!" ink={5} onAction={close} />;
  if (show) return <Celebration kind="task" title="You read it all!" stars={show.stars as 1 | 2 | 3 | 4} ink={2} taskNumber={show.motion === 'stamp' ? 1 : 2} onAction={close} />;
  return (
    <Stack direction="horizontal" gap="sm" wrap>
      <Button onPress={() => task(3)}>Finish a task</Button>
      <Button variant="secondary" onPress={() => city('london')}>
        Finish London
      </Button>
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="CelebrationExample.tsx" %}
```tsx
import type { CityName } from '@tofygo/art';
import { Button, Celebration, Stack, useCelebration } from '@tofygo/react-native';

export default function Example() {
  // Görev sayısını ve kutlanan şehirleri kanca tutar: damga ile pati çak dönüşür, aynı şehir iki kez kutlanmaz.
  const { show, task, city, close } = useCelebration({ tasks: 0 });
  if (show?.kind === 'city') return <Celebration kind="city" city={show.cityId as CityName} title="We were here!" ink={5} onAction={close} />;
  if (show) return <Celebration kind="task" title="You read it all!" stars={show.stars as 1 | 2 | 3 | 4} ink={2} taskNumber={show.motion === 'stamp' ? 1 : 2} onAction={close} />;
  return (
    <Stack direction="horizontal" gap="sm" wrap>
      <Button onPress={() => task(3)}>Finish a task</Button>
      <Button variant="secondary" onPress={() => city('london')}>
        Finish London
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
| `kind` (zorunlu) | `'task' \| 'city'` |  | `task` 1,9 saniye, `city` 2,8 saniye. |
| `title` (zorunlu) | `string` |  | Kısa söz: "Task done!" En fazla bir ünlem. |
| `onAction` (zorunlu) | `() => void` |  | Buton ilk andan çalışır. |
| `stars` | `1 \| 2 \| 3 \| 4` |  | Kaç yıldızın dolduğu. Yalnızca `task` kutlamasında görünür, eksiği söylenmez. |
| `city` | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo'` |  | Basılan damga. `city` için zorunludur. |
| `ink` | `number` |  | Kazanılan mürekkep damlası. |
| `taskNumber` | `number` |  | Kaçıncı görev. Damga ile amblem çak bununla dönüşümlü gelir. |
| `actionLabel` | `string` |  | Butonun yazısı. Verilmezse "Continue". |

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

<summary>Celebration okur: 8 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `celebration.aside` | 0.23 |  |
| `celebration.below` | 0.04 |  |
| `celebration.character` | 0.78 |  |
| `celebration.stamp` | 320 px | `ref.size.320` |
| `celebration.tallest` | 0.38 |  |
| `celebration.tallest-short` | 0.66 |  |
| `character-stage.size.lg` | 280 px | `ref.size.280` |
| `stamp.size.xl` | 240 px | `ref.size.240` |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.fade` `motion.open` `motion.place` `motion.reduced` `scale.pressed` `space.xs` `tilt.emblem`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="character-stage.md">character-stage.md</a></td><td></td></tr><tr><td><strong>Stamp</strong></td><td>Biten bir şehrin damgası ve henüz basılmamış damganın yeri.</td><td><a href="stamp.md">stamp.md</a></td><td></td></tr><tr><td><strong>TaskStars</strong></td><td>Biten bir görevin dört üzerinden kaç yıldız aldığını gösterir.</td><td><a href="task-stars.md">task-stars.md</a></td><td></td></tr><tr><td><strong>InkCounter</strong></td><td>Çocuğun görevlerden topladığı mürekkep damlalarını sayar.</td><td><a href="ink-counter.md">ink-counter.md</a></td><td></td></tr><tr><td><strong>DayDone</strong></td><td>Günün işi bitince gelen, uygulamayı kapatmayı güzel bir son yapan gece ekranı.</td><td><a href="day-done.md">day-done.md</a></td><td></td></tr></tbody></table>
