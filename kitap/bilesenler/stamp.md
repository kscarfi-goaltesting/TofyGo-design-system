---
description: "Biten bir şehrin damgası ve henüz basılmamış damganın yeri."
icon: passport
tone: finale
keywords:
  - "Stamp"
  - "damga şehir damgası"
  - "city badge reward achievement"
  - "Yolculuk"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Stamp

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Yolculuk](grup-yolculuk.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 5 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/stamp--belge) |

## Ne zaman kullanılır

- Çocuk bir şehri bitirince.
- Pasaportta, haritada ya da raporda bir şehir gösterilirken.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=stamp--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=stamp--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Damgaların tamamı gösterilecekse: [PassportPage](passport-page.md)
- Kazanılan damgayı çocuk basacaksa: [StampPress](stamp-press.md)
- Şehir daha bitmediyse ve ilerleme gösterilecekse: [SkillProgress](skill-progress.md)
- Şehrin büyük resmi gerekiyorsa: [LearningImage](learning-image.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp/tilt-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp/tilt-yap.png" alt="Doğru: Damga kendi açısıyla eğik durur."></picture></figure>

{% hint style="success" %}
**Doğru.** Damga kendi açısıyla eğik durur.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp/tilt-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp/tilt-yapma.png" alt="Yanlış: Bütün damgalar aynı açıya çevrilmiş."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Bütün damgalar aynı açıya çevrilmiş.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Elle basılan iki damga aynı durmaz. Aynı açı onları çıkartmaya çevirir.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp/empty-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp/empty-yap.png" alt="Doğru: Boş yer kesik çizgiyle bekler."></picture></figure>

{% hint style="success" %}
**Doğru.** Boş yer kesik çizgiyle bekler.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp/empty-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp/empty-yapma.png" alt="Yanlış: Boş yerin altında &quot;Missing&quot; yazıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Boş yerin altında "Missing" yazıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Gidilmemiş şehir bir eksik değildir. Çocuk oraya daha gidecek.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp/one-new-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp/one-new-yap.png" alt="Doğru: Yalnızca yeni kazanılan damga büyük."></picture></figure>

{% hint style="success" %}
**Doğru.** Yalnızca yeni kazanılan damga büyük.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp/one-new-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp/one-new-yapma.png" alt="Yanlış: Ekranda üç büyük damga yan yana."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Ekranda üç büyük damga yan yana.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kutlama tek şeyi büyütür. Hepsi büyükse hangisinin yeni olduğu anlaşılmaz.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/stamp/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/stamp/parcalar.png" alt="Stamp bileşeninin numaralı parçaları: 1 Damga, 2 Boş yer"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Damga.** Şehrin marka çizimi. Rengi hiçbir zeminde değişmez.
2. **Boş yer.** Damganın biçiminde kesik çizgi. İçi boştur, damgayı bekler.

{% endcolumn %}
{% endcolumns %}

## Boylar

| Boy | Ölçü | Varsayılan |
| --- | --- | --- |
| **md** | 96 px | Her ekranda |
| **lg** | 160 px |  |
| **xl** | 240 px |  |

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Eğim** | Şehrin adından gelir, 4 ile 9 derece arasıdır. Aynı şehir her yerde aynı açıyla durur. |
| **Büyük boy** | 240 px boyda baskının titrek kenarı ve yer yer eksik mürekkebi görünür. |
| **Mürekkep** | `ink` izin ne kadar dolu olduğunu söyler, 0 ile 1 arası. Az mürekkepli izde baskının dokusu görünür. |
| **Dar kap** | Damga kabın genişliğine küçülür, oranı bozulmaz. |
| **Yetişkin ekranı** | Damga orada da eğik durur: eğim damganın kendi biçimidir, süs hareketi değil. |
| **Yeniden açılınca** | `animated` yalnızca kazanıldığı anda verilir. Aynı şehir bir daha basılmaz. |
| **Çizim gelirken** | Boş yer, damganın çizimi inene kadar durur: damganın yeri bir an bile boş kalmaz. |
| **Çizilmemiş yer** | Markanın çizmediği yerde damganın biçimi durur, içinde yerin adı yazar. Kimlik ada çevrilir: `new-york`, "New York" olur. |
| **Uzun metin** | Çizilmemiş yerin uzun adı satırlara bölünür ve küçülür. Çizimli damganın üstünde yazı durmaz; ad altına ayrı yazılır. |
| **Boş hâl** | `state="empty"` damganın yerini kesik çizgiyle gösterir. |
| **Hata hâli** | Yoktur: basılan damga geri alınmaz, eksik damga suçlamaz. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Damga kazanılınca** | Damga yukarıda bekler, hızla iner ve basar. O anda ses ve titreşim gelir. | `motion.stamp-press` `scale.stamp` |
| **Bastıktan sonra** | Kenarından bir mürekkep halkası açılır ve söner. | `motion.stamp-ring` |
| **Ekrana dokununca** | Damga hemen basılmış hâline geçer. |  |

{% tabs %}

{% tab title="React" %}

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

{% code title="Damganın basması" %}
```tsx
import { Image, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { stampSources } from '@tofygo/art/native';
import { animate, fade, useTokens, type Keyframes } from '@tofygo/react-native';

export default function StampLands() {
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

- Boş yer için "missing" ya da "locked" yazılmaz.
- Kazanma cümlesi şehrin adıyla başlar.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *London is in your passport.* | *You unlocked a new stamp!!* |
| Yetişkin | *London, finished on 12 March* | *1 achievement earned* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> London stamp, image
>
> A space for the Tokyo stamp, image
>
> London is in your passport.

- Yanında şehrin adı yazıyorsa `decorative` verilir, ad iki kez okunmaz.
- Hareketi azaltan çocukta damga 150 ms içinde belirir.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="StampExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, Stack, Stamp } from '@tofygo/react';

export default function Example() {
  const [earned, setEarned] = useState(false);
  return (
    <Stack gap="lg" align="center">
      <Stamp city="london" size="xl" state={earned ? 'stamped' : 'empty'} animated={earned} />
      <Heading level={2} align="center">
        {earned ? 'London is in your passport.' : 'London is almost yours.'}
      </Heading>
      {!earned && <Button onPress={() => setEarned(true)}>Press the stamp</Button>}
    </Stack>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="StampExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, Stack, Stamp } from '@tofygo/react-native';

export default function Example() {
  const [earned, setEarned] = useState(false);
  return (
    <Stack gap="lg" align="center">
      <Stamp city="london" size="xl" state={earned ? 'stamped' : 'empty'} animated={earned} />
      <Heading level={2} align="center">
        {earned ? 'London is in your passport.' : 'London is almost yours.'}
      </Heading>
      {!earned && <Button onPress={() => setEarned(true)}>Press the stamp</Button>}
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
| `city` (zorunlu) | `'cairo' \| 'istanbul' \| 'lisbon' \| 'london' \| 'new-york' \| 'rio' \| 'seoul' \| 'tokyo'` |  | Damganın şehri. Markanın çizmediği yerde damganın içinde adı yazar: `new-york` → "New York". |
| `state` | `'empty' \| 'stamped'` | `'stamped'` | `empty`: damganın yeri kesik çizgiyle bekler. Basılan damga silinmez. |
| `tilt` | `number` |  | Eğim, −9 ile 9 derece arası. Verilmezse şehre göre sabit bir eğim gelir. |
| `ink` | `number` |  | Mürekkebi, 0 ile 1 arası: azında kâğıdın dokusu görünür, çoğunda iz dolar. Verilmezse boyu belirler: `xl` damga dokuludur. |
| `size` | `'md' \| 'lg' \| 'xl'` | `'md'` | 96, 160 ya da 240 px. |
| `animated` | `boolean` |  | Damga gözün önünde basılır. Yalnızca kazanıldığı anda. |
| `decorative` | `boolean` |  | Yanında şehrin adı yazıyorsa `true`. |

<details>

<summary>Bütün bileşenlerde bulunan prop'lar</summary>

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `testID` | `string` |  | Testte bileşeni bulmak için ad. Web'de `data-testid` olur. |
| `className` | `string` |  | Ek sınıf. Bileşenin dışını düzenler: yer, genişlik. İçini değiştirmek için token kullanılır. Yalnızca React. |
| `id` | `string` |  | Kök öğenin kimliği. Yalnızca React. |
| `ref` | `Ref<HTMLSpanElement>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React. |
| `style` | `StyleProp<ViewStyle>` |  | Dış kutunun yeri ve boyu: `flex`, `margin`, `alignSelf`. Renk ve köşe token'dan gelir, burada değiştirilmez. Yalnızca React Native. |
| `ref` | `Ref<HostInstance>` |  | Kök öğeye ulaşır: odak vermek, ölçmek. Yalnızca React Native. |

</details>

## Token'lar

Görünümü değiştirmek için kod değil, bu değerler değişir. Kaynak: `packages/tokens/tokens/component`.

<details>

<summary>Stamp okur: 14 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `stamp.border` | açık `#876eba`, koyu `#9c86cc` | `border.placeholder` |
| `stamp.dash` | 8 px | `ref.size.8` |
| `stamp.dash-gap` | 8 px | `ref.size.8` |
| `stamp.frame` | 8 |  |
| `stamp.ink` | açık `#8350da`, koyu `#b596e9` | `icon.reward` |
| `stamp.line.md` | 2 px | `line-width.control` |
| `stamp.line.lg` | 3 px | `line-width.selected` |
| `stamp.line.xl` | 3 px | `line-width.selected` |
| `stamp.on-plain` | açık `#ffffff`, koyu `#3a2462` | `text.on-primary` |
| `stamp.plain` | açık `#8350da`, koyu `#b596e9` | `fill.primary.default` |
| `stamp.ring` | 24 |  |
| `stamp.size.md` | 96 px | `ref.size.96` |
| `stamp.size.lg` | 160 px | `ref.size.160` |
| `stamp.size.xl` | 240 px | `ref.size.240` |

</details>

Doğrudan okuduğu anlamsal değerler: `motion.fade` `motion.stamp-press` `motion.stamp-ring` `scale.pressed` `scale.stamp` `tilt.stamp` `type.title.narrow`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>PassportPage</strong></td><td>Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri.</td><td><a href="passport-page.md">passport-page.md</a></td><td></td></tr><tr><td><strong>StampPress</strong></td><td>Kazanılan damgayı çocuğun kendi eliyle bastığı pasaport sayfası.</td><td><a href="stamp-press.md">stamp-press.md</a></td><td></td></tr><tr><td><strong>JourneyMap</strong></td><td>Şehirler arası yol: gezilen şehirler, çocuğun bulunduğu yer ve sıradaki durak.</td><td><a href="journey-map.md">journey-map.md</a></td><td></td></tr><tr><td><strong>SkillProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="skill-progress.md">skill-progress.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td></td></tr></tbody></table>
