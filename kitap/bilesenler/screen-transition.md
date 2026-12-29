---
description: "Yeni ekranı pasaport sayfası gibi yana kaydırarak getirir, eskisini gönderir."
icon: face-smile
tone: page
keywords:
  - "ScreenTransition"
  - "ekran geçişi sayfa geçişi"
  - "page transition navigation animation route"
  - "Tofy"
  - "Çocuk"
  - "Yetişkin"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# ScreenTransition

| Grup | Platform | Kitle | Deneyin |
| --- | --- | --- | --- |
| [Tofy](grup-tofy.md) | React ve React Native | Çocuk ve Yetişkin | [Storybook'ta 5 hâl](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/screen-transition--belge) |

## Ne zaman kullanılır

- Soru sorudan sonra gelirken.
- Uygulamada bir ekrandan öbürüne geçilirken.
- Dar ekranda yeni bir şehre gidilirken.
- Uygulamanın ilk ekranından içeri girilirken: pasaport açılır.
- Gün biterken: gece iner.

## Canlı örnek

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=screen-transition--overview&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=screen-transition--overview&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir, cihazdaki görünüm değildir.

## Başkasını seçin

- Aynı ekranda bölüm değişiyorsa: [Tabs](tabs.md)
- Bir seçim ya da onay isteniyorsa: [Sheet](sheet.md)
- Bir parça açılıp kapanıyorsa: [Collapsible](collapsible.md)

## Doğru ve yanlış

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/screen-transition/has-heading-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/screen-transition/has-heading-yap.png" alt="Doğru: Her ekranın bir başlığı var."></picture></figure>

{% hint style="success" %}
**Doğru.** Her ekranın bir başlığı var.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/screen-transition/has-heading-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/screen-transition/has-heading-yapma.png" alt="Yanlış: Ekran başlıksız geliyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Ekran başlıksız geliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Odak yeni ekranın ilk başlığına gider. Başlık yoksa okuyucu nerede olduğunu söyleyemez.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/screen-transition/ready-screen-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/screen-transition/ready-screen-yap.png" alt="Doğru: Hazır ekran geliyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Hazır ekran geliyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/screen-transition/ready-screen-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/screen-transition/ready-screen-yapma.png" alt="Yanlış: Dönen bir işaret kayarak geliyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Dönen bir işaret kayarak geliyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Geçiş 280 ms sürer. Boş bir ekranı getirirse çocuk iki kez bekler. Veri önce gelir, sayfa sonra kayar.

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/screen-transition/whole-screen-yap-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/screen-transition/whole-screen-yap.png" alt="Doğru: Ekranın bütünü kayıyor."></picture></figure>

{% hint style="success" %}
**Doğru.** Ekranın bütünü kayıyor.
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/screen-transition/whole-screen-yapma-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/screen-transition/whole-screen-yapma.png" alt="Yanlış: Yalnızca bir buton kayıyor."></picture></figure>

{% hint style="danger" %}
**Yanlış.** Yalnızca bir buton kayıyor.
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Kayan sayfa "yeni bir yerdesin" der. Küçük parçaların kendi hareketi vardır.

## Parçaları

{% columns %}
{% column width="50%" %}

<figure><picture><source srcset="../.gitbook/assets/bilesen/screen-transition/parcalar-koyu.png" media="(prefers-color-scheme: dark)"><img src="../.gitbook/assets/bilesen/screen-transition/parcalar.png" alt="ScreenTransition bileşeninin numaralı parçaları: 1 Ekran"></picture></figure>

{% endcolumn %}

{% column width="50%" %}

1. **Ekran.** Kendi zeminiyle gelen bütün sayfa. Geçişte iki tanesi yan yana durur.

{% endcolumn %}
{% endcolumns %}

## Davranış

| Durum | Ne olur |
| --- | --- |
| **Dokunma** | Geçiş hiç bekletmez. Ekrana dokunulunca yeni ekran hemen yerindedir ve dokunuş ona gider. Kapakta ve gecede yeni ekran yerine oturmadan gelen dokunuş yalnızca hareketi keser, altından çıkan butona basmaz. |
| **Eski ekran** | Gözden çıkana kadar durur, basılamaz ve okunmaz. İçindeki yazı gittiği hâliyle gider, ekran yeniden kurulmaz. |
| **Kaydırılmış sayfa** | Yeni ekran başından başlar, eskisi görüldüğü yerden gider. Çocuk aşağı kaydırıp cevap verdiyse sıradaki sorunun başı yine görünür. Geri dönüşte eski yeri uygulamanın rotası tutar. |
| **Alttaki menü** | `NavigationBar` uygulamanındır, sayfanın değil: sayfa kayarken yerinde durur. `ActionBar` ise kendi sayfasıyla gider. |
| **Yön** | `back` geri dönüştür, sayfa öbür yana kayar. |
| **Yeni şehir** | `kind="city"` dar kapta Tofy'yi 2,4 saniye yürütür. Sayfa ne kadar uzun olursa olsun Tofy ekranın ortasındadır. 600 px ve üstünde sayfa kayar, çünkü şehre `CityWindow` içinden girilir. |
| **Kapak** | `kind="cover"` Tofy'nin karşılama pozunda uzattığı pasaportu büyütür ve açar, 660 ms sürer. Yeni ekran pasaportun sayfasında durur. Yalnızca uygulamanın ilk ekranında kullanılır. |
| **Gece** | `kind="night"` geceyi ekrandaki `SkillProgress` izinden büyütür, 426 ms sürer. İz yoksa damgadan, o da yoksa basılan butondan başlar. Yalnızca gün biterken kullanılır. |
| **Büyüyen parça** | Ekran yalnızca `kind` verir, `ref` ya da ölçü yazmaz. Parçayı geçiş bulur; kaydırılıp ekranın dışında kalsa da oradan başlar. |
| **Başka marka** | Maskotu pasaport tutmayan markada kapak, kendi amblemi olmayan markada gece oynamaz. Yeni ekran 150 ms içinde belirir. |
| **Öbür karakterler** | Ekranda aynı anda tek Tofy vardır. Sayfa kayarken yeni ekranda da Tofy varsa eskisi hemen çekilir. Tofy yürürken iki ekrandaki de bekler, yenisi o geçince başlar. |
| **Boy** | Bulunduğu alanı doldurur. İçindeki ekran kendi zeminini getirir. |
| **Dar kap** | Alanı ne kadarsa sayfa o kadar kayar. |
| **Uzun metin** | Yoktur: kendi yazısı yoktur. Metni içindeki ekran taşır. |
| **Boş hâl** | İlk ekran hareketsiz gelir, çünkü arkasında gidecek bir ekran yoktur. |
| **Hata hâli** | Yoktur: gelemeyen ekranın yerine uygulama `OfflineState` verir, o da aynı geçişle gelir. Bağlantı varken gelemeyen ekranda `reason="not-loaded"` yazılır. |

## Hareket

| Ne zaman | Ne olur | Token'lar |
| --- | --- | --- |
| **Ekran değişince** | İki sayfa birlikte yana kayar. Çocuk ekranında yola üç pati izi düşer ve silinir. | `motion.screen` `motion.fade` |
| **Yeni şehre geçince** | Tek renk zemin gelir, Tofy baştan başa yürür. O geçince zemin yeni şehrin üstünden açılır. | `motion.fade` |
| **Uygulamanın kapağı açılınca** | Pasaport Tofy'nin elinden kalkar, büyüyüp ekranı kaplar ve sol kenarından açılır. | `motion.cover-lift` `motion.cover-grow` `motion.cover-open` |
| **Gün bitince** | Günün izi gecenin rengine döner ve büyüyüp ekranı kaplar. Veda onun üstünde belirir. | `motion.night-grow` `motion.night-reveal` |

{% tabs %}

{% tab title="React" %}

{% code title="screen-transition.css" %}
```css
/* Ekran değişince */
.screen-transition__page {
  transform: translateX(var(--x));
  transition: transform var(--tg-motion-screen);
}

.screen-transition__mark[data-closing] {
  animation: tg-fade-out var(--tg-motion-fade) forwards;
}

/* Yeni şehre geçince */
.screen-transition {
  animation: tg-fade var(--tg-motion-fade) backwards;
}
```
{% endcode %}

{% code title="Bileşenle" %}
```tsx
<ScreenTransition screenKey={step} kind="cover">{page}</ScreenTransition>
<ScreenTransition screenKey={step} kind="night">{page}</ScreenTransition>
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Reanimated" %}
```tsx
import Animated from 'react-native-reanimated';
import { ScreenTransition, animate, fade, fadeOut, transition, useTokens } from '@tofygo/react-native';

const t = useTokens(); // bileşenin içinde

// Ekran değişince
<Animated.View
  style={[
    { transform: [{ translateX: x }] },
    transition(t.motion.screen, 'transform'),
  ]}
/>

<Animated.View style={animate([fadeOut, t.motion.fade])} />

// Yeni şehre geçince
<Animated.View style={animate([fade, t.motion.fade])} />

// Uygulamanın kapağı açılınca
<ScreenTransition screenKey={step} kind="cover">{page}</ScreenTransition>

// Gün bitince
<ScreenTransition screenKey={step} kind="night">{page}</ScreenTransition>
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Metin

- Yeni ekranın başlığı nerede olunduğunu söyler.
- Geçiş için ayrı bir yazı yoktur.

| Kime | Yazın | Yazmayın |
| --- | --- | --- |
| Çocuk | *Where is the red bus?* | *Next question is coming* |
| Yetişkin | *Ece, bu hafta* | *Rapor sayfasına yönlendiriliyorsunuz* |

## Erişilebilirlik

**Ekran okuyucu şöyle okur:**

> Question 2 of 3. What does Mia buy?, heading level 1

| Tuş | Ne yapar |
| --- | --- |
| <kbd>Herhangi bir tuş</kbd> | Süren geçişi bitirir, tuş yeni ekranda çalışır. |

- Odak yeni ekranın ilk başlığına gider. Ekran kendi odağını seçtiyse yerinde kalır.
- Telefonda odak, geçiş bitip ekran yerine oturunca gider.
- Eski ekran geçiş sürerken okuyucuya kapalıdır.
- Azaltılmış harekette hiçbir şey kaymaz ve büyümez, yeni ekran 150 ms içinde belirir. Tofy yürümez.

## Kod

Olduğu gibi çalışır. Her derlemede denenir.

{% tabs %}

{% tab title="React" %}

{% code title="ScreenTransitionExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, ScreenTransition, Stack, Surface } from '@tofygo/react';

const screens = ['Pick a city', 'Listen to Mia', 'Read the sign'];

export default function Example() {
  const [step, setStep] = useState(0);
  return (
    // Anahtar değişince sayfa kayar. Odak yeni başlığa kendiliğinden gider.
    <ScreenTransition screenKey={String(step)}>
      <Surface tone="calm" rounded>
        <Stack gap="md">
          <Heading level={2}>{screens[step]}</Heading>
          <Button onPress={() => setStep((step + 1) % screens.length)}>Next</Button>
        </Stack>
      </Surface>
    </ScreenTransition>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ScreenTransitionExample.tsx" %}
```tsx
import { useState } from 'react';
import { Button, Heading, ScreenTransition, Stack, Surface } from '@tofygo/react-native';

const screens = ['Pick a city', 'Listen to Mia', 'Read the sign'];

export default function Example() {
  const [step, setStep] = useState(0);
  return (
    // Anahtar değişince sayfa kayar. Odak yeni başlığa kendiliğinden gider.
    <ScreenTransition screenKey={String(step)}>
      <Surface tone="calm" rounded>
        <Stack gap="md">
          <Heading level={2}>{screens[step]}</Heading>
          <Button onPress={() => setStep((step + 1) % screens.length)}>Next</Button>
        </Stack>
      </Surface>
    </ScreenTransition>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Prop'lar

| Prop | Tip | Varsayılan | Ne yapar |
| --- | --- | --- | --- |
| `screenKey` (zorunlu) | `string` |  | Değişince geçiş oynar. |
| `children` (zorunlu) | `ReactNode` |  | Şimdiki ekran. |
| `direction` | `'forward' \| 'back'` |  | İleri mi, geri mi gidiliyor? |
| `kind` | `'page' \| 'city' \| 'cover' \| 'night'` | `'page'` | `city`: yeni şehre geçerken karakter geçer, 2,4 saniye. `cover`: karakterin uzattığı pasaport büyür ve açılır, yeni ekran altından çıkar. `night`: gün biterken gece ekrandaki izden büyür. Pasaport ya da amblem yoksa yeni ekran 150 ms'de belirir. |
| `onEnd` | `() => void` |  | Geçiş bitince çalışır. |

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

<summary>ScreenTransition okur: 9 bileşen token'ı</summary>

| Token | Değer | Bağlı olduğu |
| --- | --- | --- |
| `screen-transition.cover.fill` | açık `#8350da`, koyu `#7345c4` | `tone.brand.surface` |
| `screen-transition.cover.paper` | açık `#fff4e0`, koyu `#2f1d52` | `tone.record.surface` |
| `screen-transition.cover.shade` | açık `#3a2462`, koyu `#f7f5ff` | `text.default` |
| `screen-transition.night` | `#3a2462` | `tone.finale.surface` |
| `screen-transition.steps.bottom` | 96 px | `ref.size.96` |
| `screen-transition.steps.fill` | açık `#8350da`, koyu `#b596e9` | `icon.primary` |
| `screen-transition.steps.gap` | 16 px | `inner.lg` |
| `screen-transition.steps.size` | 32 px | `ref.size.32` |
| `screen-transition.walk` | açık `#e3ddfc`, koyu `#2f1d52` | `tone.calm.surface` |

</details>

Doğrudan okuduğu anlamsal değerler: `delay.bar` `layer.raised` `motion.cover-grow` `motion.cover-lift` `motion.cover-open` `motion.fade` `motion.night-grow` `motion.night-reveal` `motion.reduced` `motion.screen` `motion.state` `opacity.rest` `radius.full` `scale.lifted`

## Yakın bileşenler

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>QuestionHeader</strong></td><td>Soru cümlesi ve onu okuyan dinle butonu.</td><td><a href="question-header.md">question-header.md</a></td><td></td></tr><tr><td><strong>CityWindow</strong></td><td>Dev patinin dört parmağından dört şehrin göründüğü, dokununca içine girilen pencere.</td><td><a href="city-window.md">city-window.md</a></td><td></td></tr><tr><td><strong>Celebration</strong></td><td>Görev ya da şehir bitince bir kez oynayan tam ekran an.</td><td><a href="celebration.md">celebration.md</a></td><td></td></tr><tr><td><strong>CharacterStage</strong></td><td>Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.</td><td><a href="character-stage.md">character-stage.md</a></td><td></td></tr></tbody></table>
